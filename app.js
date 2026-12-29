const assets={"sendai":"sendai.webp","egg":"egg.webp","photos/egg":"photos-egg.webp","suh":"suh.webp","pride":"pride.webp","lamp":"lamp.webp","masp":"masp.webp","seven":"seven.webp","red":"red.webp","photos/red":"photos-red.webp","ron":"ron.webp","lloyd":"lloyd.webp","swan":"swan.webp","photos/swan":"photos-swan.webp","munich":"munich.webp","barca":"barca.webp","photos/barca":"photos-barca.webp","stones":"stones.webp","joint":"joint.webp","star":"star.webp","inside":"inside.webp","wass":"wass.webp","photos/wass":"photos-wass.webp"};const credits={"barca": "https://commons.wikimedia.org/wiki/File:Ngv_design%2C_ludwig_mies_van_der_rohe_%26_co%2C_barcelona_chair.JPG", "egg": "https://commons.wikimedia.org/wiki/File:The_Egg_Chair.jpg", "inside": "https://commons.wikimedia.org/wiki/File:Sendai_Mediatheque_3F.jpg", "joint": "https://commons.wikimedia.org/wiki/File:Anglepoise_90_close_up_springs.jpg", "lamp": "https://commons.wikimedia.org/wiki/File:Anglepoise1227.jpg", "lloyd": "https://commons.wikimedia.org/wiki/File:Lloyds_building_taken_2011.jpg", "masp": "https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Avenida_Paulista_de_S%C3%A3o_Paulo_05.jpg", "munich": "https://commons.wikimedia.org/wiki/File:2022-08-21_Olympiapark_M%C3%BCnchen_by_Sandro_Halank%E2%80%93025.jpg", "pride": "https://commons.wikimedia.org/wiki/File:PrideAndPrejudiceTitlePage.jpg", "red": "https://commons.wikimedia.org/wiki/File:Gerrit_thomas_rietveld%2C_red-blue_chair%2C_1946-56_ca.jpg", "ron": "https://commons.wikimedia.org/wiki/File:Ron_Mueck_head.jpg", "sendai": "https://commons.wikimedia.org/wiki/File:Sendai_Mediatheque_2009.jpg", "seven": "https://commons.wikimedia.org/wiki/File:The_Seven_Lamps_of_Architecture_-_titlepage.jpg", "star": "https://commons.wikimedia.org/wiki/File:Fallen_Star_by_Do_Ho_Suh.jpg", "stones": "https://commons.wikimedia.org/wiki/File:Kelmscott_Press_-_The_Nature_of_Gothic_by_John_Ruskin_%28first_page%29.jpg", "suh": "https://commons.wikimedia.org/wiki/File:Do-Ho_Suh%27s_%27New_York_Apartment%27.JPG", "swan": "https://commons.wikimedia.org/wiki/File:Ngv_design%2C_arne_jacobsen%2C_swan_chair%2C_1958.JPG", "wass": "https://commons.wikimedia.org/wiki/File:Marcel_Breuer_sitting_in_a_Wassily_chair.jpg"};;
const sizes={
 egg:[860,790,1040,370,'Fritz Hansen · 3316','https://fritzhansen.com/ko/products/egg-3316-lounge-chair-leather-3316l-tsar-gsn-fs'],
 swan:[740,680,770,400,'Fritz Hansen · 3320','https://neufert-cdn.archdaily.net/uploads/product_file/file/29956/Swan_Product_Fact_Sheet_2018_EN.pdf#page=3'],
 red:[655,830,880,330,'Cassina · 635 01','https://www.cassina.com/content/dam/ld/cassina/products/r/e/d/635-red-and-blue-online/09_scheda-prodotto/red_and_blue_635.pdf#page=2'],
 barca:[749,762,768,432,'Knoll · Barcelona','https://www.knoll.com/product/barcelona-chair?section=Design'],
 wass:[787,686,730,419,'Knoll · Wassily','https://www.knoll.com/shop/en_us/living-lounge-chairs/wassily-chair/100610546.html']
};
// Studio product bounds (top, bottom, centre X, uncropped image height).
const frames={
 egg:[405,3984,1997,4096,'Fritz Hansen','https://fritzhansen.com/products/egg-3316-lounge-chair-textile-3316t-tsw-gsn-fs'],
 swan:[298,3991,2257,4096,'Fritz Hansen','https://fritzhansen.com/products/swan-3320-lounge-chair-leather-3320l-s48n-ssw-gsn-fs'],
 red:[135,728,321,855,'Cassina',sizes.red[5]],
 barca:[562,3656,2051,4096,'Knoll','https://www.knoll.com/product/barcelona-chair'],
 wass:[1704,4431,2371,4800,'Design Within Reach','https://www.dwr.com/living-lounge-chairs/wassily-chair/7852.html']
};
function chair(d){
 const [top,bottom,cx,h]=frames[d.key],u=sizes[d.key][2]/(bottom-top)/1150*100;
 return '<span class="studio"><img src="'+assets['photos/'+d.key]+'" style="height:'+h*u+'%;bottom:'+(5-(h-bottom)*u)+'%;left:'+(50-cx*u)+'%" alt="'+d.title+'"></span>'
}
function measurements(d){
 if(!sizes[d.key])return '';
 const [w,depth,h,s,brand,url]=sizes[d.key];
 return '<div class="spec"><a href="'+url+'" target="_blank" rel="noopener">'+brand+'</a><p>W '+w+' · D '+depth+' · H '+h+' mm<br>Seat height '+s+' mm</p><small>목록은 제품 높이를 같은 축척으로 표시해. 사진의 각도에 따라 폭과 깊이는 다르게 보일 수 있어.</small></div>'
}
;
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),q=$('#q'),search=$('#search'),modes=['Index','Museum','Editorial'],pages=['Selected','Archive','Construction','Collections','About'],cats={A:'Architecture',F:'Furniture',E:'Exhibitions',B:'Books',O:'Objects'};
const data=[
['sendai','A.01','Sendai Mediatheque','Toyo Ito · Sendai','센다이 미디어테크 이토 도요','층마다 다른 활동이 일어난다. 해가 지면 유리 너머로 겹쳐 보이는 바닥선이 도시를 향한 단면도가 된다.'],
['egg','F.01','Egg Chair','Arne Jacobsen · 1958','에그 체어 야콥센 의자','의자의 등받이는 어디까지 올라오면 벽처럼 느껴질까. 귀 옆까지 올라온 곡면이 로비 한가운데에 혼자만의 자리를 만든다.'],
['suh','E.01','New York City Apartment / Corridor / Bristol','Do Ho Suh · Bristol','서도호 뉴욕 아파트 브리스틀 복도 계단 전시','가장 무거워 보이는 계단을 얇은 천으로 옮기면 그 집을 기억하게 하는 건 무엇일까.'],
['pride','B.01','Pride and Prejudice','Jane Austen · 1813','오만과 편견 제인 오스틴','가장 가까운 ‘우리’가 한 사람의 발목을 잡는 순간은 언제일까. 가족이 한자리에 모이는 장면마다 거리와 시선이 달라진다.'],
['lamp','O.01','Anglepoise 1227','George Carwardine','앵글포이즈 조명','관절을 몇 번 꺾어도 갓은 원하는 높이에 머문다. 손을 놓는 순간에 비로소 드러나는 균형.'],
['masp','A.02','MASP','Lina Bo Bardi · São Paulo','상파울루 미술관 리나 보 바르디','미술관에서 가장 많은 사람이 공유할 수 있는 장소가 입장권을 사기 전의 빈 바닥이라면.'],
['seven','B.02','The Seven Lamps of Architecture','John Ruskin · 1849','존 러스킨 건축의 일곱 등불','건물에 남은 시간의 흔적을 읽는다. 새것으로 고치는 일과 오래된 것을 계속 쓰는 일의 경계가 궁금하다.'],
['red','F.02','Red and Blue Chair','Gerrit Rietveld','리트벨트 적청 의자','각재는 만나는 지점에서 끝나지 않고 조금씩 더 뻗는다. 작은 돌출이 의자의 조립 순서를 읽게 한다.'],
['ron','E.02','Mask II','Ron Mueck · London','론 뮤익 조각 전시','얼굴 하나가 방의 크기를 다시 정한다. 작품 앞에서 관람자가 몇 걸음 물러나는지 보고 싶다.'],
['lloyd','A.03','Lloyd’s Building','Richard Rogers · London','로이드 런던 리처드 로저스','외벽으로 나온 설비와 계단을 따라가면 이 건물이 어떻게 움직이는지 짐작하게 된다.'],
['swan','F.03','Swan Chair','Arne Jacobsen · 1958','스완 체어 아르네 야콥센 의자','팔걸이와 등받이를 잇는 선이 낮아지면서 옆 사람 쪽으로 몸을 돌릴 자리가 생긴다. 에그 체어와 나란히 놓고 싶은 이유다.'],
['munich','A.04','Olympiastadion','Behnisch & Partners, Frei Otto · Munich','뮌헨 올림픽 경기장','지붕의 끝선을 따라가면 경기장의 경계보다 공원의 지형이 먼저 읽힌다.'],
['barca','F.04','Barcelona Chair','Mies van der Rohe & Lilly Reich','바르셀로나 의자 미스 반 데어 로에 릴리 라이히','두 개의 곡선이 교차하는 옆모습에 시선이 간다. 두꺼운 쿠션이 얇은 선 위에 놓인다.'],
['stones','B.03','The Nature of Gothic','John Ruskin · Kelmscott Press','존 러스킨 고딕의 본질','인쇄된 페이지 가장자리를 따라 장식이 쌓인다. 건물의 입면에서 창을 감싸는 무늬를 떠올린다.'],
['joint','O.02','Anglepoise 90','Spring detail','스프링 접합 조명 디테일','조명에서 빛을 내는 부분을 지우고 스프링만 본다. 힘이 걸리는 방향이 그대로 선이 된다.'],
['star','E.03','Fallen Star','Do Ho Suh · San Diego','서도호 집 설치 전시','늘 수평이라고 믿었던 집의 바닥을 기울이면, 현관을 지나기 전부터 몸이 반응할까.'],
['inside','A.05','Sendai Mediatheque, 3F','Toyo Ito · Sendai','센다이 미디어테크 내부 도서관','한 층을 나누는 경계가 서가인지 기둥인지, 걷는 사람의 경로를 따라 평면을 다시 그려본다.'],
['wass','F.05','Wassily Chair','Marcel Breuer','바실리 의자 마르셀 브로이어','사람이 앉고 나니 비어 있던 프레임 사이로 몸을 받쳐야 하는 자리가 드러난다.']
].map(([key,id,title,by,tag,note])=>({key,id,title,by,tag,note,cat:cats[id[0]]}));
let layout='Grid',view='Grid';

