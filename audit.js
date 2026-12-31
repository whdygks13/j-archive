/* Read-only inventory of the same published records and section overrides used by Studies. */
function auditInventory(){
 const fields=['Photographs','Drawings','Details','Notes','References'];
 const status=(kind,text,part='')=>({kind,text,part});
 const count=(n,part)=>n?status('ok',String(n)+'개',part):status('missing','누락',part);
 const blank=part=>status('na','—',part);
 const confirmed=v=>typeof v==='string'&&v.trim().length>0;
 function media(v,source,label){
  return displayItems(v,label,source[label]||[]).filter(p=>!p.hidden&&confirmed(p.src));
 }
 function rowFor({cat,title,by,key,obj,f,d,created,event,legacyId}){
  const v=event?{images:[]}:custom(key),source={};
  const editable=!event&&(created||obj||f||picks[0].some(x=>x[3]===key));
  if(!created&&!event)renderDetail(document.createElement('div'),obj,f,d,source);
  const mediaBy=Object.fromEntries(['Photographs','Drawings','Dimensions','Assembly','Joint','Details'].map(label=>[label,media(v,source,label)]));
  const supp=d?.supplement||{};
  const docs=(supp.documents||[]).filter(x=>safeRef(x.url));
  const drawings=mediaBy.Drawings.length,dim=mediaBy.Dimensions.length,detail=mediaBy.Details.length,joint=mediaBy.Joint.length,assembly=mediaBy.Assembly.length;
  const detailDocs=docs.filter(x=>x.kind==='study').length,drawDocs=docs.length-detailDocs;
  const def=event?d.note:created?'':obj?obj.note:f?chairInfo[f[0]].note:d.note;
  const note=event?def:detailNote(v,def);
  const draft=confirmed(note)&&(/감상\s*초안/.test(note)||(!event&&!created&&!confirmed(v.personal)&&!confirmed(v.note)&&(!!obj||!!f)));
  const ownEmpty=v.personal!==undefined&&!confirmed(v.personal);
  const refs=event?[[d.title,d.source]]:v.refs??(created?[]:originalRefs(obj,f,d));
  const links=new Set([...refs.filter(x=>Array.isArray(x)&&confirmed(x[0])).map(x=>x[1]),...Object.values(mediaBy).flat().map(p=>p.page),...docs.map(x=>x.url)].map(safeRef).filter(Boolean));
  const photo=count(event?(cat==='Books'?Number(!!d.cover):d.photos.length):mediaBy.Photographs.length,'Photographs');
  let draw=drawings?status('ok',drawings+'장','Drawings'):drawDocs?status('review','문서 '+drawDocs+'개','Drawings'):dim?status('review','치수도 '+dim+'장','Drawings'):count(0,'Drawings');
  if(cat==='Furniture'&&!dim&&drawings)draw=status('review',drawings+'장 · 치수 누락','Dimensions');
  let details=detail+joint?status('ok',[detail?'상세 '+detail:'',joint?'접합 '+joint:''].filter(Boolean).join(' / '),joint?'Joint':'Details'):detailDocs?status('review','문서 '+detailDocs+'개','Details'):assembly?status('review','조립 '+assembly+'장','Details'):(confirmed(supp.memo)||obj?.process?.length||f&&chairInfo[f[0]]?.stages?.length)?status('review','설명만','Details'):count(0,'Details');
  if(cat==='Furniture'&&joint&&!assembly)details=status('review','접합 '+joint+' · 조립 누락','Assembly');
  if(event){draw=blank();details=blank()}
  const notes=confirmed(note)?status(draft?'review':'ok',draft?'감상 초안':'등록','Notes'):status('missing',!ownEmpty&&confirmed(supp.memo)?'감상 누락 · 조사 메모 있음':'누락','Notes');
  const cells={Photographs:photo,Drawings:draw,Details:details,Notes:notes,References:count(links.size,'References')};
  const detailURL='./study.html'+(key==='#architecture/'+sendai?'#sendai':key);
  function editURL(part){
   if(editable)return './study.html?curate&work='+encodeURIComponent(key)+'&part='+encodeURIComponent(part)+'#home';
   return legacyId?'./editor.html?collection='+encodeURIComponent(event?'e':'a')+'&record='+encodeURIComponent(legacyId):'';
  }
  return {cat,title,by,key,cells,detailURL,editURL,gaps:fields.filter(k=>cells[k].kind==='missing').length,reviews:fields.filter(k=>cells[k].kind==='review').length};
 }
 return {fields,rowFor};
}
function openArchiveAudit(){
 if(document.getElementById('audit'))return;
 document.title='Archive Audit · SECOND IMPRESSIONS';
 const root=document.createElement('div');root.id='audit';home.append(root);
 root.innerHTML='<style>#audit{max-width:1280px;margin:40px auto 100px;font:14px/1.6 Pretendard,"IBM Plex Sans",sans-serif;color:#333}#audit h1{font-size:30px;font-weight:400;margin:0 0 12px}#audit p{max-width:900px;color:#777;font-size:13px;margin:8px 0}#audit .auditTop,#audit .auditFilters,#audit .auditSummary{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}#audit .auditTop{justify-content:space-between}#audit .auditSummary{padding:20px 0;border-block:1px solid #ddd;margin:24px 0}#audit .auditSummary strong{font-size:22px;font-weight:400;display:block}#audit .auditSummary div{min-width:100px}#audit .auditFilters{margin-bottom:16px}#audit select,#audit input,#audit button{font:inherit;border:1px solid #ddd;background:white;padding:7px 10px;color:#333;border-radius:0;max-width:100%}#audit button{cursor:pointer}#audit a{color:inherit;text-decoration:underline;text-underline-offset:3px}#audit .auditScroll{overflow-x:auto}#audit table{width:100%;border-collapse:collapse;min-width:880px;text-align:left}#audit th,#audit td{padding:12px 10px;border-bottom:1px solid #e5e5e5;vertical-align:middle;font-size:12px;font-weight:400}#audit th{color:#777;white-space:nowrap}#audit td:first-child{min-width:218px}#audit td:first-child a{font-size:14px;text-decoration:none}#audit td small{display:block;color:#888;font-size:11px}#audit td a.auditCell{text-decoration:none;display:inline-block;padding:4px 0}#audit td a.auditCell:hover{text-decoration:underline}#audit .missing{color:#ac452b}#audit .review{color:#967b42}#audit .na{color:#aaa}#audit .ok{color:#445e4c}#audit .auditWarn{color:#ac452b}#audit .auditFilters label{display:flex;align-items:center;gap:6px}#audit .auditFilters input[type=search]{flex:1;min-width:140px}#audit .auditTop a{font-size:12px}#audit [hidden]{display:none!important}@media(max-width:700px){#audit{margin-top:24px}#audit h1{font-size:25px}#audit .auditSummary div{min-width:75px}#audit .auditFilters{gap:8px}#audit th,#audit td{padding:9px 8px}}</style><div class="auditTop"><h1>Archive Audit</h1><a href="./editor.html">← Editor</a></div><p>현재 공개 Studies 기준으로 등록된 자료를 점검합니다. 숨긴 사진과 교체 내역을 반영합니다. 사진·출처의 실제 열림 여부와 공식성은 검증하지 않습니다.</p><p>누락은 자료 없음, 보완은 문서·설명·초안만 있거나 일부 세부 자료가 없는 상태입니다. 책·전시·강연의 도면·디테일은 해당 없음(—)으로 표시합니다.</p><div class="auditSummary" id="auditSummary"></div><div class="auditFilters"><select id="auditCategory" aria-label="분류"><option value="All">All categories</option><option>Architecture</option><option>Furniture</option><option>Objects</option><option>Exhibitions</option><option>Books</option><option>Talks</option></select><select id="auditField" aria-label="점검 항목"><option value="All">All sections</option><option>Photographs</option><option>Drawings</option><option>Details</option><option>Notes</option><option>References</option></select><label><input id="auditOnly" type="checkbox" checked> 정비 필요만</label><input id="auditSearch" type="search" placeholder="작품명 / 설계자" aria-label="작품 검색"><button id="auditReload">다시 불러오기</button></div><p id="auditStatus" role="status">기록을 불러오는 중…</p><div class="auditScroll"><table><thead><tr><th>Work</th><th>Photographs</th><th>Drawings</th><th>Details / Joints</th><th>Notes</th><th>References</th><th>정비</th></tr></thead><tbody id="auditRows"></tbody></table></div><p>항목을 클릭하면 해당 섹션의 편집기로 이동합니다. 기존 전시·책·강연은 기본 기록 편집기로 이동하며 사진 갤러리 전체의 편집은 아직 지원하지 않습니다.</p>';
 const el=id=>root.querySelector('#'+id),{fields,rowFor}=auditInventory();
 let inventory=[],unavailable=[],loading=false,failedRows=0;
 const publicRow=r=>r.public!==false&&r.published!==false&&r.private!==true&&r.visibility!=='private'&&r.status!=='draft';
 function render(){
  const cat=el('auditCategory').value,field=el('auditField').value,search=norm(el('auditSearch').value);
  const scoped=inventory.filter(r=>(cat==='All'||r.cat===cat)&&(!search||withAliases(norm(r.title+' '+r.by),'').includes(search)));
  const actionable=r=>(field==='All'?fields:[field]).some(f=>['missing','review'].includes(r.cells[f].kind));
  const filtered=scoped.filter(r=>!el('auditOnly').checked||actionable(r)).sort((a,b)=>b.gaps-a.gaps||b.reviews-a.reviews||a.title.localeCompare(b.title));
  const countMissing=scoped.reduce((n,r)=>n+fields.filter(f=>(field==='All'||field===f)&&r.cells[f].kind==='missing').length,0);
  const countReview=scoped.reduce((n,r)=>n+fields.filter(f=>(field==='All'||field===f)&&r.cells[f].kind==='review').length,0);
  const cards=[['작품',scoped.length],['정비 필요',scoped.filter(actionable).length],['누락 항목',countMissing],['보완 항목',countReview]];
  el('auditSummary').replaceChildren(...cards.map(([label,n])=>{const div=document.createElement('div'),strong=document.createElement('strong');strong.textContent=n;div.append(strong,label);return div}));
  el('auditRows').replaceChildren(...filtered.map(r=>{
   const tr=document.createElement('tr'),name=document.createElement('td'),link=document.createElement('a'),sub=document.createElement('small');
   link.href=r.detailURL;link.textContent=r.title;sub.textContent=[r.cat,r.by].filter(Boolean).join(' · ');name.append(link,sub);tr.append(name);
   for(const f of fields){const c=r.cells[f],td=document.createElement('td'),url=c.kind!=='na'&&r.editURL(c.part),a=document.createElement(url?'a':'span');a.className='auditCell '+c.kind;a.textContent=c.text;if(url){a.href=url;a.setAttribute('aria-label',r.title+' · '+f+' · '+c.text+' 편집')}td.append(a);tr.append(td)}
   const end=document.createElement('td');end.textContent=r.gaps||r.reviews?[r.gaps?'누락 '+r.gaps:'',r.reviews?'보완 '+r.reviews:''].filter(Boolean).join(' / '):'등록 완료';tr.append(end);return tr;
  }));
  const warn=unavailable.length?' · 불러오지 못한 분야: '+unavailable.join(', '):'';
  el('auditStatus').className=warn||failedRows?'auditWarn':'';
  el('auditStatus').textContent=(loading?'불러오는 중…':filtered.length+' / '+scoped.length+'개 표시')+warn+(failedRows?' · '+failedRows+'개 작품 계산 실패 (미집계)':'');
 }
 async function load(){
  if(loading)return;loading=true;el('auditReload').disabled=true;inventory=[];unavailable=[];failedRows=0;render();
  if(!baseline){unavailable=['편집 데이터 (curation.json)'];loading=false;el('auditReload').disabled=false;render();return}
  const safeAdd=item=>{try{inventory.push(rowFor(item))}catch(e){failedRows++;console.warn('Audit row unavailable',item.key,e)}};
  try{
   for(const cat of categories)for(const [key,v] of entriesOf(cat))safeAdd({cat,title:v.info.title,by:v.info.credit||'',key,created:true});
   for(const f of chairs)safeAdd({cat:'Furniture',title:f[1],by:f[2],key:chairLink(f[0]),f});
   for(const obj of objects)safeAdd({cat:'Objects',title:obj.title,by:obj.by,key:'#objects/'+obj.key,obj});
   const api=await import('./firestore.js');
   const [a,e]=await Promise.allSettled([api.readCollection('a'),api.readCollection('e')]);
   if(a.status==='fulfilled')for(const [id,r] of a.value.filter(([,r])=>publicRow(r))){
    const d=applyBuilding(recordItem('a',id,r)),key='#architecture/'+d.key;
    safeAdd({cat:'Architecture',title:d.supplement?.title||d.title,by:d.supplement?.credit||d.author,key,d,legacyId:id});
   }else unavailable.push('Architecture');
   if(e.status==='fulfilled'){
    ingestBooks(e.value);for(const d of [...(events||[]),...(libraryRows||[])]){
     const cat=d.kind[0].toUpperCase()+d.kind.slice(1);
     safeAdd({cat,title:d.title,by:d.author,key:d.href,d,event:true,legacyId:decodeURIComponent(d.href.split('/')[1])});
    }
   }else unavailable.push('Exhibitions / Books / Talks');
  }catch(e){unavailable.push('Firestore');console.warn('Audit load unavailable',e)}
  finally{loading=false;el('auditReload').disabled=false;render()}
 }
 for(const id of ['auditCategory','auditField','auditOnly','auditSearch'])el(id).addEventListener(id==='auditSearch'?'input':'change',render);
 el('auditReload').onclick=()=>{if(!baseline){location.reload();return}load()};
 load();
}
