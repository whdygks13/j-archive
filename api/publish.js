const repo='https://api.github.com/repos/whdygks13/j-archive';
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store');
 const fail=(status,error)=>res.status(status).json({error});
 if(req.method!=='POST'||req.headers.origin!=='https://j-archive-one.vercel.app'||!req.headers['content-type']?.startsWith('application/json'))return fail(403,'요청 주소 확인 필요');
 let stage='Google 로그인 확인';
 const token=process.env.OMAN_GITHUB_TOKEN?.trim();
 if(!token)return fail(503,'Vercel에 OMAN_GITHUB_TOKEN을 먼저 연결해 줘.');
 try{
 const auth=req.headers.authorization||'';
 if(!auth.startsWith('Bearer '))return fail(401,'로그인이 필요해.');
 const jwt=JSON.parse(Buffer.from(auth.split('.')[1]||'','base64url').toString());
 if(jwt.aud!=='j-archive-450f8'||jwt.iss!=='https://securetoken.google.com/j-archive-450f8'||jwt.firebase?.sign_in_provider!=='google.com'||!jwt.email_verified||!/^[-\w]{10,128}$/.test(jwt.sub))return fail(403,'Google 계정을 확인해 줘.');
 // Firestore validates the signed Firebase ID token and enforces the owner-only rule.
 stage='Firestore 권한 확인';const check=id=>fetch('https://firestore.googleapis.com/v1/projects/j-archive-450f8/databases/(default)/documents/_oman_access/'+id,{headers:{Authorization:auth},redirect:'error'});
 const [locked,owner]=await Promise.all([check('locked'),check(jwt.sub)]);
 if(locked.status!==403||![200,404].includes(owner.status))return fail(403,'소유자 권한을 확인할 수 없어.');
 const {base,featured,edits,names,files}=req.body;
 const valid=n=>/^oman-[0-9a-f-]{36}\.webp$/.test(n);
 if(!Array.isArray(names)||names.length!==3||names.some(n=>typeof n!=='string'||!n.trim()||/[\r\n]/.test(n)||n.length>300)||!Array.isArray(files)||files.length>30||!edits||Array.isArray(edits)||typeof edits!=='object')return fail(400,'입력 확인 필요');
 const paths=new Set();
 for(const [k,v] of Object.entries(edits)){
 if(!/^#[a-z0-9_/-]+$/i.test(k)||!Array.isArray(v.images)||v.note!=null&&typeof v.note!=='string')return fail(400,'기록 형식 오류');
 for(const p of v.images){if(!valid(p.src)||typeof p.caption!=='string')return fail(400,'사진 형식 오류');paths.add(p.src)}
 }
 for(const f of files){
 const b=Buffer.from(f.data,'base64');
 if(!paths.has(f.name)||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')return fail(400,'WebP 사진만 가능해.');
 }
 async function git(path,body,method=body?'POST':'GET'){
 stage='GitHub '+method+' '+path.split('?')[0];const r=await fetch(repo+path,{method,headers:{Authorization:'Bearer '+token,'User-Agent':'OmanArchive','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store',redirect:'error'});
 if(!r.ok)throw Error(String(r.status));return r.json()
 }
 if(!/^github_pat_[a-zA-Z0-9_]+$/.test(token))return fail(503,'Vercel에 등록한 토큰 형식을 확인해 줘.');
 const head=await git('/commits/main');
 const read=async name=>Buffer.from((await git('/contents/'+name+'?ref='+head.sha)).content,'base64').toString();
 const [old,selection]=await Promise.all([read('curation.json'),read('featured.txt')]);
 if(old!==base||selection!==featured)return fail(409,'다른 변경이 있어. 최신 배포 후 새 창에서 다시 열어줘.');
 const json=JSON.stringify(edits,null,2),titles=names.join('\n')+'\n';
 if(Buffer.byteLength(json)>450000)return fail(400,'편집 데이터 한도 초과');
 const tree=[{path:'curation.json',content:json},{path:'featured.txt',content:titles}];
 for(const f of files){const blob=await git('/git/blobs',{encoding:'base64',content:f.data});tree.push({path:f.name,sha:blob.sha})}
 const next=await git('/git/trees',{base_tree:head.commit.tree.sha,tree:tree.map(x=>({...x,mode:'100644',type:'blob'}))});
 if(next.sha===head.commit.tree.sha)return res.json({ok:true});
 const commit=await git('/git/commits',{message:'Update Oman Archive selections, photographs and notes',tree:next.sha,parents:[head.sha]});
 await git('/git/refs/heads/main',{sha:commit.sha,force:false},'PATCH');
 return res.json({ok:true,sha:commit.sha})
 }catch(e){return fail(502,e.message==='422'?'저장 충돌. 최신 상태를 확인해 줘.':stage+' 실패 · '+(/^\d{3}$/.test(e.message)?e.message:'연결 또는 응답 오류'))}
}