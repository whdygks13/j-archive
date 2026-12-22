const selection=[
 {title:'Perspective',line:'유리 너머로 층이 겹치고, 천 너머로 계단이 비친다. 한 걸음 옆으로 가면 무엇이 먼저 사라질까?',works:[{key:'sendai'},{key:'suh'}]},
 {title:'Structure',line:'경기장의 지붕에서 조명의 끝까지, 지지점에서 멀어지는 선을 따라간다.',works:[{key:'munich'},{key:'sam'}]},
 {title:'Making',line:'노란색으로 칠한 끝면은 보이지만, 각재를 잇는 나무 핀은 어디에 숨었을까?',works:[{key:'red',src:'photos-red.webp'},{key:'red',src:'rietveld-frame.jpg',label:'Frame detail',url:'#Construction/Wood/pins',credit:'Red and Blue Chair · 1stDibs'}]},
 {title:'Thoughts',line:'가장 가까운 ‘우리’가 한 사람의 발목을 잡는 순간은 언제일까?',works:[{key:'pride'}]}
];
let selectionObserver;
function renderSelection(){
 shown=[];
 const number=i=>String(i+1).padStart(2,'0');
 function plate(w){
  const d=data.find(a=>a.key===w.key);
  const tag=w.url?'a':'button';
  const action=w.url?'href="'+w.url+'"':'data-id="'+(shown.push(d)-1)+'"';
  return `<${tag} class="entry selPlate" ${action}><span class="selImg"><img src="${w.src||assets[d.key]}" alt="${w.label||d.title}"></span><span class="selCaption">${w.label||d.title} ↗<small>${w.credit||d.by}</small></span></${tag}>`
 }
 main.innerHTML=`<article class="selection"><div class="selIntro"><h1>Selected</h1><div class="selNav">${selection.map((s,i)=>`<button data-chapter="${i}"><span>${number(i)}</span> ${s.title}</button>`).join('')}</div></div>
 ${selection.map((s,i)=>`<section class="selSection sel${i}"><div class="selText"><h2><span>${number(i)}</span>${s.title}</h2><p>${s.line}</p>${i===3?'<a href="#Collections/4">Room to Withdraw ↗</a>':''}</div>${s.works.map(plate).join('')}</section>`).join('')}
 <div class="selEnd"><span>John Jo　 /　 큐레이션 초안</span><a href="#Archive">Explore the full archive ↗</a></div></article>`;
 const sections=main.querySelectorAll('.selSection');
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 main.querySelectorAll('[data-chapter]').forEach((b,i)=>b.onclick=()=>sections[i].scrollIntoView({behavior:motion?'smooth':'instant'}));
 if(motion&&'IntersectionObserver' in window){
  selectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('selSeen');selectionObserver.unobserve(e.target)}
  }),{rootMargin:'0px 0px -4% 0px'});
  sections.forEach(s=>selectionObserver.observe(s))
 }
}
