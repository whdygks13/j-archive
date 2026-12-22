const samPdf='https://www.davidegroppi.com/Site/Products/1A373-1A374-1A375-1A376-SAMPEI/Datasheet/1A373-1A374-1A375-1A376-SAMPEI.pdf';
const originalLamp='https://www.anglepoise.com/product-category/original-1227/original-1227-desk-lamp/';
const spareSpring='https://www.anglepoise.com/product/apex-range-zinc-plated-spring-set-grey/';
const samDrawings=[
 ['230','2,150','795','가장 낮은 모델. 260과 수평 치수 차이는 약 15mm다.'],
 ['260','2,350','810','230보다 높이는 약 200mm 늘지만 상단 수평 치수는 약 15mm 늘어난다.'],
 ['290','2,600','1,000','260보다 높이가 약 250mm, 상단 수평 치수가 약 190mm 늘어난다.'],
 ['440','3,900','1,500','290보다 높이가 약 1,300mm, 상단 수평 치수가 약 500mm 늘어난다.']
].map(([name,height,reach,note],i)=>({name,height,reach,note,src:'sam'+(i+1)+'.svg',title:'SAMPEI '+name+' · Davide Groppi',flux:i===3?'1,859 / 1,943':'1,795 / 1,890'}));
function objectHeader(d){
 const fields=d.key==='sam'?[['Design','Enzo Calabrese & Davide Groppi'],['Year','2011'],['Type','Indoor floor lamp']]:d.key==='lamp'?[['Design','George Carwardine'],['First sold','1935'],['Type','Desk lamp']]:[['Maker','Anglepoise'],['Model','90'],['Study','Spring assembly']];
 return '<dl class="facts">'+fields.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'
}
function samData(i){
 const a=samDrawings[i];
 return `<button class="openSam" data-samopen="${i}" aria-label="SAMPEI ${a.name} 도면 확대"><img src="${a.src}" alt="${a.title}"></button>
 <div class="samLine"><span>Model</span><span>Height ≈</span><span>Horizontal ≈</span><span>Base</span></div>
 ${samDrawings.map((v,j)=>`<button class="samLine" data-sam="${j}" aria-pressed="${j===i}"><span>${v.name}</span><span>${v.height}</span><span>${v.reach}</span><span>450</span></button>`).join('')}
 <p class="samUnits">mm　／　© Davide Groppi srl</p>
 <div aria-live="polite"><p class="desc">${a.note} 수평 치수는 도면 상단의 치수선 기준이며, 바닥에 빛이 닿는 거리와는 다르다.</p>
 <div class="samLight"><h4>Light　/　${a.name}</h4><div><span>2,700 K　/　3,000 K</span><span>${a.flux} lm</span></div><div><span>LED · Direct</span><span>Max 21 W　·　CRI &gt; 90</span></div></div></div>`
}
function objectChapters(d,chapters,reference){
 const k=d.key,sam=k==='sam',arm=k==='lamp';
 const pic=(url,title,text='',draft=false)=>`<figure><button class="print" aria-label="${title} 확대"><img src="${url}" alt="${title}"></button><figcaption><span>${title}</span><span>${sam?'© Davide Groppi':'Wikimedia Commons'}</span></figcaption>${text?`<p class="desc">${draft?'<small>감상 초안</small>':''}${text}</p>`:''}</figure>`;
 const method=(name,copy)=>`<div class="method"><strong>${name}</strong><p class="desc">${copy}</p></div>`;
 chapters.length=0;
 chapters.push(['Photos',pic(assets[k],d.title,d.note,true)+(sam?pic('sampei-05.webp','Table & base','테이블 바깥에 받침을 두고, 갓은 상판 안쪽으로 들어온다. 받침과 빛이 필요한 자리가 멀어질수록 휘어진 선이 또렷해진다.',true):'')]);
 if(sam){
 chapters.push(['Drawings',`<div class="samSheet"><div class="levels" role="group" aria-label="SAMPEI model">${samDrawings.map((m,i)=>`<button data-sam="${i}" aria-pressed="${!i}">${m.name}</button>`).join('')}</div><div class="samData">${samData(0)}</div></div>`]);
 chapters.push(['Process',`<div class="making"><h4>From base to light</h4>${pic('sampei-02.webp','Stem & head')}
 ${method('01　Base','도장한 강철 받침의 폭은 네 모델 모두 450mm다. 설치 사진에서 받침의 위치와 테이블 모서리를 먼저 비교해 보자.')}
 ${method('02　Joint','받침 쪽 조인트는 연마한 AISI 316L 스테인리스다. 내부 고정 방식과 조인트의 회전 범위는 기술서에 표시되지 않았다.')}
 ${method('03　Stem','도장한 유리섬유 지지대에는 낚싯대의 유연성을 활용했다. 어느 한 점에서 꺾이는 관절과 달리 길이를 따라 곡선이 나타난다.')}
 ${method('04　Head','끝에는 직접광을 내는 일체형 LED 모듈이 달린다. 스위치와 조광기는 전선에 있다.')}
 <div class="evidence"><h5>Reading</h5><small>형태 해석</small></div><p class="desc">헤드가 달린 끝단과 받침을 따로 보면, 지지대의 곡률과 광원이 향하는 방향은 서로 다른 문제다. 아래 사진에서 가느다란 지지대의 마지막 방향과 갓의 아랫면을 비교해 보자.</p>
 ${pic('sampei-08.webp','Head & direction')}</div>`]);
 chapters.push(['In situ',pic('sampei-03.webp','Light in a tall room','천장이 높은 방에서도 조명은 테이블 가까이 내려와 있다. 방의 높이와 사람이 앉는 높이 사이에 또 하나의 기준선이 생긴다.',true)]);
 chapters.push(['References',reference(credits.sam,'SAMPEI · Photography','Davide Groppi')+reference(samPdf,'Materials & lighting data','PDF · pp. 1–2')]);
 }else{
 chapters.push(['Process',`<div class="making"><h4>${arm?'Moving the light':'A closer look at the springs'}</h4>
 ${arm?method('01　Arm','갓과 받침 사이의 관절을 따라가면 어느 부재가 움직일 때 갓의 위치가 바뀌는지 보인다.')+method('02　Balance','Anglepoise가 설명하는 Original 1227의 핵심은 장력을 이용해 팔의 균형을 잡는 스프링이다.')+method('03　Edition','현재 판매하는 Original 1227용 스프링 키트는 1938–1968년 Model 1227과 호환되지 않는다. 사진 속 제품의 생산 연도는 확인되지 않았다.'):method('01　Anchor','사진에서 스프링 아래쪽의 고리와 위쪽의 걸림점을 각각 따라가 보자. 가운데와 양쪽의 걸림 위치가 다르다.')+method('02　Spring','제작사는 Model 90에 쓸 수 있는 아연 도금 스프링 세트를 따로 안내한다. 사진만으로 스프링의 강성이나 초기 장력은 알 수 없다.')}
 <div class="evidence"><h5>Reading</h5><small>비교 관찰</small></div><p class="desc">1227은 관절이 있는 팔 전체를, Model 90은 스프링이 고정되는 지점을 살펴보기 좋은 사례다. 두 사진은 서로 다른 모델을 보여준다.</p></div>`]);
 chapters.push(['References',reference(credits[k],'Photograph','Wikimedia Commons')+(arm?reference(originalLamp,'Original 1227','Anglepoise')+reference('https://www.anglepoise.com/product/original-1227-spring-kit/','Spring kit · Compatibility','Anglepoise'):reference(spareSpring,'Model 90 · Spring set','Anglepoise'))]);
 }
}
function objectConnections(d){
 const line=d.key==='sam',keys=line?['wass','munich']:['swan','sam'];
 return `<div class="connections objectLinks"><p>${line?'A line that holds':'Movement & balance'}</p><div class="kin">${keys.map(k=>{const a=data.find(m=>m.key===k);return `<a class="work" href="#Archive/${a.cat}/${k}${k==='munich'?'':'/process'}"><img loading="lazy" src="${assets[k]}" alt="">${a.title}<small>${a.cat}</small></a>`}).join('')}</div><p class="desc">${line?'SAMPEI의 유리섬유는 휘고, 바실리 체어의 강관은 구부려 만든 형태를 유지한다. 뮌헨 올림픽 경기장에서는 당겨진 케이블이 지붕을 받친다.':'Swan의 회전축과 SAMPEI의 유연한 지지대를 비교해 보자. 움직임이 한 지점에 모이는지 부재 전체에 퍼지는지 살펴볼 수 있다.'}</p></div>`
}
