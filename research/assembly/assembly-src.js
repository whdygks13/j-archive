import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
const assetBase=new URL('./',import.meta.url);
const source='https://professional.flos.com/en/global/product/skygarden-1-f0001009/';
const skyLabels={
 ATTACHMENT:['Ceiling canopy','천장 고정 및 커버'],CABLE:['Power cable','전력 공급 케이블'],WIRE:['Suspension wire','현수 구조'],CAP:['Metal collar','상부 금속 칼라'],CAP_2:['Upper cap','상부 고정 캡'],CAP_3:['Retaining plate','고정 플레이트'],SCREW:['Retaining screw','공식 CAD에 포함된 나사 형상. 실제 규격 미확인.'],CUPOLA_EXT_INT:['Upper dome collar','돔의 상부 연결부'],CUPOLA_EXT_1:['Outer dome','반구형 외피'],INTERNAL_REFLECTOR:['Plaster lining','석고 내부 마감. 부조는 제조사 텍스처 사용.'],LAMP_HOLDER:['Lamp socket','공식 소켓 모델'],DIFFUSER_HOLDER:['Diffuser holder','디퓨저 지지부'],DIFFUSER:['Opal glass diffuser','오팔 유리 디퓨저'],FREGIO:['Decorative trim','천공된 금속 장식부'],EST_BULB:['E27 bulb','전구 외형 추정'],EST_BASE:['Screw base','E27 형상을 참고한 나사 베이스'],EST_THREAD:['Helical thread','나사산의 형상과 길이 추정'],EST_CONTACT:['End contact','접점 형상 추정'],EST_INSULATOR:['Insulating ring','절연 링 형상 추정'],EST_RING:['Seal ring','씰 링 형상 및 위치 추정'],EST_FILAMENT:['Filament','내부 필라멘트 예시. 실제 전구 사양 미확인.']
};

