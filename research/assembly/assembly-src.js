import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
const assetBase=new URL('./',import.meta.url);
const source='https://professional.flos.com/en/global/product/skygarden-1-f0001009/';
const labels={
 ATTACHMENT:['Ceiling canopy','천장 고정 및 커버'],CABLE:['Power cable','전력 공급 케이블'],WIRE:['Suspension wire','현수 구조'],CAP:['Metal collar','상부 금속 칼라'],CAP_2:['Upper cap','상부 고정 캡'],CAP_3:['Retaining plate','고정 플레이트'],SCREW:['Retaining screw','공식 CAD에 포함된 나사 형상. 실제 규격 미확인.'],CUPOLA_EXT_INT:['Upper dome collar','돔의 상부 연결부'],CUPOLA_EXT_1:['Outer dome','반구형 외피'],INTERNAL_REFLECTOR:['Plaster lining','석고 내부 마감. 부조는 제조사 텍스처 사용.'],LAMP_HOLDER:['Lamp socket','공식 소켓 모델'],DIFFUSER_HOLDER:['Diffuser holder','디퓨저 지지부'],DIFFUSER:['Opal glass diffuser','오팔 유리 디퓨저'],FREGIO:['Decorative trim','천공된 금속 장식부'],EST_BULB:['E27 bulb','전구 외형 추정'],EST_BASE:['Screw base','E27 형상을 참고한 나사 베이스'],EST_THREAD:['Helical thread','나사산의 형상과 길이 추정'],EST_CONTACT:['End contact','접점 형상 추정'],EST_INSULATOR:['Insulating ring','절연 링 형상 추정'],EST_RING:['Seal ring','씰 링 형상 및 위치 추정'],EST_FILAMENT:['Filament','내부 필라멘트 예시. 실제 전구 사양 미확인.']
};
const order=Object.keys(labels);
export async function mountAssembly(el){
 if(el.dataset.loaded)return;el.dataset.loaded='true';
 el.innerHTML='<div class="asm-body"><div class="asm-stage"><div class="asm-canvas" role="img" aria-label="회전 및 분해 가능한 Skygarden 1 3D 모델"></div><div class="asm-status" role="status">3D 모델 불러오는 중…</div><div class="asm-view-buttons"><button type="button" data-action="reset">Reset view</button><button type="button" data-action="below">Underside</button></div></div><div class="asm-side"><div class="asm-slider"><div><label for="asm-explode">Explode</label><output>0%</output></div><input id="asm-explode" type="range" min="0" max="100" value="0"><div class="asm-slider-end"><button type="button" data-action="assembled">Assembled</button><button type="button" data-action="exploded">Exploded</button></div></div><div class="asm-options"><label><input type="checkbox" data-toggle="shell" checked> Outer dome</label><label><input type="checkbox" data-toggle="liner" checked> Plaster lining</label><label><input type="checkbox" data-toggle="estimated" checked> Estimated parts</label></div><div class="asm-selection" aria-live="polite"><span>Parts</span><div class="asm-selected-name">Select a part</div><p>부품을 클릭하면 세부 정보를 볼 수 있어.</p><div class="asm-actions"><button type="button" data-action="focus" disabled>Focus part</button><button type="button" data-action="isolate" disabled>Isolate</button></div></div><div class="asm-list" aria-label="부품 목록"></div></div></div><div class="asm-foot"><p>Official CAD 14 · Estimated 7 · 도면 연구용 모델. 제조사 CAD는 축약된 케이블을 포함하며, 배치·추정 부품의 사양은 실측과 다를 수 있어. 석고 부조는 원본 텍스처를 사용했어.</p><a href="'+source+'" target="_blank" rel="noopener">Flos official CAD and drawings ↗</a></div>';
 const q=s=>el.querySelector(s), status=q('.asm-status'), box=q('.asm-canvas'), slider=q('input[type=range]');
 let renderer,controls,scene,model,camera,draco,observer,clean;
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setClearColor(0xf7f7f6,1);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
  box.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','Skygarden 3D assembly; drag to rotate, scroll to zoom');
  scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffffff,0xb7b7b7,2.0));
  for(const [p,intensity] of [[[1.4,2,2.4],3.1],[[-1.2,.2,1.4],1.6],[[.8,1,-2],2.1]]){const l=new THREE.DirectionalLight(0xffffff,intensity);l.position.set(...p);scene.add(l)}
  camera=new THREE.PerspectiveCamera(35,1,.005,50);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=.03;controls.maxDistance=8;controls.screenSpacePanning=true;
  const render=()=>{if(el.isConnected)renderer.render(scene,camera)};
  controls.addEventListener('change',render);
  const resize=()=>{if(!el.isConnected)return;const w=Math.max(1,box.clientWidth),h=Math.max(1,box.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render()};observer=new ResizeObserver(resize);observer.observe(box);resize();
  draco=new DRACOLoader().setDecoderPath(new URL('draco/',assetBase).href);draco.setDecoderConfig({type:'wasm'});
  const gltf=await new GLTFLoader().setDRACOLoader(draco).loadAsync(new URL('skygarden-web.glb',assetBase).href);
  if(!el.isConnected){renderer.dispose();draco.dispose();observer.disconnect();return}
  model=gltf.scene;scene.add(model);
  const parts=order.map(name=>{const obj=model.getObjectByName(name);if(!obj)return null;const mats=[];obj.traverse(mesh=>{if(mesh.isMesh){mesh.material=mesh.material.clone();mats.push(mesh.material);mesh.userData.partName=name;mesh.material.side=THREE.DoubleSide}});return {name,obj,mats,base:obj.position.clone(),label:labels[name][0],note:labels[name][1],estimated:obj.userData.origin==='Estimated',dy:Number(obj.userData.dz)||0,dx:Number(obj.userData.dx)||0}}).filter(Boolean);
  if(parts.length!==21)throw Error('부품 수 일치하지 않음: '+parts.length);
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
   q('.asm-selection > span').textContent=p?(p.estimated?'Estimated · 추정':'Official · 공식 CAD'):'Parts';
   q('.asm-selection p').textContent=p?p.note:'부품을 클릭하면 세부 정보를 볼 수 있어.';
   for(const t of ['focus','isolate'])q('[data-action='+t+']').disabled=!p;
   parts.forEach(item=>{item.mats.forEach(mat=>{if(mat.emissive){mat.emissive.setHex(p===item?0x785200:0x000000);mat.emissiveIntensity=p===item?.28:0}});item.btn.classList.toggle('active',p===item);item.btn.setAttribute('aria-pressed',String(p===item))});
   if(isolated)applyVisibility();render()
  }
  function applyVisibility(){
   const shell=q('[data-toggle=shell]').checked,liner=q('[data-toggle=liner]').checked,estimated=q('[data-toggle=estimated]').checked;
   parts.forEach(p=>{p.obj.visible=(!isolated||p===selected)&&(shell||!['CUPOLA_EXT_1','CUPOLA_EXT_INT'].includes(p.name))&&(liner||p.name!=='INTERNAL_REFLECTOR')&&(estimated||!p.estimated)});
   q('[data-action=isolate]').textContent=isolated?'Show all':'Isolate';render()
  }
  for(const p of parts){
   const btn=document.createElement('button');btn.type='button';btn.className='asm-part';btn.innerHTML='<span></span><small></small>';btn.firstChild.textContent=p.label;btn.lastChild.textContent=p.estimated?'Est.':'CAD';btn.dataset.origin=p.estimated?'estimated':'official';btn.setAttribute('aria-pressed','false');btn.onclick=()=>{select(p)};list.append(btn);p.btn=btn;
  }
  function explode(v,refit=false){
   const x=Number(v)/100;slider.value=String(v);q('output').textContent=v+'%';
   parts.forEach(p=>{p.obj.position.copy(p.base);p.obj.position.x+=p.dx*x;p.obj.position.y+=p.dy*x});model.updateMatrixWorld(true);if(refit)fit();else render()
  }
  slider.addEventListener('input',()=>explode(slider.value,true));
  q('[data-action=assembled]').onclick=()=>{isolated=false;applyVisibility();explode(0,true)};
  q('[data-action=exploded]').onclick=()=>{isolated=false;applyVisibility();explode(100,true)};
  q('[data-action=reset]').onclick=()=>fit(undefined,new THREE.Vector3(1,.32,1.7).normalize());
  q('[data-action=below]').onclick=()=>fit(undefined,new THREE.Vector3(.65,-1.8,1).normalize());
  q('[data-action=focus]').onclick=()=>{if(selected){if(!selected.obj.visible){isolated=false;q('[data-toggle=shell]').checked=q('[data-toggle=liner]').checked=q('[data-toggle=estimated]').checked=true;applyVisibility()}fit([selected],new THREE.Vector3(1,.35,1.6).normalize())}};
  q('[data-action=isolate]').onclick=()=>{if(!selected)return;isolated=!isolated;if(isolated){q('[data-toggle=shell]').checked=q('[data-toggle=liner]').checked=q('[data-toggle=estimated]').checked=true}applyVisibility();fit()};
  el.querySelectorAll('[data-toggle]').forEach(a=>a.onchange=applyVisibility);
  let down;const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
  renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(parts.filter(p=>p.obj.visible).map(p=>p.obj),true).find(h=>h.object.userData.partName);if(hit)select(parts.find(p=>p.name===hit.object.userData.partName))});
  status.hidden=true;el.dataset.ready='true';explode(0);fit(undefined,new THREE.Vector3(1,.35,1.7).normalize());resize();
  clean=new MutationObserver(()=>{if(!el.isConnected){clean.disconnect();observer.disconnect();controls.dispose();draco.dispose();scene.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){for(const m of Array.isArray(x.material)?x.material:[x.material]){if(m.map)m.map.dispose();m.dispose()}}});renderer.dispose()}});clean.observe(document.body,{childList:true,subtree:true});
 }catch(e){console.error('Skygarden assembly',e);status.textContent='3D 모델을 열지 못했어. 브라우저의 WebGL 지원 또는 인터넷 연결을 확인해 줘.';if(renderer)renderer.dispose();if(draco)draco.dispose();if(observer)observer.disconnect();q('.asm-view-buttons').hidden=true}
}
