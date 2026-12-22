// Construction studies reference existing records and source material.
function constructionIndex(){
 const smt='https://www.smt.jp/info/photolibrary/3-4f/detail/03007.html';
 const sbp='https://www.sbp.de/en/project/roof-for-munich-olympic-stadium-1972/';
 const studies=[
 ['straps','Fabric','Leather straps','barca','T250Ljoint.webp','가죽 띠와 가로대','Knoll의 설명서에는 좌면과 등받이의 쿠션을 가죽 띠 17개로 지지한다고 적혀 있다.','쿠션을 걷어 내면 앞 가로대에서 띠가 방향을 바꾸는 곳이 보인다. 띠의 끝을 고정하는 부품은 모델에서 확인되지 않는다.','roof',craft.barca.extra[1]],
 ['roof','Metal','Cable net','munich','munich.webp','케이블 그물과 마스트','경기장 지붕은 가장자리 케이블로 둘러싸인 여러 안장형 그물면으로 구성된다. 마스트가 이 구조를 지지한다.','지붕의 능선과 낮아지는 가장자리를 번갈아 따라가 보자. 지지점의 높이 차이가 그물면의 굴곡으로 읽힌다.','straps',sbp],
 ['pins','Wood','Wooden pins','red','rietveld-frame.jpg','짜맞춤과 나무 핀','Cassina는 너도밤나무 원목 프레임에 짜맞춤과 나무 핀을 쓴다. 노란 단부는 가로재 끝에 칠한 색이다.','검은 각재가 교차점을 지나 돌출된다. 끝면은 보이지만, 나무 핀의 위치나 깊이는 사진만으로 정할 수 없다.','weld'],
 ['weld','Metal','Welded frame','barca','KNO_BAR_6043.jpg','강재의 교차와 연마','Knoll의 304 스테인리스 사양은 강재를 성형하고 용접한 다음 손으로 거울처럼 연마한다.','빛이 X자 교차부를 지나며 어떻게 이어지는지 본다. 이 사진으로 용접선의 정확한 위치나 프레임 사양을 판정할 수는 없다.','pins'],
 ['tube','Metal','Tube bending','wass','TSA986frame.webp','강관을 구부려 만든 모서리','Knoll은 지름 1인치의 이음매 없는 강관을 쓴다. 팔걸이와 다리 사이에서 구부러진 구간이 보인다.','한 줄의 강관이 수평에서 수직으로 넘어가는 지점을 찾는다. 띠를 숨긴 모델의 빈틈은 실제 이음부로 단정할 수 없다.','truss'],
 ['truss','Metal','Tubular truss','sendai','inside.webp','강관이 모여 만든 기둥','센다이 미디어테크의 13개 튜브가 바닥판을 지지한다. 튜브 하나는 가는 강관을 그물처럼 엮은 구조다.','서가 사이의 기둥을 찾아보자. 아래 원문에서 8번 튜브를 올려다보면 여러 선이 하나의 단면을 만드는 방식이 잘 보인다.','tube',smt],
 ['veneer','Wood','Veneered plywood','red','spec-redside.png','합판과 무늬목','자작나무 합판에 너도밤나무 무늬목을 입힌다. 좌판은 파란색, 등판은 빨간색으로 마감한다.','면의 색이 바뀌는 곳과 목재의 역할이 바뀌는 곳을 대조해 보자. 도장 아래의 적층 수는 공개 자료에서 확인되지 않는다.','seam'],
 ['seam','Fabric','Hand stitching','egg','photos-egg.webp','곡면을 감싸는 손바느질','프리츠 한센은 Egg 한 점을 손으로 봉제하는 데 1,100땀이 들어간다고 소개한다.','등판에서 팔걸이로 넘어가며 곡률이 바뀐다. 줄무늬가 굽는 방향과 가장자리 선을 구분해 보면 천이 셸을 감싸는 형태가 읽힌다.','veneer',craft.egg.extra[1]],
 ['tilt','Mechanism','Adjustable tilt','egg','spec-egg.png','셸의 기울기 조절','기울임 장치에는 판금, 강관, 스프링강이 들어간다. 3316 도면에서 의자의 깊이는 790–950mm로 표시된다.','측면에서 등받이 끝의 궤적을 살펴보자. 깊이의 변화량은 의자 전체가 차지하는 공간의 차이이며 스프링의 이동량과 구분해야 한다.','swivel'],
 ['swivel','Mechanism','Swivel joint','swan','photos-swan.webp','좌판과 회전축','지름 28mm의 축을 두께 5mm의 강판에 용접한 뒤 아연으로 표면을 처리한다.','넓은 셸에서 가는 축으로 힘이 모이는 곳에 강판이 놓인다. 판이 셸에 체결되는 방식은 기술서에서 확인되지 않는다.','tilt'],
 ['sling','Fabric','Suspended seat','wass','TSA986support.webp','띠로 만든 좌면','등받이와 좌면, 팔걸이에 각각 띠를 사용한다. 가죽과 캔버스 등 마감 사양이 있다.','등을 받치는 넓은 띠와 팔이 닿는 좁은 띠를 비교해 보자. 띠가 걸리는 강관의 방향도 함께 바뀐다.','tuft'],
 ['tuft','Fabric','Button tufting','barca','KNO_BAR_3930.jpg','단추로 당겨 만든 표면','쿠션의 사각 조각 40개를 재단하고 가장자리를 손으로 두른 뒤 단추로 당겨 고정한다.','단추를 중심으로 쿠션의 표면이 안쪽으로 꺼진다. 봉제선과 단추가 만나는 자리에서 표면의 깊이가 달라진다.','sling']
,['flex','Mechanism','Flexible stem','sam','sampei-08.webp','유리섬유 지지대','SAMPEI는 휘어지는 낚싯대의 원리를 활용한다. 도장한 유리섬유 지지대와 강철 받침 사이에는 연마한 316L 스테인리스 조인트가 있다.','받침 위치를 기준으로 지지대가 위로 갈수록 어느 쪽으로 휘는지 따라가 보자. 사진으로 조인트의 가동 범위까지 판단할 수는 없다.','balance',samPdf],
 ['balance','Mechanism','Spring balance','lamp','lamp.webp','관절과 스프링','Anglepoise Original 1227은 장력을 이용하는 스프링으로 팔의 균형을 잡는다.','갓이 멀어질 때 각 관절의 위치와 스프링의 길이가 어떻게 달라질지 살펴보자. 사진 한 장으로 정확한 작동력은 알 수 없다.','flex',originalLamp]
 ];
 return studies.map(([id,group,title,key,src,ko,fact,reading,pairId,source],i)=>{
 const rec=data.find(a=>a.key===key);
 return {id,group,title,key,src,ko,fact,reading,pairId,rec,number:'C.'+String(i+1).padStart(2,'0'),url:source||sheets[key][2].replace('#page=3','#page=2'),origin:({sam:'Davide Groppi',lamp:'Anglepoise',sendai:'Sendai Mediatheque',munich:'sbp',egg:'Fritz Hansen',swan:'Fritz Hansen',red:'Cassina',wass:'Knoll',barca:'Knoll'})[key]}
 })
}
const questions={
 flex:'빛을 지지점에서 멀리 보낼 때 SAMPEI는 긴 부재의 휨을 활용하고, 1227은 관절과 스프링으로 팔의 균형을 잡는다. 움직이는 부분은 어디일까?',
 straps:'가죽 띠는 금속 가로대에 걸리고, 지붕 그물은 가장자리 케이블과 마스트에 매달린다. 당기는 힘이 어디서 끝나는지 따라가 보자.',
 pins:'각재가 만나는 곳은 노란 단부가 강조하고, 연마한 금속 표면은 이음의 흔적을 감춘다. 마감이 접합부를 어떻게 보이게 할까?',
 tube:'한쪽은 강관 하나를 구부려 방향을 바꾼다. 다른 쪽은 여러 강관을 엮어 바닥을 받친다. 선이 구조가 되는 두 방식을 비교해 보자.',
 veneer:'평평한 판과 굽은 셸에서 표면을 감싸는 재료는 각각 어떤 방식으로 가장자리에서 끝날까?',
 tilt:'회전축을 기준으로 무엇이 움직이는지 보자. 수평 회전과 등받이 기울임에 필요한 여유 공간은 어떻게 다를까?',
 sling:'몸이 닿는 면을 팽팽하게 걸 때와 두꺼운 쿠션을 점으로 당길 때, 하중을 받는 위치는 어떻게 바뀔까?'
};
function constructionPage(){
 const all=constructionIndex(),[,group,slug,mode]=location.hash.split('/');
 const groups=['All','Wood','Metal','Fabric','Mechanism'];
 const selected=groups.includes(group)?group:'All',list=all.filter(a=>selected==='All'||a.group===selected);
 const item=list.find(a=>a.id===slug)||list[0],other=all.find(a=>a.id===item.pairId),compare=mode==='compare';
 const link=(a,g=selected)=>'#Construction/'+g+'/'+a.id;
 const pairItems=compare?[item,other]:[item];
 const study=(a,i)=>`<article class="methodArticle">
 <button data-study="${i}" class="methodPic" aria-label="${a.title} 확대"><img src="${a.src}" alt="${a.ko}"></button>
 <div class="methodText"><div class="keyline"><span>${a.number}　/　${a.group}</span><span>${a.rec.id}</span></div>
 <h2>${a.title}</h2><a class="projectLink" href="#Archive/${a.rec.cat}/${a.key}${a.rec.cat!=='Architecture'?'/process':''}">${a.rec.title} ↗</a>
 <p lang="ko">${a.fact}</p><a class="methodSource" target="_blank" rel="noopener" href="${a.url}">${a.origin} · Source ↗</a>
 ${a.id==='pins'?'<a class="methodSource" target="_blank" rel="noopener" href="'+frameSource+'">Photo · 1stDibs ↗</a>':''}<h3>Reading</h3><p lang="ko">${a.reading}</p></div></article>`;
 main.innerHTML=`<section class="construction"><div class="bar"><h1>Construction<sup>${list.length}</sup></h1><div class="filters">${groups.map(g=>`<a class="${g===selected?'active':''}" href="#Construction/${g}">${g}</a>`).join('')}</div></div>
 <div class="workbench"><div class="methodList" aria-label="Construction index">${list.map(a=>`<a href="${link(a)}" ${a===item?'aria-current="page"':''}><span>${a.number}</span>${a.title}</a>`).join('')}</div>
 <div class="focus"><div class="studyTools"><span>${compare?'Comparison':item.ko}</span><a href="${link(item)}${compare?'':'/compare'}">${compare?'Single view ×':'Compare ＋'}</a></div>
 ${compare?`<p class="question">${questions[item.id]||questions[other.id]}</p>`:''}
 <div class="studyDisplay ${compare?'dual':''}">${pairItems.map(study).join('')}</div>
 ${compare?`<a class="flip" href="${link(other,other.group)}">View ${other.title} →</a>`:`<a class="pairLink" href="${link(item)}/compare"><img alt="" src="${other.src}"><span><small>Compare with　/　${other.rec.title}</small>${other.title}</span><em>↗</em></a>`}
 </div></div></section>`;
 const active=main.querySelector('.methodList [aria-current]'),strip=active.parentElement;
 if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=active.offsetLeft-12;
 main.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>openGallery(pairItems.map(a=>({src:a.src,title:a.rec.title+' · '+a.title})),Number(b.dataset.study)))
}