// Canvas fallback when GPU rendering is disabled: same component meshes, camera and controls.
class CanvasAssemblyRenderer {
 constructor(){this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d');if(!this.ctx)throw Error('Canvas unavailable');this.frame=0;this.disposed=false;}
 setSize(w,h){this.domElement.width=w;this.domElement.height=h;this.domElement.style.width='100%';this.domElement.style.height='100%';}
 render(scene,camera){if(this.frame||this.disposed)return;this.frame=requestAnimationFrame(()=>{this.frame=0;if(!this.disposed)this.draw(scene,camera)})}
 draw(scene,camera){
  const c=this.ctx,w=this.domElement.width,h=this.domElement.height;c.fillStyle='#f7f7f6';c.fillRect(0,0,w,h);
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
  const vp=new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),faces=[];
  scene.traverseVisible(o=>{
   if(!o.isMesh)return;
   const g=o.geometry,a=g.attributes.position,idx=g.index,mat=o.material,m=new THREE.Matrix4().multiplyMatrices(vp,o.matrixWorld).elements;
   const v=new Float32Array(a.count*3);
   for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),t=m[3]*x+m[7]*y+m[11]*z+m[15];
    v[i*3]=(m[0]*x+m[4]*y+m[8]*z+m[12])/t*w/2+w/2;v[i*3+1]=h/2-(m[1]*x+m[5]*y+m[9]*z+m[13])/t*h/2;v[i*3+2]=t;
   }
   const col=mat.color.clone().convertLinearToSRGB(),sel=mat.emissiveIntensity>0.1&&mat.emissive?.getHex()!==0;
   const colors=Array.from({length:12},(_,k)=>{const l=.46+k*.05;const rgb=sel?[210,142,55]:[col.r*255,col.g*255,col.b*255];return 'rgba('+rgb.map(x=>Math.min(255,Math.round(x*l))).join(',')+','+(mat.transparent?Math.max(.25,mat.opacity):1)+')'});
   const num=idx?idx.count:a.count;
   for(let k=0;k<num;k+=3){const i=(idx?idx.getX(k):k)*3,j=(idx?idx.getX(k+1):k+1)*3,l=(idx?idx.getX(k+2):k+2)*3;
    const x=v[i],y=v[i+1],x2=v[j],y2=v[j+1],x3=v[l],y3=v[l+1],d=(v[i+2]+v[j+2]+v[l+2])/3;
    if(v[i+2]<=.005||v[j+2]<=.005||v[l+2]<=.005||Math.max(x,x2,x3)<0||Math.min(x,x2,x3)>w||Math.max(y,y2,y3)<0||Math.min(y,y2,y3)>h)continue;
    const ax=x2-x,ay=y2-y,bx=x3-x,by=y3-y,area=ax*by-ay*bx;if(Math.abs(area)<.025)continue;
    const normal=g.attributes.normal;let shade=.7;
    if(normal){const n=new THREE.Vector3(normal.getX(i/3),normal.getY(i/3),normal.getZ(i/3)).transformDirection(o.matrixWorld).transformDirection(camera.matrixWorldInverse);shade=.48+.52*Math.abs(n.dot(lightVec));}
    faces.push([d,x,y,x2,y2,x3,y3,colors[Math.max(0,Math.min(11,Math.floor((shade-.46)/.05)))]]);
   }
  });
  faces.sort((a,b)=>b[0]-a[0]);for(const f of faces){c.fillStyle=f[7];c.beginPath();c.moveTo(f[1],f[2]);c.lineTo(f[3],f[4]);c.lineTo(f[5],f[6]);c.closePath();c.fill();}
 }
 dispose(){this.disposed=true;if(this.frame)cancelAnimationFrame(this.frame)}
}
const lightVec=new THREE.Vector3(-.4,.7,1).normalize();
export async function mountAssembly(el){
 const tal=el.dataset.model==='tal',angle=el.dataset.model==='angle90',sam=tal||angle||el.dataset.model==='sampei',labels=tal?{"BASE": ["Oak base", "408 × 408 mm. 받침 아래에서 기둥을 고정한다."], "STAY": ["Base stays", "설명서의 기둥 하부 지지판과 위치 결정 다월을 참고했어."], "EST_FIX": ["Base fasteners", "설명서 표기 M6 나사 4개. 머리 형상과 간격은 추정."], "POST": ["Grooved post", "두 방향으로 번갈아 홈을 낸 기둥. 홈 치수는 추정."], "PLATE00": ["Shade A · 01", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX00": ["Shade B · 01", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET00": ["E17 socket · 01", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT00": ["Lamp · 01", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE01": ["Shade A · 02", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX01": ["Shade B · 02", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET01": ["E17 socket · 02", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT01": ["Lamp · 02", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE02": ["Shade A · 03", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX02": ["Shade B · 03", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET02": ["E17 socket · 03", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT02": ["Lamp · 03", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE03": ["Shade A · 04", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX03": ["Shade B · 04", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET03": ["E17 socket · 04", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT03": ["Lamp · 04", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE04": ["Shade A · 05", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX04": ["Shade B · 05", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET04": ["E17 socket · 05", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT04": ["Lamp · 05", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE05": ["Shade A · 06", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX05": ["Shade B · 06", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET05": ["E17 socket · 06", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT05": ["Lamp · 06", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE06": ["Shade A · 07", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX06": ["Shade B · 07", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET06": ["E17 socket · 07", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT06": ["Lamp · 07", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE07": ["Shade A · 08", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX07": ["Shade B · 08", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET07": ["E17 socket · 08", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT07": ["Lamp · 08", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE08": ["Shade A · 09", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX08": ["Shade B · 09", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET08": ["E17 socket · 09", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT08": ["Lamp · 09", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE09": ["Shade A · 10", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "BOX09": ["Shade B · 10", "위아래가 열린 상자형 갓. 옆에서 전구가 보이지 않게 감싼다."], "SOCKET09": ["E17 socket · 10", "E17 소켓. 내부 접점과 배선은 생략했어."], "LIGHT09": ["Lamp · 10", "미니 크립톤 전구 외형을 근사했어. 광량 시뮬레이션은 포함하지 않아."], "PLATE10": ["Shade A · 11", "기둥 홈에 끼우는 차광판. 상자에서 나온 빛을 받는다."], "FOOT": ["Foot switch", "발 스위치와 전선 일부. 배치는 예시."]}:angle?{"BASE": ["Base cover", "도장 외피. 판매 사례의 받침 지름 약 180 mm를 기준으로 잡았어."], "WEIGHT": ["Base weight", "조립도에 분리되어 있는 받침 내부 무게추. 두께 추정."], "PAD": ["Bottom pad", "받침 하부 보호층. 조립도 첫 단계 참고."], "FORK": ["Base fork", "양쪽 판 사이에 하부 고정축을 둔 포크."], "ANCHOR": ["Lower spring anchor", "세 스프링의 아래쪽 고리가 함께 걸리는 가로축."], "LINK": ["Lower linkage", "양쪽 짧은 링크가 앞쪽 암과 하부 기구를 연결해."], "REAR": ["Rear hanger", "중앙 스프링을 거는 뒤쪽 고정부."], "SPRING0": ["Outer spring A", "하단 공통 축과 상단 걸림점 사이의 인장 스프링. 권수와 선경은 추정."], "SPRING1": ["Centre spring", "하단 공통 축과 상단 걸림점 사이의 인장 스프링. 권수와 선경은 추정."], "SPRING2": ["Outer spring B", "하단 공통 축과 상단 걸림점 사이의 인장 스프링. 권수와 선경은 추정."], "ARM_FRONT": ["Front arms", "나란한 두 부재가 하부 링크에서 중앙 관절까지 이어져."], "ARM_BACK": ["Back arm", "상단의 나일론 연결부와 맞물리는 하부 암."], "ELBOW": ["Nylon centre joint", "나일론 부품으로 뒤쪽 암과 상부 암을 정렬해. 제조사는 교체용 3D 프린트 부품을 제공해."], "EST_AXLE": ["Pivot hardware", "중앙 회전축과 양끝 캡의 길이와 형상은 추정."], "ARM_TOP": ["Upper arm", "헤드와 중앙 관절을 잇는 암. 사진 속 자세를 기준으로 구성했어."], "BALL": ["Shade swivel", "헤드 방향을 조절하는 나일론 회전 연결부."], "SHADE": ["Flared shade", "판매 사례의 개구부 지름 약 145 mm. 곡면은 제품 사진을 따라 근사했어."], "HOLDER": ["Lamp holder", "조립도 6번의 램프 홀더 위치를 참고했어."], "EST_BULB": ["Bulb", "교체식 전구의 외형 예시. 소켓 규격과 전구 종류는 미확인."], "LOOP": ["Cable loops", "관절이 움직일 때 여유를 주는 배선 구간만 표시했어."]}:sam?{"BASE": ["Steel base", "공식 도면 폭 450 mm. 두께는 추정."], "JOINT": ["Pivot joint", "316L 스테인리스 조인트. 외형 재구성."], "EST_PIN": ["Pivot pin", "내부 회전축의 체결 방식과 치수 추정."], "SLEEVE": ["Stem sleeve", "받침과 지지대를 잇는 하부 슬리브."], "STEM": ["Fibreglass stem", "공식 290 도면을 참고해 휨과 테이퍼를 근사했어."], "NECK": ["Head joint", "사진을 참고한 헤드 방향 조절부."], "EST_SCREW": ["Hinge screw", "헤드 조절 나사의 길이와 규격 추정."], "HEAD": ["Light housing", "원통형 헤드 사진을 바탕으로 재구성."], "EST_BOARD": ["LED board", "LED 기판의 위치와 두께는 추정."], "OPTIC": ["Optical diffuser", "하부 발광면 사진을 참고한 형상."], "TRIM": ["Radial grille", "하부 방사형 그릴. 핀 개수와 단면은 추정."], "CORD": ["Power cord", "바닥 전선 경로는 예시."], "DIMMER": ["Floor dimmer", "전선에 연결한 조광 스위치."]}:skyLabels,order=Object.keys(labels);
 if(el.dataset.loaded)return;el.dataset.loaded='true';
 el.innerHTML='<div class="asm-body"><div class="asm-stage"><div class="asm-canvas" role="img" aria-label="회전 및 분해 가능한 Skygarden 1 3D 모델"></div><div class="asm-status" role="status">3D 모델 불러오는 중…</div><div class="asm-view-buttons"><button type="button" data-action="reset">Reset view</button><button type="button" data-action="below">Underside</button></div></div><div class="asm-side"><div class="asm-slider"><div><label for="asm-explode">Explode</label><output>0%</output></div><input id="asm-explode" type="range" min="0" max="100" value="0"><div class="asm-slider-end"><button type="button" data-action="assembled">Assembled</button><button type="button" data-action="exploded">Exploded</button></div></div><div class="asm-options"><label><input type="checkbox" data-toggle="shell" checked> Outer dome</label><label><input type="checkbox" data-toggle="liner" checked> Plaster lining</label><label><input type="checkbox" data-toggle="estimated" checked> Estimated parts</label></div><div class="asm-selection" aria-live="polite"><span>Parts</span><div class="asm-selected-name">Select a part</div><p>부품을 클릭하면 세부 정보를 볼 수 있어.</p><div class="asm-actions"><button type="button" data-action="focus" disabled>Focus part</button><button type="button" data-action="isolate" disabled>Isolate</button></div></div><div class="asm-list" aria-label="부품 목록"></div></div></div><div class="asm-foot"><p>Official CAD 14 · Estimated 7 · 도면 연구용 모델. 제조사 CAD는 축약된 케이블을 포함하며, 배치·추정 부품의 사양은 실측과 다를 수 있어. 석고 부조는 원본 텍스처를 사용했어.</p><a href="'+source+'" target="_blank" rel="noopener">Flos official CAD and drawings ↗</a></div>';
 const q=s=>el.querySelector(s), status=q('.asm-status'), box=q('.asm-canvas'), slider=q('input[type=range]');
 if(sam){
 box.setAttribute('aria-label','SAMPEI 290 · 회전 및 분해 가능한 연구 모델');
 q('.asm-foot p').textContent='SAMPEI 290 · H ≈ 2,600 mm · 받침 Ø 450 mm. 제조사 치수도와 사진으로 재구성한 연구 모델이야. Study는 외형 참고, Est.는 내부 구조 추정이야. 휨과 분해 방향은 설명용이야.';
 const link=q('.asm-foot a');link.href='https://www.davidegroppi.com/en/product/sampei-p727';link.textContent='Davide Groppi · SAMPEI ↗';
 q('.asm-options').innerHTML='<label><input type="checkbox" data-toggle="shell" checked> Head housing</label><label><input type="checkbox" data-toggle="liner" checked> Cord & dimmer</label><label><input type="checkbox" data-toggle="estimated" checked> Estimated parts</label>';
 }
 if(angle){
 box.setAttribute('aria-label','Model 90 · 회전 및 분해 가능한 연구 모델');
 q('.asm-foot p').textContent='Model 90 · 1973–1985　Study는 조립도와 사진을 참고한 재구성, Est.는 추정 부품입니다. 형상과 분해 간격은 설명용이며 실제 작동 범위나 스프링 장력을 나타내지 않습니다.';
 const link=q('.asm-foot a');link.href='https://support.anglepoise.com/hc/en-gb/articles/360015148877-How-to-repair-or-find-spares-for-my-Anglepoise-Model-90-1973-1985';link.textContent='Anglepoise · Assembly instructions ↗';
 q('.asm-options').innerHTML='<label><input type="checkbox" data-toggle="shell" checked> Shade</label><label><input type="checkbox" data-toggle="liner" checked> Cable loops</label><label><input type="checkbox" data-toggle="estimated" checked> Estimated parts</label>';
 }
 if(tal){
 box.setAttribute('aria-label','TALIESIN 2 · 3D assembly');
 q('.asm-foot p').textContent='322S7501 · 제조사 도면을 바탕으로 재구성했어. 한 단 보기에서 상자 위·아래로 차광판 위치를 비교할 수 있어. 목재 두께와 결합부는 추정이며 광학 시뮬레이션은 포함하지 않아.';
 const link=q('.asm-foot a');link.href='https://www.yamagiwa.co.jp/products/322s7501/';link.textContent='YAMAGIWA · 322S7501 ↗';
 q('.asm-options').innerHTML='<label><input type="checkbox" data-toggle="shell" checked> Boxes</label><label><input type="checkbox" data-toggle="liner" checked> Baffles</label><label><input type="checkbox" data-toggle="estimated" checked> Estimated parts</label>';
 }
 let renderer,controls,scene,model,camera,draco,observer,clean;
 try{
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setClearColor(0xf7f7f6,1);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;}catch(webglError){renderer=new CanvasAssemblyRenderer();q('.asm-foot p').append(' · 호환 모드: 텍스처 없이 형상 위주로 표시.');}
  box.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','3D assembly; drag to rotate, scroll to zoom');
  scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffffff,0xb7b7b7,2.0));
  for(const [p,intensity] of [[[1.4,2,2.4],3.1],[[-1.2,.2,1.4],1.6],[[.8,1,-2],2.1]]){const l=new THREE.DirectionalLight(0xffffff,intensity);l.position.set(...p);scene.add(l)}
  camera=new THREE.PerspectiveCamera(35,1,.005,50);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=.03;controls.maxDistance=sam?40:8;controls.screenSpacePanning=true;
  const render=()=>{if(el.isConnected)renderer.render(scene,camera)};
  controls.addEventListener('change',render);
  const resize=()=>{if(!el.isConnected)return;const w=Math.max(1,box.clientWidth),h=Math.max(1,box.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render()};observer=new ResizeObserver(resize);observer.observe(box);resize();
  draco=new DRACOLoader().setDecoderPath(new URL('draco/',assetBase).href);draco.setDecoderConfig({type:'wasm'});
  const gltf=await new GLTFLoader().setDRACOLoader(draco).loadAsync(new URL(tal?'tal.glb':angle?'angle90-web.glb':sam?'sampei-web.glb':'skygarden-web.glb',assetBase).href);
  if(!el.isConnected){renderer.dispose();draco.dispose();observer.disconnect();return}
  model=gltf.scene;scene.add(model);
  const parts=order.map(name=>{const obj=model.getObjectByName(name);if(!obj)return null;const mats=[];obj.traverse(mesh=>{if(mesh.isMesh){mesh.material=mesh.material.clone();mats.push(mesh.material);mesh.userData.partName=name;mesh.material.side=THREE.DoubleSide}});return {name,obj,mats,base:obj.position.clone(),label:labels[name][0],note:labels[name][1],estimated:obj.userData.origin==='Estimated',dy:Number(obj.userData.dz)||0,dx:Number(obj.userData.dx)||0}}).filter(Boolean);
  if(parts.length!==order.length)throw Error('부품 수 일치하지 않음: '+parts.length);
  let selected=null,isolated=false;
  const getBounds=items=>{const b=new THREE.Box3();items.forEach(p=>b.union(new THREE.Box3().setFromObject(p.obj)));return b};
  function fit(items=parts.filter(p=>p.obj.visible),direction=null){
   if(!items.length)return;
   const b=getBounds(items),center=b.getCenter(new THREE.Vector3()),size=b.getSize(new THREE.Vector3()),radius=Math.max(.02,size.length()/2),fov=Math.min(camera.fov*Math.PI/180,2*Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect));
   const dir=direction||camera.position.clone().sub(controls.target).normalize();if(dir.lengthSq()<.1)dir.set(1,.46,1.8).normalize();
   camera.position.copy(center).addScaledVector(dir,radius/Math.sin(fov/2)*1.08);controls.target.copy(center);camera.lookAt(center);camera.updateProjectionMatrix();controls.update();render()
  }
  const list=q('.asm-list');
  function select(p){selected=p;
   q('.asm-selected-name').textContent=p?p.label:'Select a part';
   q('.asm-selection > span').textContent=p?(p.estimated?'Estimated · 추정':sam?'Study · 외형 재구성':'Official · 공식 CAD'):'Parts';
   q('.asm-selection p').textContent=p?p.note:'부품을 클릭하면 세부 정보를 볼 수 있어.';
   for(const t of ['focus','isolate'])q('[data-action='+t+']').disabled=!p;
   parts.forEach(item=>{item.mats.forEach(mat=>{if(mat.emissive){mat.emissive.setHex(p===item?0x785200:0x000000);mat.emissiveIntensity=p===item?.28:0}});item.btn.classList.toggle('active',p===item);item.btn.setAttribute('aria-pressed',String(p===item))});
   if(isolated){applyVisibility();fit()}render()
  }
  function applyVisibility(){
   const shell=q('[data-toggle=shell]').checked,liner=q('[data-toggle=liner]').checked,estimated=q('[data-toggle=estimated]').checked;
   parts.forEach(p=>{p.obj.visible=(!isolated||p===selected)&&(shell||!(tal?order.filter(n=>n.startsWith('BOX')):angle?['SHADE']:sam?['HEAD']:['CUPOLA_EXT_1','CUPOLA_EXT_INT']).includes(p.name))&&(liner||!(tal?order.filter(n=>n.startsWith('PLATE')):angle?['LOOP']:sam?['CORD','DIMMER']:['INTERNAL_REFLECTOR']).includes(p.name))&&(estimated||!p.estimated)});
   q('[data-action=isolate]').textContent=isolated?'Show all':'Isolate';render()
  }
  for(const p of parts){
   const btn=document.createElement('button');btn.type='button';btn.className='asm-part';btn.innerHTML='<span></span><small></small>';btn.firstChild.textContent=p.label;btn.lastChild.textContent=p.estimated?'Est.':sam?'Study':'CAD';btn.dataset.origin=p.estimated?'estimated':'official';btn.setAttribute('aria-pressed','false');btn.onclick=()=>{select(p)};list.append(btn);p.btn=btn;
  }
  function explode(v,refit=false){
   const x=Number(v)/100;slider.value=String(v);q('output').textContent=v+'%';
   parts.forEach(p=>{p.obj.position.copy(p.base);p.obj.position.x+=p.dx*x;p.obj.position.y+=p.dy*x;if(tal)p.obj.position.z-=Number(p.obj.userData.dy||0)*x});model.updateMatrixWorld(true);if(refit)fit();else render()
  }
  slider.addEventListener('input',()=>explode(slider.value,true));
  q('[data-action=assembled]').onclick=()=>{isolated=false;applyVisibility();explode(0,true)};
  q('[data-action=exploded]').onclick=()=>{isolated=false;applyVisibility();explode(100,true)};
  q('[data-action=reset]').onclick=()=>fit(undefined,new THREE.Vector3(tal?-1.4:angle?1.1:sam?.15:1,tal?.32:angle?.46:sam?.09:.32,1.7).normalize());
  q('[data-action=below]').onclick=()=>fit(undefined,new THREE.Vector3(.65,-1.8,1).normalize());
  q('[data-action=focus]').onclick=()=>{if(selected){if(!selected.obj.visible){isolated=false;q('[data-toggle=shell]').checked=q('[data-toggle=liner]').checked=q('[data-toggle=estimated]').checked=true;applyVisibility()}fit([selected],new THREE.Vector3(1,.35,1.6).normalize())}};
  q('[data-action=isolate]').onclick=()=>{if(!selected)return;isolated=!isolated;if(isolated){q('[data-toggle=shell]').checked=q('[data-toggle=liner]').checked=q('[data-toggle=estimated]').checked=true}applyVisibility();fit()};
  el.querySelectorAll('[data-toggle]').forEach(a=>a.onchange=applyVisibility);
  if(angle){
  const btn=document.createElement('button');btn.textContent='Spring detail';btn.type='button';btn.onclick=()=>{isolated=false;applyVisibility();explode(0);select(parts.find(p=>p.name==='SPRING1'));fit(parts.filter(p=>/^SPRING|^ANCHOR|^LINK|^REAR/.test(p.name)),new THREE.Vector3(-1,.17,.34).normalize())};q('.asm-view-buttons').append(btn);
  }
  if(tal){
 const controlsRow=q('.asm-view-buttons');
 const demo=['PLATE04','BOX04','SOCKET04','LIGHT04'];
 function showUnit(top){
 isolated=false;el.querySelectorAll('[data-toggle]').forEach(a=>a.checked=true);applyVisibility();explode(0);
 const unit=parts.filter(p=>demo.includes(p.name));parts.forEach(p=>p.obj.visible=demo.includes(p.name));
 const panel=unit.find(p=>p.name==='PLATE04');panel.obj.position.y+=top?.178:0;select(panel);
 q('.asm-selection p').textContent=top?'한 단 연구 · 상자 위에 놓인 차광판':'한 단 연구 · 상자 아래에 놓인 차광판';
 fit(unit,new THREE.Vector3(-1.3,.6,1.5).normalize());
 }
 for(const [caption,top] of [['Plate below',false],['Plate above',true]]){
 const btn=document.createElement('button');btn.textContent=caption;btn.type='button';btn.onclick=()=>showUnit(top);controlsRow.append(btn)}
 q('[data-action=below]').hidden=true;
 const reset=q('[data-action=reset]');reset.textContent='Full view';reset.onclick=()=>{isolated=false;select(null);el.querySelectorAll('[data-toggle]').forEach(a=>a.checked=true);applyVisibility();explode(0);fit(undefined,new THREE.Vector3(-1.4,.32,1.7).normalize())};
 slider.addEventListener('input',()=>{isolated=false;applyVisibility();fit()});
 }
 let down;const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
  renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(parts.filter(p=>p.obj.visible).map(p=>p.obj),true).find(h=>h.object.userData.partName);if(hit)select(parts.find(p=>p.name===hit.object.userData.partName))});
  status.hidden=true;el.dataset.ready='true';explode(0);fit(undefined,new THREE.Vector3(tal?-1.4:angle?1.1:sam?.15:1,tal?.32:angle?.46:sam?.09:.35,1.7).normalize());resize();
  clean=new MutationObserver(()=>{if(!el.isConnected){clean.disconnect();observer.disconnect();controls.dispose();draco.dispose();scene.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){for(const m of Array.isArray(x.material)?x.material:[x.material]){if(m.map)m.map.dispose();m.dispose()}}});renderer.dispose()}});clean.observe(document.body,{childList:true,subtree:true});
 }catch(e){console.error('Skygarden assembly',e);status.textContent='3D 모델을 열지 못했어. 브라우저의 WebGL 지원 또는 인터넷 연결을 확인해 줘.';if(renderer)renderer.dispose();if(draco)draco.dispose();if(observer)observer.disconnect();q('.asm-view-buttons').hidden=true}
}
