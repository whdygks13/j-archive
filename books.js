const books={
 pride:{
  name:'오만과 편견',kind:'Novel',label:'1813',where:'Chapter 36',
  quote:'Till this moment, I never knew myself.',ko:'이 순간까지 나는 나 자신을 몰랐다.',
  source:'Project Gutenberg',url:'https://www.gutenberg.org/files/1342/1342-h/1342-h.htm#:~:text=Till%20this%20moment%2C%20I%20never%20knew%20myself',
  thought:'엘리자베스가 편지를 다시 읽을 때 달라진 건 편지의 내용이 아니다. 그동안 누구의 말은 쉽게 믿었고 누구의 말에는 유독 인색했는지, 자기 판단의 버릇이 보이기 시작한다.',
  question:'가족과 같은 방에 있으면서도 대화에서 잠시 빠질 수 있을까?',
  test:'한 식탁을 둘러싼 의자 중 하나만 창가로 옮겨 본다. 그 자리에 앉은 사람이 고개를 돌리면 대화에 참여하고, 정면을 보면 바깥 풍경에 집중할 수 있도록 의자의 각도를 바꿔 본다.',
  key:'suh',link:'복도 밖에서도 안쪽의 움직임이 보인다. 시선과 몸이 서로 다른 거리를 갖는 장면이다.'},
 seven:{
  name:'건축의 일곱 등불',kind:'Architecture',label:'1849',where:'The Lamp of Memory · § X',
  quote:'Therefore, when we build, let us think that we build for ever.',ko:'그러니 무언가를 지을 때는 영원히 남을 것을 짓는다고 생각하자.',
  source:'Wikisource',url:'https://en.wikisource.org/wiki/Page:Ruskin_-_The_Seven_Lamps_of_Architecture.djvu/247',
  thought:'오래된 계단에서 가장 먼저 눈에 들어오는 건 한가운데가 움푹 팬 디딤판이다. 그 부분을 반듯하게 메우면 수많은 사람이 같은 곳을 밟았다는 기록도 함께 사라진다.',
  question:'한 세대 뒤에 바꿀 부분과 남겨 둘 부분은 어디서 만날까?',
  test:'오래된 벽에 새 선반을 다는 상세를 그린다. 벽에 직접 고정한 안과 바닥에서 자립하는 안을 나란히 놓고, 선반을 걷어낸 뒤 벽에 남는 자국까지 그려 본다.',
  key:'lloyd',link:'외부로 드러난 설비를 따라 건물에서 서로 다른 시기에 교체될 부분을 짚어 본다.'},
 stones:{
  name:'고딕의 본질',kind:'Essay',label:'Kelmscott Press',where:'The Stones of Venice · Vol. II, Ch. VI',
  quote:'You must either make a tool of the creature, or a man of him.',ko:'그를 도구로 만들지, 한 사람으로 대할지 선택해야 한다.',
  source:'Lancaster University',url:'https://www.lancaster.ac.uk/fass/ruskin/eSoV/texts/vol10/vol10p192.html',
  thought:'같은 무늬를 열 번 새길 때 마지막 잎사귀의 방향을 바꿔도 될까. 한 사람이 어디까지 스스로 정할 수 있었는지 생각하며 반복되는 장식을 다시 본다.',
  question:'도면에서 어디까지 정하면 만드는 사람의 판단이 남을까?',
  test:'의자의 접합부를 그릴 때 두 부재가 맞닿는 면과 조립 순서만 먼저 정한다. 손에 닿는 모서리는 만드는 사람이 직접 깎아 보고 정하도록 남겨 둔다. 세 번 만든 뒤 같은 부분과 달라진 부분을 사진으로 비교한다.',
  key:'red',link:'막대가 만나는 자리를 확대해 조립을 위해 지켜야 하는 부분과 손으로 다듬을 수 있는 부분을 구분해 본다.'}
};
function bookEntry(d,i){
 const x=books[d.key];
 return `<button class="entry exEntry" data-id="${i}"><div class="exThumb">${img(d)}</div><span class="id">${d.id}　/　${x.kind}</span><h3>${d.title}</h3><small>${d.by}</small><span class="bookKo">${x.name}</span></button>`
}
function bookHead(d,x){
 return `<dl class="facts"><dt>Author</dt><dd><a href="#Archive/Books/by/${encodeURIComponent(maker(d))}">${maker(d)} ↗</a></dd><dt>${d.key==='stones'?'Press':'Published'}</dt><dd>${x.label}</dd><dt>Title</dt><dd lang="ko">${x.name}</dd></dl>`
}
function bookStory(d,x,chapters,reference){
 const other=data.find(a=>a.key===x.key);
 chapters.length=0;
 chapters.push(['Book',`<figure><button class="print" aria-label="속표지 확대"><img src="${assets[d.key]}" alt="${d.title}"></button><figcaption><span>${x.name}</span><span>${x.label}</span></figcaption><p class="desc"><small>감상 초안</small>${d.note}</p></figure>`],
 ['Passage',`<blockquote lang="en">“${x.quote}”</blockquote><p class="desc"><small>번역 초안</small>${x.ko}</p>${reference(x.url,x.where,x.source)}`],
 ['Thoughts',`<p class="desc"><small>독서 노트 초안</small>${x.thought}</p>`],
 ['Ideas',`<div class="exIdea"><small>설계 실험 제안 · 초안</small><h4>${x.question}</h4><p class="desc">${x.test}</p></div><a class="bookCross" href="#Archive/${other.cat}/${other.key}"><img loading="lazy" src="${assets[other.key]}" alt=""><span>${other.cat}　/　${other.id}<strong>${other.title} ↗</strong><span class="desc">${x.link}</span></span></a>`],
 ['References',reference(x.url,'Original text',x.source)+reference(credits[d.key],'Book image','Wikimedia Commons')],
 ['Related',relatedWorks(d)]);
}
