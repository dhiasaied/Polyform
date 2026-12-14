/* plinth: original page script.
 * It was an inline ES module; it now runs as a classic script that loads
 * three.js with dynamic import() (resolved by the page's import map), so the
 * page also works from file://. The code below is otherwise unchanged. */
(async () => {
'use strict';
const THREE = await import('three');
const {OrbitControls} = await import('three/addons/controls/OrbitControls.js');
const $=id=>document.getElementById(id);
const cv=$('scene');const r=new THREE.WebGLRenderer({canvas:cv,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;
const sc=new THREE.Scene();sc.background=new THREE.Color('#D8D4CC');
const cam=new THREE.PerspectiveCamera(38,1,.1,200);cam.position.set(24,15,28);
const ctl=new OrbitControls(cam,cv);ctl.target.set(0,3.2,0);ctl.enableDamping=true;ctl.minDistance=10;ctl.maxDistance=50;ctl.maxPolarAngle=1.45;
sc.add(new THREE.HemisphereLight('#FFFFFF','#BDB6AA',1.6));
const sun=new THREE.DirectionalLight('#FFF8EE',2.2);sun.position.set(10,18,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});sc.add(sun);
const S=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
// room floor (passthrough stand-in)
const fl=new THREE.Mesh(new THREE.CircleGeometry(40,48),S('#CDC8BE'));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
// plinth
const pl=new THREE.Mesh(new THREE.CylinderGeometry(8,8.3,1.2,64),S('#F1EEE8'));pl.position.y=.6;pl.receiveShadow=true;pl.castShadow=true;sc.add(pl);
// site
const site=new THREE.Mesh(new THREE.BoxGeometry(12,.08,9),S('#BFB9AE'));site.position.y=1.24;site.receiveShadow=true;sc.add(site);
// building
const bld=new THREE.Group();bld.position.y=1.28;sc.add(bld);
const facade=S('#D9CBB4'),slabM=S('#F4F2ED'),glass=new THREE.MeshStandardMaterial({color:'#5B6B73',roughness:.3});
let floors=7;const sliceable=[];
function build(){while(bld.children.length)bld.remove(bld.children[0]);sliceable.length=0;
  for(let f=0;f<floors;f++){const y=f*.9;const w=f===floors-1?6:8,d=5;
    const slab=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.12,d+.3),slabM);slab.position.set(f===floors-1?-1:0,y+.06,0);slab.castShadow=slab.receiveShadow=true;bld.add(slab);sliceable.push(slab);
    for(let c=0;c<(w/1);c++){const x=-w/2+.5+c+(f===floors-1?-1:0);
      const pier=new THREE.Mesh(new THREE.BoxGeometry(.22,.78,.3),facade);pier.position.set(x-.39,y+.51,d/2);pier.castShadow=true;bld.add(pier);sliceable.push(pier);
      const gl=new THREE.Mesh(new THREE.BoxGeometry(.74,.6,.05),glass);gl.position.set(x+.1,y+.48,d/2-.12);bld.add(gl);sliceable.push(gl);
      const back=new THREE.Mesh(new THREE.BoxGeometry(1,.78,.2),facade);back.position.set(x,y+.51,-d/2);back.castShadow=true;bld.add(back);sliceable.push(back);
      if(f>0&&c%2===0){const bal=new THREE.Mesh(new THREE.BoxGeometry(.9,.06,.6),slabM);bal.position.set(x+.1,y+.1,d/2+.35);bal.castShadow=true;bld.add(bal);sliceable.push(bal)}}
    [-1,1].forEach(s=>{const side=new THREE.Mesh(new THREE.BoxGeometry(.2,.78,d),facade);side.position.set(s*w/2+(f===floors-1?-1:0),y+.51,0);side.castShadow=true;bld.add(side);sliceable.push(side)})}
  const roof=new THREE.Mesh(new THREE.BoxGeometry(6.3,.14,5.3),slabM);roof.position.set(-1,floors*.9+.07,0);roof.castShadow=true;bld.add(roof);sliceable.push(roof);
  // trees
  [[-5,3.4],[5,3.6],[4.6,-3.6]].forEach(([x,z])=>{const t=new THREE.Mesh(new THREE.SphereGeometry(.7,10,8),S('#7C8A6A'));t.position.set(x,1.1,z);t.castShadow=true;bld.add(t)});
}
build();
// person for scale
const ppl=new THREE.Mesh(new THREE.CapsuleGeometry(.08,.3,4,8),S('#7A1F2B'));ppl.position.set(2.5,.25,3.3);bld.add(ppl);

const MATS=[['Limestone','#D9CBB4',1.84,'Local, 3 cm cladding'],['Brick','#9C5A45',1.52,'Reclaimed, hand-set'],['Timber','#A9805A',1.67,'Thermo-ash, rainscreen'],['Concrete','#B3AFA7',1.31,'Precast, acid-etched']];
let mi=0;
$('mats').innerHTML=MATS.map((m,i)=>`<button class="mat" aria-pressed="${i===0}" data-i="${i}"><i style="background:${m[1]}"></i><b>${m[0]}</b><small>${m[3]}</small></button>`).join('');
const costFor=()=>`€${(MATS[mi][2]*(floors/7)).toFixed(2)} M`;
$('mats').addEventListener('click',e=>{const b=e.target.closest('.mat');if(!b)return;mi=+b.dataset.i;facade.color.set(MATS[mi][1]);document.querySelectorAll('.mat').forEach(x=>x.setAttribute('aria-pressed',x===b));$('cost').textContent=costFor()});
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{floors=b.dataset.v==='5'?6:7;build();bld.add(ppl);document.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('cost').textContent=costFor()});

