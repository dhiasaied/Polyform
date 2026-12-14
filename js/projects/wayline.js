/* wayline: original page script.
 * It was an inline ES module; it now runs as a classic script that loads
 * three.js with dynamic import() (resolved by the page's import map), so the
 * page also works from file://. The code below is otherwise unchanged. */
(async () => {
'use strict';
const THREE = await import('three');
const $=id=>document.getElementById(id);
// battery segments
$('bar').innerHTML=Array.from({length:20},(_,i)=>`<i class="${i<12?'':'off'}"></i>`).join('');
// stops
const stops=[['Tunis · now','Departed 11:40',58,null,0],['Enfidha Hub','⚡ Charge 18 min to 80%',22,[15,30],1],['Sfax · El Ain','Arrive 13:52',41,[32,49],0]];
$('stops').innerHTML=stops.map(s=>`<li class="stop ${s[4]?'chg':''}"><span class="pin"></span><div><b>${s[0]}</b><small>${s[1]}</small>${s[3]?`<div class="conf" aria-label="Arrival charge likely ${s[3][0]} to ${s[3][1]} percent"><i style="left:${s[3][0]}%;width:${s[3][1]-s[3][0]}%"></i><u style="left:${s[2]}%"></u></div>`:''}</div><span class="soc">${s[2]}%</span></li>`).join('');
// toggles
document.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{document.documentElement.dataset.theme=b.dataset.th;document.querySelectorAll('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b));theme()});
document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{$('dash').classList.toggle('parked',b.dataset.st==='park');document.querySelectorAll('[data-st]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
let tmp=21.5;document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{tmp=Math.min(28,Math.max(16,tmp+ +b.dataset.d*.5));$('tmp').textContent=tmp.toFixed(1)+'°'});
document.querySelectorAll('.dk:not(.temp)').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.classList.toggle('on',on)}));
const lines=['"Find a quieter charger with a café"','Found: Enfidha Hub, 4 of 6 free, café on site','"Set cabin to 22 degrees"','Cabin set to 22°'];let li=0;
$('mic').addEventListener('click',()=>{li=(li+1)%lines.length;$('vt').textContent=lines[li]});
setInterval(()=>{li=(li+1)%lines.length;$('vt').textContent=lines[li]},4200);
let pc=64;setInterval(()=>{if(!$('dash').classList.contains('parked'))return;pc=pc>=80?64:pc+1;$('pbig').textContent=pc+'%';$('pbar').style.width=pc+'%'},700);

// --- 3D route ---
const cv=$('route');const r=new THREE.WebGLRenderer({canvas:cv,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene();const cam=new THREE.PerspectiveCamera(45,1,.1,500);
const hemi=new THREE.HemisphereLight('#fff','#888',2);sc.add(hemi);const dl=new THREE.DirectionalLight('#fff',1.6);dl.position.set(20,40,10);sc.add(dl);
const Lm=c=>new THREE.MeshLambertMaterial({color:c,flatShading:true});
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(400,400),Lm('#E1DED7'));gnd.rotation.x=-Math.PI/2;sc.add(gnd);
// low hills
const hills=[];for(let i=0;i<60;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(3+Math.random()*6,1+Math.random()*4,5),Lm('#CFCBC2'));const a=Math.random()*Math.PI*2,d=14+Math.random()*90;h.position.set(Math.cos(a)*d,0,Math.sin(a)*d-40);sc.add(h);hills.push(h)}
// sea strip
const sea=new THREE.Mesh(new THREE.PlaneGeometry(60,400),Lm('#B8C7CC'));sea.rotation.x=-Math.PI/2;sea.position.set(70,.02,-60);sc.add(sea);
// route curve
const pts=[[0,0,20],[-4,0,0],[2,0,-25],[10,0,-50],[8,0,-80],[16,0,-110],[22,0,-140]].map(p=>new THREE.Vector3(...p));
const curve=new THREE.CatmullRomCurve3(pts);
const routeM=Lm('#2A2A28');const route=new THREE.Mesh(new THREE.TubeGeometry(curve,200,.9,6,false),routeM);sc.add(route);
const done=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve.getPoints(40).slice(0,7)),40,1.0,6,false),Lm('#FF5A1F'));sc.add(done);
// stops
const pinM=Lm('#FF5A1F');const ends=[.42,1];ends.forEach((u,i)=>{const p=curve.getPointAt(u);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,5,6),Lm('#2A2A28'));pole.position.set(p.x,2.5,p.z);sc.add(pole);
  const head=i===0?new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,2.6),pinM):new THREE.Mesh(new THREE.SphereGeometry(1.6,10,8),Lm('#3F8F5A'));head.position.set(p.x,6,p.z);sc.add(head)});
// car
const car=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(2,1,4),Lm('#FF5A1F'));body.position.y=.9;car.add(body);const cab=new THREE.Mesh(new THREE.BoxGeometry(1.7,.7,2),Lm('#1A1A18'));cab.position.set(0,1.7,-.2);car.add(cab);sc.add(car);
function theme(){const n=document.documentElement.dataset.theme==='night';sc.background=new THREE.Color(n?'#22221F':'#E1DED7');gnd.material.color.set(n?'#22221F':'#E1DED7');hills.forEach(h=>h.material.color.set(n?'#2E2E2B':'#CFCBC2'));routeM.color.set(n?'#ECEAE4':'#2A2A28');sea.material.color.set(n?'#1F2A2E':'#B8C7CC');hemi.intensity=n?1.1:2}
theme();
function size(){const b=cv.parentElement.getBoundingClientRect();r.setSize(b.width,b.height,false);cam.aspect=b.width/b.height;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let u=.06,s=94;
(function loop(){requestAnimationFrame(loop);if(!reduce)u+=.00025;if(u>.41)u=.06;
  const p=curve.getPointAt(u),tng=curve.getTangentAt(u);car.position.copy(p);car.lookAt(p.clone().add(tng));
  const back=p.clone().sub(tng.clone().multiplyScalar(22));cam.position.set(back.x,18,back.z);cam.lookAt(p.x+tng.x*20,0,p.z+tng.z*20);
  if(!reduce&&Math.random()<.03){s=Math.round(Math.min(110,Math.max(86,s+(Math.random()-.5)*4)));$('spd').textContent=s}
  r.render(sc,cam)})();
})().catch(err => console.error('[wayline] 3D view could not load:', err));
