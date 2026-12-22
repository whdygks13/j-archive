const records=new Map(),loadingRecords=new Set(),failedRecords=new Set();
let recordsDirty=false,showCloudPhotos=false,recordsOnly=false;
const publicText=v=>typeof v==='string'?v.trim():'';
const escaped=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function recordURL(value,photo=false){
 const v=publicText(value);
 if(photo&&/^data:image\/(jpeg|png|webp|gif);base64,[a-z0-9+/=]+$/i.test(v))return v;
 try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}
}
function recordItem(code,id,row){
 const key='entry-'+code+'-'+encodeURIComponent(id);
 const title=publicText(row.field1)||'Untitled',author=publicText(row.field2),info=publicText(row.field3);
 const photos=[],seen=new Set();
 function addPhoto(value,caption){
  const src=recordURL(value,true);
  if(src&&!seen.has(src)){photos.push({src,title:caption||title,caption});seen.add(src)}
 }
 addPhoto(row.photo,'');
 if(Array.isArray(row.items))for(const item of row.items)if(item?.type==='photo')addPhoto(item.src,publicText(item.caption)||publicText(item.desc));
 return {cloud:true,key,cat:cats[code.toUpperCase()],code,title,author,info,by:[author,info].filter(Boolean).join(' · '),note:publicText(row.desc),photos,source:recordURL(row.source),date:Number(row.createdAt?.toMillis?.()||row.createdAt)||0};
}
function requestRecords(category){
 const codes=Object.keys(cats).filter(c=>category==='All'||category===cats[c]).map(c=>c.toLowerCase());
 const pending=codes.filter(c=>!loadingRecords.has(c)&&!records.has(c)&&!failedRecords.has(c));
 if(pending.length){
  pending.forEach(c=>loadingRecords.add(c));
  Promise.all(pending.map(async code=>{
   try{
    const api=await import('./firestore.js');
    let docs;
    try{docs=await api.readCollection(code)}
    catch(e){
     if(!['unavailable','deadline-exceeded'].includes(e.code))throw e;
     await new Promise(resolve=>setTimeout(resolve,1400));
     docs=await api.readCollection(code);
    }
    records.set(code,docs.filter(([,r])=>r.public!==false&&r.published!==false&&r.private!==true&&r.visibility!=='private'&&r.status!=='draft').map(([id,row])=>recordItem(code,id,row)).sort((a,b)=>b.date-a.date).map((d,i)=>({...d,number:i+1})));
   }catch{failedRecords.add(code)}finally{loadingRecords.delete(code)}
  })).then(()=>{
   if(modal.open){recordsDirty=true;return}
   if(!search.hidden||route()[0]==='Archive'){
    render();revealFilter();
    const slug=location.hash.split('/')[2],ix=shown.findIndex(a=>a.cloud&&a.key===slug);
    if(search.hidden&&ix>=0)detail(ix)
   }
  })
 }
 return codes
}
function cloudBar(codes){
 const failed=codes.some(c=>failedRecords.has(c)),loading=codes.some(c=>loadingRecords.has(c));
 const count=codes.reduce((n,c)=>n+(records.get(c)?.length||0),0);
 return '<div class="recordBar"><span role="status">'+(loading?'기존 기록 불러오는 중…':failed?'일부 기록을 불러오지 못했어.':'Records　'+count+'　 /　 Studies　'+data.filter(a=>a.key!=='inside'&&codes.includes(a.id[0].toLowerCase())).length)+'</span>'+
 (failed?'<button data-retry>다시 시도</button>':'')+
 '<button data-origin aria-pressed="'+recordsOnly+'">'+(recordsOnly?'전체 보기':'기존 기록만')+'</button><button data-media aria-pressed="'+showCloudPhotos+'">'+(showCloudPhotos?'기록 사진 숨기기':'기록 사진 표시')+'</button><a href="/legacy.html?collection='+(codes.length===1?codes[0]:'a')+'">Map & legacy ↗</a><a href="/editor.html">Editor ↗</a></div>'
}
function recordCard(d,i,rows){
 const cover=showCloudPhotos&&d.photos.length?'<img loading="lazy" referrerpolicy="no-referrer" src="'+escaped(d.photos[0].src)+'" alt="'+escaped(d.title)+'">':'<span class="recordMark">'+d.code.toUpperCase()+'.'+String(d.number).padStart(2,'0')+'</span>';
 const ex=!rows&&['Books','Exhibitions'].includes(filter);
 return '<button class="entry recordCard '+(ex?'exEntry':'')+'" data-id="'+i+'"><div class="'+(ex?'exThumb':'pic')+'">'+cover+'</div><span class="id">'+d.cat+'　/　Record</span><h3>'+escaped(d.title)+'</h3><small>'+escaped(d.by)+'</small>'+(rows?'<span class="kind">'+d.cat+'</span><span class="openMark">↗</span>':'')+'</button>';
}
function recordDetail(d){
 modal.classList.add('reader');
 const header='<div class="top"><span>Record　/　'+d.cat+'</span><span><button data-step="-1">Prev</button> '+(current+1)+' / '+shown.length+' <button data-step="1">Next</button></span><button data-close>Close ×</button></div>';
 modal.innerHTML=header+'<div class="detail story recordView"><section class="info"><small>'+d.cat+'</small><h2>'+escaped(d.title)+'</h2><p class="desc">'+escaped(d.by)+'</p><div class="sections"><button data-more="'+d.cat+'">All '+d.cat+' ↗</button>'+(d.source?'<a target="_blank" rel="noopener noreferrer" href="'+escaped(d.source)+'">Source ↗</a>':'')+'<button class="mobileClose" data-close>×</button></div></section><div class="stream">'+d.photos.map((p,i)=>'<figure><button class="print" aria-label="사진 확대" data-record-photo="'+i+'"><img referrerpolicy="no-referrer" loading="lazy" src="'+escaped(p.src)+'" alt="'+escaped(p.title)+'"></button><figcaption>'+String(i+1).padStart(2,'0')+'　/　'+d.photos.length+'</figcaption><p class="desc">'+escaped(p.caption)+'</p></figure>').join('')+'<p class="desc">'+escaped(d.note)+'</p></div></div>';
 modal.querySelectorAll('[data-record-photo]').forEach((b,i)=>b.onclick=()=>openGallery(d.photos,i));
 modal.querySelectorAll('figure img').forEach(im=>im.onerror=()=>{im.parentElement.disabled=true;im.parentElement.textContent='사진을 불러올 수 없어.'});
}
const oldCat=new URLSearchParams(location.search).get('collection');
if(!location.hash&&/^[aefbo]$/.test(oldCat||''))history.replaceState(null,'','#Archive/'+({a:'Architecture',e:'Exhibitions',b:'Books',o:'Objects',f:'Furniture'})[oldCat]);