data.splice(4,0,{key:'sam',title:'SAMPEI',id:'O.03',cat:'Objects',by:'Enzo Calabrese & Davide Groppi · 2011',tag:'삼페이 조명',note:'바닥 한 점에서 출발한 가느다란 선이 멀리 떨어진 자리에 빛을 놓는다.'});
credits.sam='https://www.davidegroppi.com/en/product/sampei-p727';assets.sam='sam0.jpg';
const pair=k=>['sendai','inside'].includes(k);
const light=document.querySelector('#light');
function openGallery(slides,start){
 let index=start,origin=null,swiped=-Infinity;
 const view=light.querySelector('img'),label=light.querySelector('output');
 function move(step){
  index=(index+step+slides.length)%slides.length;
  const slide=slides[index];
  view.src=slide.src;view.alt=slide.title;
  view.classList.toggle('magnify',!!slide.crop);
  label.textContent=slide.title+'　 '+String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 }
 light.querySelectorAll('[data-slide]').forEach(b=>b.hidden=slides.length<2);
 light.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||performance.now()-swiped<350&&b.matches('.screen'))return;
  if(b.dataset.slide)move(+b.dataset.slide);else light.close();
 };
 light.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();move(e.key==='ArrowLeft'?-1:1)}
 };
 light.ontouchstart=e=>{origin=e.touches.length===1?e.touches[0]:null};
 light.ontouchcancel=()=>origin=null;
 light.ontouchend=e=>{
  if(!origin||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;origin=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>1.4*Math.abs(dy)){
   if(e.cancelable)e.preventDefault();swiped=performance.now();move(dx<0?1:-1)
  }
 };
 move(0);light.showModal();
}

