const collectionNotes=[
 ['지붕의 가장 높은 점에서 가장자리까지, 케이블을 따라 시선을 내린다.','등을 받치는 면이 끝나는 자리에서 강관은 어느 방향으로 꺾일까.','받침에서 광원까지 한 줄로 이어지는 휨을 본다.'],
 ['등받이가 양옆으로 돌아오며 작은 방의 벽이 된다.','얇은 천이 집의 윤곽만 남겼을 때에도 복도의 깊이가 읽힌다.','좌판과 등판을 바닥과 벽으로 바꾸어 읽어 본다.','집 한 채가 건물 모서리에 걸리자 주변의 크기를 다시 가늠하게 된다.','팔걸이에서 등받이로 넘어가는 곡면을 따라간다.','얼굴을 크게 만들자 그 주위를 한 바퀴 도는 일이 생긴다.'],
 ['스프링 끝과 회전축 사이의 간격을 본다.','설비가 본체에서 떨어져 나와 건물에 닿는 자리를 찾는다.','세 방향의 막대가 한 점을 지나 얼마나 더 뻗는지 살펴본다.','다리 두 개가 교차하는 곳에서 옆선을 따라가 본다.','강관이 이어지는 곳과 가죽이 걸리는 곳을 구분해 본다.','조명을 내릴 때 함께 움직이는 마디를 찾는다.','부재를 맞추는 과정에서 제작자가 직접 판단할 수 있는 부분은 어디일까.'],
 ['미술관에 들어가지 않아도 건물 아래에서 기다릴 수 있다.','거리에서 유리 너머로 먼저 보이는 활동을 찾는다.','넓은 지붕 아래 어디까지가 관람석처럼 느껴질까.','책장과 기둥 사이, 가던 길을 비켜 앉을 자리를 찾는다.','의자 하나가 놓이면 탁 트인 바닥에도 방향이 생긴다.'],
 ['가장 가까운 ‘우리’가 한 사람의 발목을 잡는 장면에서 잠시 멈춘다.','천 너머로 누군가 보인다. 보이는 거리와 다가갈 수 있는 거리가 다르다.','몸을 조금 돌리는 것만으로 옆 사람의 시선에서 벗어날 수 있을까.','한 공간을 공유하면서도 혼자 책에 집중할 수 있는 자리를 찾는다.']
];
const collectionPrompts=['세 작업의 지지점과 끝점만 남겨 그리면 무엇이 달라질까?','이 의자를 열 배로 키우면 어느 틈이 입구가 될까?','조립 순서를 거꾸로 따라갈 때 가장 먼저 풀어야 하는 부품은 무엇일까?','비가 오는 날에도 약속 없이 기다릴 수 있는 자리는 어디일까?','같은 식탁에서 고개를 돌리면 혼자가 되는 자리를 만들 수 있을까?'];
function collectionPage(set){
 const num=i=>String(i+1).padStart(2,'0');
 if(!set)return `<div class="bar"><h1>Collections<sup>${sets.length}</sup></h1></div><div class="folio">${sets.map((s,i)=>`<a href="#Collections/${i}" class="folioRow"><span class="folioLabel">C.${num(i)}　/　${s.items.length} works</span><div><h2>${s.title}</h2><p>${s.ko}</p></div><div class="folioPair">${[s.items[0],s.items[i===2?2:1]].map(img).join('')}</div><span aria-hidden="true">↗</span></a>`).join('')}</div>`;
 const n=sets.indexOf(set),next=(n+1)%sets.length;
 return `<article class="collection"><div class="bar"><h1>${set.title}</h1><a href="#Collections">All collections ↗</a></div>
 <div class="collectionLead"><span class="folioLabel">C.${num(n)}　/　${set.items.length} works　 ·　 큐레이션 초안</span><h2>${set.ko}</h2><p>${set.text}</p></div>
 <div class="folioWorks">${set.items.map((d,i)=>`<button class="entry" data-id="${i}">${img(d)}<span class="folioLabel">${num(i)}　/　${d.cat}</span><h3>${d.title} ↗</h3><p>${collectionNotes[n][i]}</p></button>`).join('')}</div>
 <div class="collectionEnd"><div><span class="folioLabel">Design question</span><h2>${collectionPrompts[n]}</h2></div><a href="#Collections/${next}"><span class="folioLabel">Next collection</span>${sets[next].title} →</a></div></article>`
}