// annotations
const notes=[{p:new THREE.Vector3(-1,7.6,0),t:'Rooftop garden access',w:'Jonas · client',c:'Lift overrun visible from street?'},{p:new THREE.Vector3(3,3.6,2.8),t:'Balcony depth',w:'Amira · architect',c:'Increase to 1.8 m for a table for two'},{p:new THREE.Vector3(-3.6,1.7,2.6),t:'Ground floor retail',w:'Mei · structural',c:'Transfer beam needed at 7.2 m span'}];
let sel=-1;
function list(){$('notes').innerHTML=notes.map((n,i)=>`<li><button class="note" aria-pressed="${i===sel}" data-i="${i}"><span class="n">${i+1}</span><span><b>${n.t}</b><small>${n.w}</small><br>${n.c}</span></button></li>`).join('');
  $('pins').innerHTML=notes.map((n,i)=>`<button class="pin ${i===sel?'sel':''}" data-i="${i}" aria-label="Annotation ${i+1}: ${n.t}"><span><i>${i+1}</i>${n.t}</span></button>`).join('')}
list();
let fly=null;
function pick(i){sel=i;list();const p=notes[i].p;fly={t:p.clone(),c:p.clone().add(new THREE.Vector3(7,3,9))}}
$('notes').addEventListener('click',e=>{const b=e.target.closest('.note');if(b)pick(+b.dataset.i)});
$('pins').addEventListener('click',e=>{const b=e.target.closest('.pin');if(b)pick(+b.dataset.i)});

// tools
let tool='orbit',pending=null;const ray=new THREE.Raycaster(),m2=new THREE.Vector2();
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
  if(t==='orbit'||t==='note'){tool=t;document.querySelectorAll('[data-t=orbit],[data-t=note]').forEach(x=>x.setAttribute('aria-pressed',x===b));cv.style.cursor=t==='note'?'crosshair':'grab';return}
  const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
  if(t==='section'){r.localClippingEnabled=true;const plane=new THREE.Plane(new THREE.Vector3(0,-1,0),1.28+3.2);sliceable.forEach(m=>m.material.clippingPlanes=on?[plane]:[]);[facade,slabM,glass].forEach(m=>{m.clippingPlanes=on?[plane]:[];m.needsUpdate=true})}
  if(t==='sun'){sun.position.set(on?-16:10,on?7:18,on?6:8);sun.color.set(on?'#FFD9B0':'#FFF8EE')}
  if(t==='scale'){fly=on?{t:new THREE.Vector3(2.5,1.6,3.3),c:new THREE.Vector3(5.2,1.7,6.2)}:{t:new THREE.Vector3(0,3.2,0),c:new THREE.Vector3(24,15,28)};ctl.minDistance=on?1:10}});
const gaze=$('gaze');
cv.addEventListener('pointermove',e=>{gaze.style.left=e.clientX+'px';gaze.style.top=e.clientY+'px';gaze.style.opacity=tool==='note'?1:0});
cv.addEventListener('click',e=>{if(tool!=='note')return;const b=cv.getBoundingClientRect();m2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(m2,cam);
  const h=ray.intersectObjects(bld.children)[0];if(!h)return;pending=h.point.clone();$('addform').classList.add('on');$('aftxt').focus()});
$('afc').onclick=()=>{$('addform').classList.remove('on');pending=null};
$('afs').onclick=()=>{if(!pending)return;notes.push({p:pending,t:$('aftxt').value.slice(0,28),w:'You · reviewer',c:$('aftxt').value});$('addform').classList.remove('on');pending=null;sel=notes.length-1;list()};

function size(){const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const v=new THREE.Vector3();
(function loop(){requestAnimationFrame(loop);
  if(fly){ctl.target.lerp(fly.t,.08);cam.position.lerp(fly.c,.06);if(cam.position.distanceTo(fly.c)<.05)fly=null}
  ctl.update();r.render(sc,cam);
  const pins=$('pins').children,b=cv.getBoundingClientRect();
  notes.forEach((n,i)=>{v.copy(n.p).project(cam);const el=pins[i];if(!el)return;el.style.left=(b.left+(v.x+1)/2*b.width)+'px';el.style.top=(b.top+(1-v.y)/2*b.height+window.scrollY)+'px';el.style.display=v.z<1?'block':'none'})})();
})().catch(err => console.error('[plinth] 3D view could not load:', err));