const sheets={
 egg:['3316','spec-egg.png','https://www.momastudio.pl/pliki/FH_Productfactsheet_Egg_2023.pdf#page=3','Fritz Hansen · 2023',
 [['Arm height','580'],['Spindle','Ø28'],['Centre tube','Ø38 × 2 t']],
 [['Shell','유리섬유로 보강한 경질 폴리우레탄 셸 위에 쿠션 폼을 직접 성형한다. 패브릭형은 19.8kg, 가죽형은 21.2kg이다.'],
 ['Tilt & swivel','몸무게에 맞춰 기울임 저항을 조절한다. 좌판 아래의 강관과 회전축이 하중을 알루미늄 다리 네 갈래로 전달한다.']]],
 swan:['3320','spec-swan.png',sizes.swan[5],'Fritz Hansen · 2018',
 [['Arm height','580'],['Spindle','Ø28'],['Mounting plate','5 t'],['Centre tube','Ø38 × 2 t']],
 [['Shell','유리섬유 보강 폴리우레탄 셸에 냉간 경화 폼을 덧댄다. 등받이와 팔걸이가 연결되는 곡면을 따라 외피가 이어진다.'],
 ['Seat carrier','두께 5mm의 강판과 지름 28mm의 축을 용접하고 아연으로 표면을 처리한다. 회전축 아래에는 알루미늄 다리 네 개가 뻗는다.']]],
 red:['635 01','spec-red.png',sizes.red[5],'Cassina · 635 01',[],
 [['Frame & pins','검은 너도밤나무 원목 부재를 짜맞추고 나무 핀으로 고정한다. 가로재가 기둥을 지나 돌출하는 끝면은 노란색으로 마감한다.'],
 ['Seat & back','자작나무 합판에 너도밤나무 무늬목을 입힌다. 파란 좌판과 빨간 등판은 서로 다른 각도로 기울어져 있다.']]],
 barca:['250L','mies_barcelona_dm.jpg','https://www.knoll.com/barcelona-chair','Knoll · 250L',[],
 [['Frame','사진의 X자 교차부에서 금속 띠의 모서리를 따라가 본다. 스테인리스 사양은 304 강재를 성형하고 용접한 뒤 손으로 연마한다.','KNO_BAR_6043.jpg'],
 ['Cushion & straps','가죽 스트랩 위에 쿠션을 얹는다. 쿠션을 구성하는 40개의 사각 조각은 가장자리에 파이핑을 두르고 단추로 당겨 고정한다.','KNO_BAR_3930.jpg']]],
 wass:['50L','breuer_wassily_dm.jpg','https://www.knoll.com/design-plan/product/wassily-chair','Knoll · 50L',
 [['Arm height','584'],['Tube diameter','Ø25.4']],
 [['Bent tube','지름 1인치의 이음매 없는 강관을 구부려 프레임을 만든다. 정면도와 측면도를 번갈아 보면 팔걸이에서 바닥으로 이어지는 선을 읽을 수 있다.'],
 ['Slings & glides','등과 팔이 닿는 자리에 넓은 띠를 건다. 바닥에 닿는 강관에는 미리 뚫은 구멍에 플라스틱 글라이드 네 개를 끼운다.']]]
};
const moreWork={
 sendai:['Toyo Ito','Tama Art University Library','https://www.toyo-ito.co.jp/WWW/Project_Descript/2005-/2005-p_11/2005-p_11_en.html'],
 masp:['Lina Bo Bardi','Casa de Vidro','https://institutobardi.org.br/a-casa-de-vidro/a-casa-dos-bardi/'],
 lloyd:['Richard Rogers','Centre Pompidou','https://rshp.com/projects/culture-and-leisure/centre-pompidou/'],
 munich:['Frei Otto','Multihalle Mannheim','https://www.pritzkerprize.com/sites/default/files/file_fields/field_files_inline/2015-PP-Photo-Booklet.pdf#page=8'],
 red:['Gerrit Rietveld','Zig Zag','https://www.cassina.com/ww/en/products/zig-zag.html'],
 barca:['Mies van der Rohe','Barcelona Stool','https://www.knoll.com/design-plan/product/barcelona-stool'],
 wass:['Marcel Breuer','Cesca Chair','https://www.knoll.com/design-plan/product/cesca']
};
const maker=d=>d.by.split(' · ')[0];
function relatedWorks(d){
 const others=data.filter(a=>a.cat===d.cat&&a.key!==d.key&&a.key!=='inside');
 const same=others.filter(a=>maker(d)===maker(a));
 const external=moreWork[d.key];
 const near=({egg:'barca',swan:'barca',barca:'wass',wass:'barca',red:'wass',lloyd:'munich',munich:'lloyd',sendai:'masp',masp:'sendai'})[d.key];
 const more=others.filter(a=>!same.includes(a)).sort((a,b)=>Number(b.key===near)-Number(a.key===near));
 const links=arr=>arr.map(a=>`<a class="work" href="#Archive/${a.cat}/${a.key}"><img loading="lazy" src="${assets[(sheets[a.key]?'photos/':'')+a.key]}" alt=""><span>${a.title}<small>${maker(a)}</small></span></a>`).join('');
 return `<div class="connections">${same.length?'<a class="authorLink" href="#Archive/'+d.cat+'/by/'+encodeURIComponent(maker(d))+'">More by '+maker(d)+' ↗</a><div class="kin">'+links(same)+'</div>':''}
 ${external?'<a class="authorLink" target="_blank" rel="noopener" href="'+external[2]+'">More by '+external[0]+'<small>'+external[1]+' · External ↗</small></a>':''}
 <p>Also in ${d.cat}</p><div class="kin">${links(more.slice(0,3))}</div></div>`
}
function modelViews(k){
 const bar=k==='barca',file=bar?'T250L':'TSA986';
 return [['study','Render'],['axon','Axon'],['front','Front'],['side','Side'],['detail',bar?'Seat':'Armrest'],...(bar?[['cross','Frame']]:[])].map(([id,label])=>({src:file+id+(['study','detail','cross'].includes(id)?'.webp':'.svg'),label,title:file+' · '+label}));
}
function modelStudy(k){
 const slides=modelViews(k),id=k==='barca'?'T250L':'TSA986';
 return `<div class="modelStudy"><div class="levels" role="group" aria-label="Model views">${slides.map((a,i)=>'<button data-view3d="'+i+'" aria-pressed="'+(!i)+'">'+a.label+'</button>').join('')}</div>
 <button class="openStudy" aria-label="모델 이미지 확대"><img loading="lazy" src="${slides[0].src}" alt="${slides[0].title}"></button>
 <div class="planMeta"><a href="https://www.knoll.com/design-plan/resources/furniture-symbols/showcase-symbols" target="_blank" rel="noopener">Knoll · ${id}.dwg ↗</a><span aria-live="polite">01 / 0${slides.length}</span></div>
 <p class="desc">Knoll의 3D 모델로 만든 렌더와 투영 선화. 색과 재질은 형태를 읽기 위해 설정한 예시입니다. 모델 외곽과 제품 표기 치수에 차이가 있어 치수는 Dimensions를 기준으로 봐 주세요.</p></div>`
}
const craft={
 barca:{
  title:'Where the cushion rests',file:'T250L',
  stages:[
   ['Frame','스테인리스 사양은 304 강재를 성형하고 용접한 뒤 손으로 연마한다. 같은 의자라도 크롬 도금 사양과는 마감 과정이 다르다.'],
   ['Straps','Knoll의 제품 설명서에는 등과 좌면 쿠션을 가죽 띠 17개가 받친다고 적혀 있다. 띠의 끝은 금속 가로대를 따라 배열된다.'],
   ['Upholstery','쿠션의 사각 조각 40개를 재단한 뒤 손으로 가장자리를 두르고 단추를 당겨 고정한다.']],
  reading:'쿠션 아래를 보면 몸을 받치는 면이 여러 줄로 갈라진다. 앞쪽 가로대에서 띠의 방향이 꺾이는 지점에 주목해 보자. 쿠션에 가해진 힘이 띠를 거쳐 금속 프레임으로 전달되는 경로를 읽을 수 있다.',
  limit:'모델에는 띠 끝의 체결 부품과 용접 단면이 표현되지 않는다. 프레임과 띠가 만나는 위치까지만 확인할 수 있다.',
  extra:['Knoll · Chair & Stool, p. 2','https://www.knoll.com/cs/BlobServer?blobcol=urldata&blobheadername1=Content-Type&blobheadername2=Content-Disposition&blobheadername3=MDT-Type&blobheadervalue1=application%2Fpdf&blobheadervalue2=attachment%3B+filename%3D%22Barcelona_Chair_and_Stool_Product_Sheet_en-gb.pdf%22%3Bfilename%2A%3DUTF-8%27%27Barcelona_Chair_and_Stool_Product_Sheet_en-gb.pdf&blobheadervalue3=abinary%3B+charset%3DUTF-8&blobkey=id&blobnocache=true&blobtable=MungoBlobs&blobwhere=1355947626928#page=2']
 },
 wass:{
  title:'Where the sling turns',file:'TSA986',
  stages:[
   ['Bending','Knoll은 지름 1인치의 이음매 없는 강관을 사용한다. 직선 구간이 팔걸이 앞에서 곡선으로 바뀌며 아래로 이어진다.'],
   ['Slings','좌면, 등받이와 팔걸이를 각각 띠로 구성한다. 가죽과 캔버스 등 사양에 따라 띠의 재료가 달라진다.'],
   ['Floor contact','바닥에 닿는 강관에는 미리 구멍을 내고 플라스틱 글라이드 네 개를 끼운다.']],
  reading:'팔걸이 끝에서 가죽과 강관을 분리해 보면 띠가 곡선의 어느 부분까지 가리는지 드러난다. 좌면의 넓은 띠와 팔걸이의 좁은 띠가 각각 어느 강관에 걸리는지 비교해 보자.',
  limit:'띠를 숨기면 강관이 끊겨 보이는 곳이 있다. CAD에서 생략된 부분이라 이 틈만으로 실제 절단 위치나 체결 방식을 판단할 수 없다.',
  extra:['Knoll · Materials','https://www.knoll.com/shop/en_us/wassily-chair-guide.html']
 },
 egg:{
  title:'From shell to swivel',img:'photos-egg.webp',caption:'Studio view · Fritz Hansen',
  stages:[
   ['Shell','유리섬유로 보강한 단단한 폴리우레탄 셸에 몸이 닿는 부드러운 폼을 직접 성형한다.'],
   ['Seam','외피로 곡면을 감싼다. 프리츠 한센은 Egg 한 점의 손바느질에 1,100땀이 들어간다고 소개한다.'],
   ['Tilt & base','기울임 장치에는 판금과 강관, 스프링강을 사용한다. 베이스는 용접 강관과 지름 28mm의 축, 알루미늄 다리로 구성된다.']],
  reading:'좌면 밑에서 셸이 좁아지는 곳을 보자. 몸을 넓게 감싸던 곡면이 한 개의 회전축 위에 놓인다. 등받이를 기울여도 바닥에 놓인 다리는 움직이지 않는다는 점이 도면을 읽는 단서다.',
  limit:'사진에 보이는 외피 아래의 스프링 배치와 셸 고정 나사의 위치는 확인되지 않았다.',
  extra:['Fritz Hansen · Hand-sewing','https://www.fritzhansen.com/ko/3dd']
 },
 swan:{
  title:'A plate beneath the shell',img:'photos-swan.webp',caption:'Studio view · Fritz Hansen',
  stages:[
   ['Shell','유리섬유로 보강한 폴리우레탄 셸을 냉간 경화 폼으로 감싼 뒤 직물이나 가죽을 입힌다.'],
   ['Weld','지름 28mm의 강철 축과 두께 5mm의 조립판을 용접한다. 용접된 부품의 표면은 아연으로 처리한다.'],
   ['Swivel','베이스의 회전부에는 지름 38mm, 두께 2mm의 용접 강관을 쓰고 하부에는 알루미늄 다리를 둔다.']],
  reading:'곡면의 셸을 가느다란 축에 바로 얹으면 힘이 한 점에 모인다. 제작 자료에 등장하는 5mm 판은 이 힘을 더 넓은 면으로 나누는 역할을 한다고 해석할 수 있다.',
  limit:'판과 축의 용접은 제작사 자료에서 확인된다. 조립판이 셸에 고정되는 방식과 판의 외곽 형상은 공개 자료에서 확인되지 않았다.'
 },
 red:{
  title:'Three directions in timber',img:'rietveld-frame.jpg',caption:'Frame · 1stDibs',extra:['Frame photograph · 1stDibs',frameSource],
  stages:[
   ['Frame','너도밤나무 원목으로 가로재와 세로재를 구성한다. 가로재의 끝은 기둥을 지나 반대쪽까지 돌출된다.'],
   ['Wooden pins','Cassina는 프레임을 짜맞춤과 나무 핀으로 결합한다고 설명한다. 사진에서 보이는 검은 부재의 교차점 안에 연결부가 숨어 있다.'],
   ['Panels','자작나무 합판에 너도밤나무 무늬목을 입힌다. 좌판은 파란색, 등판은 빨간색, 검은 가로재의 끝은 노란색으로 마감한다.']],
  reading:'노란 단부 하나에서 시작해 검은 가로재를 끝까지 따라가 보자. 부재가 모서리에서 끝나지 않고 지나가므로, 교차하는 세 방향을 완성된 외형에서도 구분할 수 있다.',
  limit:'나무 핀의 개수·직경·매입 깊이와 좌판의 고정 방식은 확인되지 않았다. 노란 면은 가로재 끝의 도장이다.'
 }
};
function makingImages(k){
 const file=craft[k].file;
 return [['study','Finished'],['frame','Frame'],['support',k==='barca'?'Straps & frame':'Slings'],['jointcovered','Joint · covered'],['joint','Joint · exposed'],['explode','Exploded view']].map(([id,title])=>({src:file+id+'.webp',title}));
}
function studyWindow(k,i){
 const v=makingImages(k),[a,b]=[[4,3],[1,0],[2,0],[5,5]][i];
 return (i===3?`<button class="exploded" data-fullpart="5" aria-label="분해도 확대"><img src="${v[5].src}" alt="Exploded view"></button>`:
 `<div class="wipe" style="--cut:52%"><img src="${v[b].src}" alt="${v[b].title}"><img src="${v[a].src}" alt="${v[a].title}"><i aria-hidden="true"></i><input type="range" value="52" min="0" max="100" aria-label="왼쪽 구조 이미지 비율"></div>`)+
 `<div class="partLabels"><button data-fullpart="${a}">${v[a].title} ＋</button>${i===3?'':`<button data-fullpart="${b}">${v[b].title} ＋</button>`}</div><p class="desc">${i===3?'원본 CAD의 레이어를 위아래로 벌린 분석용 분해도. 간격과 분리 방향은 임의이며 실제 조립 순서는 알 수 없습니다.':'가운데 선을 좌우로 밀어 비교해 봐. 아래 이름을 누르면 각 이미지를 확대할 수 있어.'}</p>`
}
function processPage(k){
 const c=craft[k],url=sheets[k][2].replace(/#page=3/,'#page=2');
 const link=(name,href)=>`<a rel="noopener" target="_blank" href="${href}">${name} ↗</a>`;
 return `<div class="making"><h4>${c.title}</h4>
 ${c.file?`<div class="levels" role="group" aria-label="Structure views">${['Joint','Frame',k==='barca'?'Straps':'Slings','Exploded'].map((t,i)=>`<button data-part="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div class="partWindow">${studyWindow(k,0)}</div>`:`<button class="outerPart" aria-label="외관 원본 사진 확대"><img loading="lazy" src="${c.img}" alt="${c.caption}"></button><small>${c.caption}</small>`}
 <div class="evidence"><h5>Making</h5><small>제작사 자료 · 부위별 공정</small></div>
 ${c.stages.map(([name,copy])=>`<div class="method"><strong>${name}</strong><p class="desc">${copy}</p></div>`).join('')}
 <div class="evidence"><h5>Joint study</h5><small>구조 해석</small></div>
 <p class="desc">${c.reading}</p><p class="desc"><b>확인 범위　</b>${c.limit}</p>
 <div class="citations">${link('Construction',url)}${c.extra?link(...c.extra):''}${c.file?link('Knoll · 3D CAD','https://www.knoll.com/design-plan/resources/furniture-symbols/showcase-symbols'):''}</div></div>`
}
function furnishing(d,chapters,reference){
 const k=d.key,[model,plan,url,source,extra,details]=sheets[k],[w,depth,h,seat]=sizes[k];
 const table=rows=>'<dl class="dimensions">'+rows.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>';
 const plate=(src,caption)=>`<button class="print" aria-label="${caption} 확대"><img src="${src}" alt="${caption}"></button>`;
 const studio=assets['photos/'+k];
 chapters.push(['Photos',`<figure class="hero">${plate(studio,d.title)}<figcaption><span>${d.title}</span><span>${model}</span></figcaption><p class="desc"><small>감상 초안</small>${d.note}</p></figure>`]);
 const note=k==='egg'?'등받이를 기울일 때의 깊이 범위를 포함한다.':k==='swan'?'기본형 기준. 제조사 표기 허용 편차 ±5%.':k==='red'?'Cassina 635 01 기준.':'Knoll의 인치 표기를 mm로 환산해 전체 치수와 좌면·팔걸이 높이를 반올림했다.';
 const original=k==='barca'?'29.5 × 30 × 30.25 in · Seat 17 in':k==='wass'?'31 × 27 × 28.75 in · Seat 16.5 in · Arm 23 in':'';
 chapters.push(['Dimensions',`<div class="sheetView">${plate(plan,source+' · '+d.title)}<div class="planMeta"><a target="_blank" rel="noopener" href="${url}">${source} ↗</a><span>mm</span></div>
 ${table([['Width',w],['Depth',k==='egg'?'790–950':depth],['Height',h],['Seat height',seat],...extra])}
 <p class="desc">${original?original+'<br>':''}${note}</p>
 ${k==='swan'?'<details><summary>3320 + 8 cm　／　High base</summary>'+plate('spec-swanplus.png','3320 + 8 cm')+table([['Width × Depth','740 × 680'],['Height','850'],['Seat height','480'],['Arm height','660']])+'</details>':''}</div>`]);
 chapters.push(['Process',processPage(k)]);
 if(k==='wass'||k==='barca')chapters.push(['Model',modelStudy(k)]);
 chapters.push(['Details',details.map(([label,copy,photo],i)=>`<div class="part">${photo?plate(photo,label):k==='red'?plate(i?'spec-redside.png':'rietveld-frame.jpg',i?'Cassina · Seat & back':'Frame · 1stDibs'):i===0?plate(assets[k],d.title):k==='wass'?plate('TSA986support.webp','Knoll CAD · Slings'):''}<h4>0${i+1}　${label}</h4><p class="desc">${copy}</p></div>`).join('')]);
 chapters.push(['References',reference(url,'Dimensions & construction',source)+(k==='red'?reference(frameSource,'Frame photograph','1stDibs'):'')+reference(frames[k][5],'Studio photograph',frames[k][4])+reference(credits[k],'Archive photograph','Wikimedia Commons')]);
}
function story(d){
 const isArch=d.cat==='Architecture',group=pair(d.key)?data.filter(a=>pair(a.key)):[d],first=group[0];
 const panel=modal.querySelector('.detail'),chapters=[];
 modal.classList.add('reader');panel.className='detail story';
 const sendai=first.key==='sendai';
 const original='https://www.smt.jp/projects/toplus/2012/03/45cfbf6b525bb3ffe80082b6db21c07d.pdf#page=39';
 const floors=['B1','1F','2F','3F','4F','5F','6F','7F'].map((title,i)=>({title:title+' · '+['Parking','Open Square','Children’s Library','City Library','City Library','Gallery','Gallery','Studio'][i],src:'floor'+(i||'b')+'.png'}));
 let selected=3;
 function photo(a,n){
  const caption=sendai?(n?'03F　City Library':'Exterior　／　Dusk'):a.title;
  return `<figure><button class="print" aria-label="${a.title} 확대"><img class="${['sendai','lloyd'].includes(a.key)?'portrait':''}" src="${assets[a.key]}" alt="${a.title}"></button><figcaption><span>${caption}</span><span>0${n+1} / 0${group.length}</span></figcaption><p class="desc"><small>감상 초안</small>${a.note}</p></figure>`
 }
 chapters.push(['Photographs',group.map(photo).join('')]);
 if(sendai)chapters.push(['Drawings',`<div class="plans"><div class="levels" role="group" aria-label="Floor plans">${floors.map((f,i)=>'<button data-level="'+i+'" aria-pressed="'+(i===selected)+'">'+f.title.split(' ')[0]+'</button>').join('')}</div><button class="planZoom" aria-label="평면 안내도 확대"><img loading="lazy" src="floor3.png" alt="3F · City Library"></button><div class="planMeta"><span aria-live="polite">3F · City Library</span><a href="${original}" target="_blank" rel="noopener">Original PDF ↗</a></div><p class="desc">센다이 미디어테크 층별 안내도 · 2011. 3. 11. 기준<br>공식 자료 38쪽에서 층별로 발췌. 현재 배치와 다를 수 있습니다.</p></div>`]);
 const sources=group.filter(a=>credits[a.key]);
 const reference=(url,name,origin)=>`<a class="ref" href="${url}" target="_blank" rel="noopener">${name}<span>${origin} ↗</span></a>`;
 if(sources.length)chapters.push(['References',(sendai?reference('https://www.smt.jp/sp/info/about/character/','Building structure','Sendai Mediatheque')+reference(original,'Floor guide, 2011','Sendai Mediatheque · PDF'):'')+sources.map(a=>reference(credits[a.key],a.title,'Wikimedia Commons')).join('')]);
 const book=books[d.key];
 if(book){bookStory(d,book,chapters,reference);panel.classList.add("bookView","project")}
 const ex=exhibitions[d.key];
 if(ex){exhibitionStory(d,chapters,reference);panel.classList.add('exView','project')}
 const seat=sheets[d.key],object=d.cat==='Objects';
 if(object){objectChapters(d,chapters,reference);panel.classList.add('objectView')}
 if(seat){chapters.length=0;furnishing(d,chapters,reference);panel.classList.add('product')}
 if(isArch||seat||object){
 const links=constructionIndex().filter(a=>a.key===first.key);
 const browse=links.length?'<div class="methodRefs"><h4>Construction</h4>'+links.map(a=>'<a href="#Construction/'+a.group+'/'+a.id+'">'+a.title+' ↗</a>').join('')+'</div>':'';
 chapters.push(['Related',browse+(object?objectConnections(first):"")+relatedWorks(first)])
}
 const all='<button data-more="'+d.cat+'">All '+d.cat.toLowerCase()+' ↗</button>';
 if(isArch||seat||object)panel.classList.add('project');
 const facts=book?bookHead(d,book):ex?exhibitionHead(d):object?objectHeader(d):seat?`<dl class="facts"><dt>Designer</dt><dd>${maker(d)}</dd><dt>Maker</dt><dd>${sizes[d.key][4].split(' · ')[0]}</dd><dt>Model</dt><dd>${seat[0]}</dd></dl><div class="quick">W ${sizes[d.key][0]}　D ${d.key==='egg'?'790–950':sizes[d.key][1]}　H ${sizes[d.key][2]} mm</div>`:sendai?'<dl class="facts"><dt>Architect</dt><dd>Toyo Ito</dd><dt>Location</dt><dd>Sendai, Japan</dd><dt>Opened</dt><dd>2001</dd></dl>':'<small>'+first.by+'</small>';
 panel.innerHTML=`<section class="info"><small>${first.id}　/　${d.cat}</small><h2>${first.title}</h2>${facts}<div class="sections">${chapters.map(([name],i)=>'<button data-jump="'+i+'">'+name+'</button>').join('')}<button class="mobileClose" aria-label="Close" data-close>×</button></div><div class="related">${all}</div></section><div class="stream">${chapters.map(([name,body],i)=>'<section class="chapter">'+(i?'<h3>'+name+'</h3>':'')+body+(i===chapters.length-1?'<div class="end">'+all+'<button data-jump="0">Top ↑</button></div>':'')+'</section>').join('')}</div>`;
 const buttons=[...panel.querySelectorAll('.sections [data-jump]')],parts=[...panel.querySelectorAll('.chapter')],bar=panel.querySelector('.sections'),topbar=modal.querySelector('.top');
 const offset=()=>matchMedia('(max-width:850px)').matches?bar.offsetHeight+16:topbar.offsetHeight+parseFloat(getComputedStyle(panel).marginTop);
 let last=-1;
 function sync(){
 if(!modal.open||!panel.isConnected)return;
 let i=0,limit=offset()+3;
 parts.forEach((p,j)=>{if(p.getBoundingClientRect().top<=limit)i=j});
 if(last===i)return;last=i;
 buttons.forEach((b,k)=>k===i?b.setAttribute('aria-current','location'):b.removeAttribute('aria-current'));
 if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=Math.max(0,buttons[i].offsetLeft-bar.clientWidth/2+buttons[i].offsetWidth/2);
 }
 function jump(i){modal.scrollTo({top:i?modal.scrollTop+parts[i].getBoundingClientRect().top-offset():0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 panel.oninput=e=>{if(e.target.matches('.wipe input'))e.target.parentNode.style.setProperty('--cut',e.target.value+'%')};
 panel.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;

 if(ex)exhibitControl(d,panel,b);
 if(b.dataset.sam!==undefined){
  const n=Number(b.dataset.sam),row=b.classList.contains('samLine');
  panel.querySelector('.samData').innerHTML=samData(n);
  panel.querySelectorAll('.levels [data-sam]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.sam)===n)));
  if(row)panel.querySelector('.samLine[data-sam="'+n+'"]').focus({preventScroll:true});
  return
 }
 if(b.dataset.samopen!==undefined){openGallery(samDrawings,+b.dataset.samopen);return}
 if(b.dataset.part!==undefined){
  panel.querySelector('.partWindow').innerHTML=studyWindow(d.key,Number(b.dataset.part));
  panel.querySelectorAll('[data-part]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));return
 }
 if(b.dataset.fullpart!==undefined){openGallery(makingImages(d.key),Number(b.dataset.fullpart));return}
 if(b.matches('.outerPart')){openGallery([{src:craft[d.key].img,title:craft[d.key].caption}],0);return}
 if(b.dataset.view3d!==undefined){
  const slides=modelViews(d.key),i=Number(b.dataset.view3d),frame=panel.querySelector('.openStudy img');
  frame.src=slides[i].src;frame.alt=slides[i].title;
  panel.querySelector('.modelStudy .planMeta span').textContent='0'+(i+1)+' / 0'+slides.length;
  panel.querySelectorAll('[data-view3d]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 }
 if(b.classList.contains('openStudy'))openGallery(modelViews(d.key),Number(panel.querySelector('[data-view3d][aria-pressed=true]').dataset.view3d));
 if(b.dataset.level!==undefined){
  selected=Number(b.dataset.level);
  const image=panel.querySelector('.planZoom img');
  image.src=floors[selected].src;image.alt=floors[selected].title;
  panel.querySelector('.planMeta span').textContent=image.alt;
  panel.querySelectorAll('[data-level]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }
 if(b.classList.contains('planZoom'))openGallery(floors,selected);
 if(b.dataset.jump!==undefined)jump(+b.dataset.jump);
 if(b.classList.contains('print')){
  const prints=[...panel.querySelectorAll('.print')].filter(p=>p.getClientRects().length);
  const slides=prints.map(el=>{const image=el.querySelector('img'),crop=el.classList.contains('crop');return {src:image.src,title:image.alt+(crop?' · Detail':''),crop}});
  openGallery(slides,Math.max(0,prints.indexOf(b)))
 }
 };
 modal.onscroll=sync;panel.querySelectorAll('img').forEach(im=>im.onload=sync);
 const observer=new ResizeObserver(sync);observer.observe(panel);
 modal.cleanup=()=>{observer.disconnect();modal.onscroll=null;modal.cleanup=null};
 requestAnimationFrame(()=>{if(!panel.isConnected)return;
 const section=location.hash.split('/')[3];
 const target=panel.querySelector(section==='space'?'.exRead':section==='ideas'?'.exIdea':section==='model'?'.modelStudy':section==='process'?'.making':section==='drawings'?'.samSheet':'.absent');
 if(target){
 const align=()=>{if(panel.isConnected)modal.scrollTop+=target.closest('.chapter').getBoundingClientRect().top-offset()};
 align()
 }
 if(d.key==='inside'&&panel.isConnected)modal.scrollTop+=parts[0].querySelectorAll('figure')[1].getBoundingClientRect().top-offset();sync()})
}
const sets=[

['A line that holds','어디까지 가늘어질 수 있을까','지붕을 당기는 케이블, 몸을 받치는 강관, 빛을 매단 가느다란 막대. 세 작업에서 힘을 받는 선을 따라간다.','munich wass sam'],
['Architecture in Miniature','작아진 건축','건축의 벽과 바닥을 가구의 등받이와 좌판으로 옮겨 본다.','egg suh red star swan ron'],
['The Art of Joining','접합의 방식','맞닿은 두 부재 사이에서 힘이 어디로 이동하는지 따라간다.','joint lloyd red barca wass lamp stones'],
['Urban Living Rooms','도시의 거실','어떤 공간은 약속도 입장권도 없이 잠시 머물 수 있는 자리를 내어준다.','masp sendai munich inside swan'],
['Room to Withdraw','함께 있으면서 혼자일 수 있을까','같은 방 안에서 시선을 거둘 수 있는 자리를 찾는다. 소설 속 가족에서 출발해 복도와 의자, 도서관의 한 자리까지 간다.','pride suh egg inside']
].map(([title,ko,text,ids])=>({title,ko,text,items:ids.split(' ').map(k=>data.find(d=>d.key===k))}));
let filter='All',shown=[],current=null,restore=null;
function route(){let [page,part]=location.hash.slice(1).split('/');return [pages.includes(page)?page:'Selected',page==='Collections'&&/^\d+$/.test(part)?sets[Number(part)]:null]}
const img=d=>'<img src="'+assets[d.key]+'" alt="'+d.title+'">';
function render(){
let [page,set]=route(),term=q.value.trim().toLowerCase(),isSearch=!search.hidden;
if(!isSearch&&(!location.hash||location.hash==='#Cover')){document.body.className='cover';return}if(isSearch)set=null;document.body.className='index'+(filter==='Furniture'?' furniture':'');
$('#nav').innerHTML=pages.map(x=>'<a class="'+(!isSearch&&x===page?'active':'')+'" href="#'+x+'">'+x+'</a>').join('');
main.classList.toggle('spaced',filter!=='Objects');
selectionObserver?.disconnect();
if(!isSearch&&page==='Selected'){renderSelection();return}
if(!isSearch&&page==='Collections'){shown=set?set.items:[];main.innerHTML=collectionPage(set);return}
if(!isSearch&&page==='Construction'){constructionPage();return}
let listing=isSearch||page==='Archive'||set;
const codes=listing?requestRecords(filter):[];
const cloud=codes.flatMap(code=>records.get(code)||[]).sort((a,b)=>b.date-a.date);

let list=isSearch?data.filter(d=>Object.values(d).join(' ').toLowerCase().includes(term)):set?set.items:data;
if(isSearch&&term){
 const found=constructionIndex().filter(a=>[a.group,a.title,a.ko,a.fact,a.reading,a.rec.title].join(' ').toLowerCase().includes(term));
 list=data.filter(a=>list.includes(a)||found.some(f=>f.key===a.key))
}
list=[...(recordsOnly?[]:list),...cloud.filter(d=>!term||[d.title,d.by,d.note,d.cat].join(' ').toLowerCase().includes(term))];
if(!set)list=list.filter(d=>d.key!=='inside');
shown=list.filter(d=>filter==='All'||filter===d.cat);
let byName='';
if(!recordsOnly&&!isSearch&&page==='Archive'&&['Furniture','Architecture','Exhibitions','Books'].includes(filter)){
 const groupName=location.hash.split('/by/')[1];
 byName=shown.filter(d=>!d.cloud).map(maker).find(n=>encodeURIComponent(n)===groupName)||'';
 if(byName)shown=shown.filter(a=>maker(a)===byName);
}
let title=isSearch?'Search':set?set.title:page;
main.innerHTML='<div class="bar"><h1>'+title+(listing?'<sup>'+shown.length+'</sup>':'')+'</h1>'+(listing&&!set?'<div class="filters">'+['All',...Object.values(cats)].map(c=>'<button class="'+(filter===c?'active':'')+'" data-cat="'+c+'">'+c+'</button>').join('')+'</div>':set?'<a href="#Collections">All collections</a>':'')+'</div>';
if(listing){
main.innerHTML+=cloudBar(codes);
if(set)main.innerHTML+='<p class="desc" style="margin:0 0 32px">'+set.ko+' · '+set.text+'</p>';
if(!recordsOnly&&!isSearch&&page==='Archive'&&['Furniture','Architecture','Exhibitions','Books'].includes(filter)){
 const names=[...new Set(data.filter(a=>a.cat===filter&&a.key!=='inside').map(maker))];
 main.innerHTML+='<div class="makers"><a class="'+(!byName?'selected':'')+'" href="#Archive/'+filter+'">All '+(filter==='Furniture'?'designers':filter==='Books'?'authors':filter==='Exhibitions'?'artists':'architects')+'</a>'+names.map(n=>'<a class="'+(byName===n?'selected':'')+'" href="#Archive/'+filter+'/by/'+encodeURIComponent(n)+'">'+n+'</a>').join('')+'</div>'
}
const archive=!set, boxes=filter==='Objects', rows=archive&&view==='List';
if(archive||boxes){
 const choices=boxes&&archive?['Grid','Varied','List']:['Grid','List'];
 const mode=rows?'List':boxes?layout:'Grid';
 main.querySelector('.bar').insertAdjacentHTML('beforeend','<div class="switcher" role="group" aria-label="View">'+choices.map(t=>'<button data-layout="'+t+'" aria-pressed="'+(mode===t)+'">'+t+'</button>').join('')+'</div>');
}
const items=shown.map((d,i)=>{
 if(d.cloud)return recordCard(d,i,rows);
 if(filter==='Books'&&!rows)return bookEntry(d,i);
 if(filter==='Exhibitions'&&!rows){
 const x=exhibitions[d.key];
 return `<button class="entry exEntry" data-id="${i}"><div class="exThumb">${img(d)}</div><span class="id">${d.id}　/　${x.type}</span><h3>${d.title}</h3><small>${maker(d)} · ${x.city} · ${x.year}</small></button>`
}
const height=filter==='Furniture'&&sizes[d.key]?'H '+sizes[d.key][2]+' mm':'';
 const image=!rows&&sizes[d.key]?chair(d):img(d);
 return '<button class="entry" data-id="'+i+'"><div class="pic">'+image+'</div><span class="id">'+d.id+'</span><h3>'+d.title+'</h3><small>'+d.by+'</small>'+(rows?'<span class="kind">'+(height||d.cat)+'</span><span class="openMark" aria-hidden="true">↗</span>':height?'<span class="measure">'+height+'</span>':'')+'</button>';
}).join('');
main.innerHTML+=shown.length?'<div class="'+(rows?'catalogue':filter==='Books'?'exIndex bookIndex':filter==='Exhibitions'?'exIndex':'grid '+(boxes?'boxes '+layout:''))+'">'+items+'</div>':codes.some(c=>loadingRecords.has(c)||failedRecords.has(c))?'':'<div class="empty">해당하는 기록이 없어. <button data-reset>전체 기록 보기</button></div>';
}
else main.innerHTML=aboutPage();
}
function detail(i){modal.cleanup?.();modal.classList.remove('reader');
current=(i+shown.length)%shown.length;let d=shown[current];
if(['Architecture','Furniture','Objects','Exhibitions','Books'].includes(filter)&&search.hidden&&route()[0]==='Archive'&&!location.hash.includes('/by/')){
 const base='#Archive/'+filter+'/'+d.key;
 if(!['/model','/process','/drawings','/space','/ideas'].some(suffix=>location.hash===base+suffix))history.replaceState(null,'',base)
}
if(d.cloud){recordDetail(d)}else{
modal.innerHTML='<div class="top"><span>'+d.id+' &nbsp; / &nbsp; '+d.cat+'</span><span><button data-step="-1">Prev</button> '+(current+1)+' / '+shown.length+' <button data-step="1">Next</button></span><button data-close>Close ×</button></div><div class="detail"><button class="single" aria-label="사진 확대">'+img(d)+'</button><section><h2>'+d.title+'</h2><small>'+d.by+'</small>'+measurements(d)+'<p class="desc"><small>감상 초안</small>'+d.note+'</p><a class="source" target="_blank" rel="noopener" href="'+credits[d.key]+'">Image credits · Wikimedia Commons</a>'+(frames[d.key]?'<br><a class="source" href="'+frames[d.key][5]+'" target="_blank" rel="noopener">Index photo · '+frames[d.key][4]+'</a>':'')+'<div class="related">'+'<button data-more="'+d.cat+'">'+d.cat+' 전체 보기</button>'+sets.map((s,j)=>s.items.includes(d)?'<button data-set="'+j+'">'+s.title+'</button>':'').join('')+'</div></section></div>';

if(['Architecture','Furniture','Objects','Exhibitions','Books'].includes(d.cat))story(d);
else modal.querySelector('.single').onclick=()=>{const group=[d];if(frames[d.key])group.push({...d,key:'photos/'+d.key,title:d.title+' · Studio'});openGallery(group.map(a=>({src:assets[a.key],title:a.title})),0)};
if(d.study)modal.querySelector('.source').replaceWith('Object study · 시안용 스케치');
}
if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('.top [data-close]')?.focus({preventScroll:true});restore=main.querySelectorAll('.entry[data-id]')[current]||restore
}
function clearProjectLink(){
 if(/^#Archive\/(Architecture|Furniture|Objects|Exhibitions|Books)\/(?!by\/)/.test(location.hash))history.replaceState(null,'','#Archive/'+filter);
}
function closeDetail(){clearProjectLink();if(light.open)light.close();modal.cleanup?.();modal.close();current=null;if(recordsDirty){recordsDirty=false;render()}restore?.focus({preventScroll:true})}
modal.setAttribute('aria-label','Project viewer');modal.oncancel=e=>{e.preventDefault();closeDetail()};
function reset(){if(modal.open){if(light.open)light.close();modal.cleanup?.();modal.close();current=null;}q.value='';search.hidden=true;const [page,part]=location.hash.slice(1).split('/');
filter=page==='Archive'&&Object.values(cats).includes(part)?part:'All';
if(page!=='Archive'||(location.hash.split('/')[2]&&!location.hash.split('/')[2].startsWith('entry-')))recordsOnly=false;
render();window.scrollTo(0,0);revealFilter();
const slug=location.hash.split('/')[2];
if(page==='Archive'&&['Architecture','Furniture','Objects','Exhibitions','Books'].includes(filter)&&slug&&slug!=='by'){
 const position=shown.findIndex(a=>a.key===slug);
 if(position>=0)detail(position)
}}
function revealFilter(){let bar=$('.filters'),btn=$('.filters .active');if(bar&&btn&&btn.offsetWidth)bar.scrollLeft=btn.offsetLeft-bar.clientWidth/2+btn.offsetWidth/2}
window.onhashchange=reset;
$('#find').onclick=()=>{if(!search.hidden)return reset();search.hidden=false;filter='All';render();q.focus()};
q.oninput=()=>{render()};$('#cancel').onclick=reset;
document.addEventListener('click',e=>{
const a=e.target.closest('a,button');if(!a)return;let d=a.dataset;
if('origin' in d){recordsOnly=!recordsOnly;if(location.hash.includes('/by/'))location.hash='Archive/'+filter;render();return}
if('media' in d){showCloudPhotos=!showCloudPhotos;render();return}
if('retry' in d){failedRecords.clear();render();return}
if(d.layout){view=d.layout==='List'?'List':'Grid';if(view==='Grid')layout=d.layout;
render();revealFilter();main.querySelector('[data-layout][aria-pressed=true]')?.focus({preventScroll:true});return}if(a.hash&&a.hash===location.hash&&!a.target)reset();
if('cat'in d){
filter=d.cat;
if(search.hidden && route()[0]==='Archive'){
 location.hash='Archive'+(filter==='All'?'':'/'+filter)
}
render();revealFilter()
}
if('id'in d){restore=a;detail(+d.id)}
if('step'in d)detail(current+(+d.step));
if('close'in d)closeDetail();
if('more'in d){closeDetail();location.hash='Archive/'+d.more;reset()}
if('set'in d){closeDetail();location.hash='Collections/'+d.set;reset()}
if('reset'in d){recordsOnly=false;location.hash='Archive';reset()}
});
document.onkeydown=e=>{if(light.open||e.target.matches('.wipe input'))return;if(modal.open){if(['ArrowRight','ArrowLeft'].includes(e.key)){const arrow=modal.querySelector('.strip [data-photo="'+(e.key==='ArrowRight'?1:-1)+'"]');if(arrow)return arrow.click()}if(e.key==='ArrowRight')detail(current+1);if(e.key==='ArrowLeft')detail(current-1)}else if(e.key==='Escape')reset()};
if(location.hash)reset();else render();
let touch=null;
modal.addEventListener('touchstart',e=>{
 touch=!modal.classList.contains("reader")&&e.touches.length===1&&e.target.matches('.detail img')?e.touches[0]:null
},{passive:true});
modal.addEventListener('touchend',e=>{
 if(!touch||e.touches.length)return;
 const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY;
 touch=null;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.7){let arrow=modal.querySelector('[data-photo="'+(x<0?1:-1)+'"]');if(arrow){arrow.click();return}detail(current+(x<0?1:-1))}
},{passive:true});;
(()=>{
const canvas=document.querySelector('#art'),ctx=canvas.getContext('2d');
const shapes=[
'M-4 4V0 A4 4 0 0 1 4 0V4 M-2 4V0 A2 2 0 0 1 2 0V4',
'M-4 4V1H-1V-2H2V-5 M-1 4V2H2V0H4',
'M-4 -4H4V4H-4Z M0 -4V4 M-4 0H4',
'M-4 -4H4 M-2 -2V3 M2 -2V3 M-4 4H4',
'M-4 3V-1L0 -4L4 -1V3Z M0 3V0',
'M-4 -3H4 M-4 0H4 M-4 3H4'
].map(x=>new Path2D(x));
const photo=new Image(),sample=document.createElement('canvas'),read=sample.getContext('2d',{willReadFrequently:true});
let z=1,x=0,y=0,W,H,u,ox,oy,pts=[],pointer,raf=0,origin,dragged,span;
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),hands=new Map(),cover=$('#cover');
function paint(){
 raf=0;if(!canvas.clientWidth)return;
 ctx.clearRect(0,0,W,H);ctx.lineCap='square';ctx.lineWidth=1.65;
 for(const [i,j,a,s,col] of pts){
  let px=ox+x+i*u*z,py=oy+y+j*u*z,k=a*u*z;
  if(px<-u*z||px>W+u*z||py<-u*z||py>H+u*z)continue;
  if(pointer&&!reduced.matches){let dx=px-pointer.x,dy=py-pointer.y,v=Math.max(0,1-Math.hypot(dx,dy)/86);k*=1+.38*v;px+=dx*v*.16;py+=dy*v*.16}
  ctx.save();ctx.translate(px,py);ctx.scale(k,k);ctx.strokeStyle=col;ctx.stroke(shapes[s]);ctx.restore()
 }
}
function update(){
 const dx=40.5*u*(z-1),dy=60.5*u*(z-1);
 x=Math.max(-dx,Math.min(dx,x));y=Math.max(-dy,Math.min(dy,y));
 $('#resetZoom').textContent=Math.round(z*100)+'%';canvas.style.cursor=z===1?'pointer':'grab';
 if(!raf)raf=requestAnimationFrame(paint)
}
function resize(){
 if(!canvas.clientWidth)return;
 W=canvas.clientWidth;H=canvas.clientHeight;ox=W/2;oy=H*(W<761?.455:.48);
 const d=Math.min(2.5,devicePixelRatio||1);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 u=Math.min(W*(W<761?.86:.65)/81,H*(W<761?.65:.79)/121);update()
}
photo.onload=()=>{
 sample.width=81;sample.height=121;read.imageSmoothingQuality='high';read.drawImage(photo,0,0,81,121);
 const p=read.getImageData(0,0,81,121).data;
 for(let j=0;j<121;j++)for(let i=0;i<81;i++){
  let n=(j*81+i)*4,r=p[n],g=p[n+1],b=p[n+2],v=Math.max(0,1-(r*.24+g*.63+b*.13)/255)**.64;
  pts.push([i-40,j-60,.028+.075*v,(i*3+j*7+Math.floor(i/5)+Math.floor(j/3))%6,r>b+14?'#b04424':'rgb('+[r,g,b].map(t=>Math.max(0,Math.round((t-38)*255/215))).join(',')+')'])
 }resize()
};
photo.src=assets.sendai;
new ResizeObserver(resize).observe(canvas);
function zoomTo(next,cx=ox,cy=oy){
 next=Math.max(1,Math.min(10,next));x=(x+ox-cx)*next/z+cx-ox;y=(y+oy-cy)*next/z+cy-oy;z=next;update()
}
$('#in').onclick=()=>zoomTo(z*1.65);$('#out').onclick=()=>zoomTo(z/1.65);$('#resetZoom').onclick=()=>zoomTo(1);
canvas.onwheel=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();zoomTo(z*Math.exp(-Math.sign(e.deltaY)*Math.min(.27,Math.abs(e.deltaY)*.003)),e.clientX,e.clientY)};
function distance(){let [a,b]=hands.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);origin={x:e.clientX,y:e.clientY};hands.set(e.pointerId,origin);dragged=hands.size>1;if(dragged)span=distance()
};
canvas.onpointermove=e=>{
 const p=hands.get(e.pointerId),curr={x:e.clientX,y:e.clientY};
 if(p){hands.set(e.pointerId,curr);if(Math.hypot(origin.x-curr.x,origin.y-curr.y)>6)dragged=true;
 if(hands.size===2){let [a,b]=hands.values(),d=distance();zoomTo(z*d/span,(a.x+b.x)/2,(a.y+b.y)/2);span=d}
 else if(dragged){x+=curr.x-p.x;y+=curr.y-p.y}}
 pointer=e.pointerType==='mouse'?curr:null;update()
};
canvas.onpointercancel=e=>{hands.delete(e.pointerId);dragged=true};
canvas.onpointerleave=()=>{pointer=null;update()};
canvas.onpointerup=e=>{if(hands.delete(e.pointerId)&&!dragged&&!hands.size)enter()};
window.addEventListener('pageshow',()=>cover.classList.remove('fade'));
function enter(){cover.classList.add('fade');setTimeout(()=>{location.assign('./study.html#home');},reduced.matches?0:340)}
$('.enter').onclick=enter;
canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}if(e.key==='+')zoomTo(z*1.65);if(e.key==='-')zoomTo(z/1.65);if(e.key==='Escape')zoomTo(1)};
window.addEventListener('hashchange',()=>{cover.classList.remove('fade');z=1;x=y=0;pointer=null;resize()})
})();
