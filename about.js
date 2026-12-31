const frameSource='https://www.1stdibs.com/furniture/seating/armchairs/red-blue-chair-gerrit-rietveld-cassina/id-f_15006742/';
function aboutPage(){
 const source=(url,label)=>`<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`;
 return `<article class="aboutJo">
 <div class="bar"><h1>About</h1></div>
 <div class="joIntro"><div><h2>John Jo</h2><small>조요한　 /　 SECOND IMPRESSIONS</small></div>
 <div><small>소개글 초안</small>
 <p>SECOND IMPRESSIONS는 제인 오스틴의 『오만과 편견』의 초기 제목인 First Impressions에서 출발했다. 첫인상은 수집의 계기이고, 두 번째 인상은 아카이빙의 이유다.</p>
 <p>같은 건물도 차를 타고 지나갈 때와 걸어서 다가갈 때 다르게 보인다. 차창 너머로는 건물의 윤곽이 먼저 들어오고, 걸음을 늦추면 입구 옆에 누군가 앉아 있는 낮은 턱이 보인다.</p>
 <p>의자를 볼 때도 비슷하다. 멀리서는 등받이의 곡선이 눈에 들어오고, 가까이 가면 좌판 아래에서 두 부재가 어떻게 만나는지 궁금해진다.</p>
 <p>이곳에 건축과 가구, 전시와 책, 오브젝트를 함께 모은다. 서로 다른 크기의 작업에서 같은 질문을 발견하면 한자리에 놓고 다시 본다.</p>
 <a href="#Selected">Selected ↗</a></div></div>
 <div class="joPlate"><a href="#Archive/Architecture/sendai"><img src="sendai.webp" alt="Sendai Mediatheque">01　Sendai Mediatheque ↗</a><a href="#Construction/Wood/pins"><img src="rietveld-frame.jpg" alt="Red and Blue Chair · 각재의 교차부">02　Red and Blue Chair ↗</a></div>
 <div class="joNotes"><h3>Notes & credits</h3><div>
 <p>Studies에 실린 감상과 소개는 초안입니다. Records는 기존에 저장한 기록입니다. 전시와 책은 실제 관람·소장 이력과 다를 수 있습니다. 표지는 센다이 미디어테크 사진을 여섯 가지 건축 기호로 재구성했습니다.</p>
 <details><summary>Furniture photography</summary>${source(frameSource,'Red and Blue Chair · Frame detail · 1stDibs')}${data.filter(d=>frames[d.key]).map(d=>source(frames[d.key][5],d.title+' · '+frames[d.key][4])).join('')}</details>
 <details><summary>Archive images</summary>${data.filter(d=>credits[d.key]).map(d=>source(credits[d.key],d.title+' · '+new URL(credits[d.key],location.href).hostname)).join('')}</details>
 <details><summary>Type</summary>${source('Pretendard-LICENSE.txt','Pretendard · Kil Hyung-jin · SIL OFL')}</details></div></div></article>`
}
