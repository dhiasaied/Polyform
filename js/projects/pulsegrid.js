/* pulsegrid: original page script.
 * It was an inline ES module; it now runs as a classic script that loads
 * three.js with dynamic import() (resolved by the page's import map), so the
 * page also works from file://. The code below is otherwise unchanged. */
(async () => {
'use strict';
const THREE = await import('three');
const C={free:'#1A9E8F',occ:'#8EA3B8',pend:'#E3A21A',crit:'#D64545',clean:'#3B6FD8'};
const LBL={free:'Free',occ:'Occupied',pend:'Discharge pending',crit:'High risk',clean:'Cleaning'};
const SYM={free:'F',occ:'O',pend:'D',crit:'!',clean:'C'};
const names=['J. Alvarez','M. Chen','S. Haddad','P. Nowak','A. Diallo','K. Sato','L. Rossi','T. Brennan','E. Kowal','R. Singh','N. Petrov','F. Amari','D. Moreau','G. Lind','H. Park','I. Varga'];
const statuses='occ occ pend occ crit occ pend occ free occ occ crit occ pend occ occ occ clean occ pend occ free occ occ occ pend occ clean occ occ free occ'.split(' ');
const beds=statuses.map((s,i)=>({id:String(i+1).padStart(2,'0'),s,acuity:1+((i*7)%4),name:s==='free'||s==='clean'?null:names[i%names.length],dx:['NSTEMI','Heart failure','AF, rate control','Post-PCI','Syncope workup','Valve, pre-op'][i%6],nurse:['RO','KM','JT','AB'][i%4],los:1+(i*3)%9}));
document.getElementById('legend').innerHTML=Object.keys(C).map(k=>`<span><i class="sym" style="background:${C[k]}">${SYM[k]}</i>${LBL[k]}</span>`).join('');

// queue
const q=[[7,'L. Rossi','Post-PCI · day 3',92,'11:30',['Pharmacy']],[3,'S. Haddad','AF, rate control',86,'12:15',[]],[14,'D. Moreau','Heart failure',71,'13:40',['Echo report']],[20,'K. Sato','Syncope workup',64,'14:00',['Transport']],[26,'A. Diallo','NSTEMI · day 4',48,'16:30',['Consultant sign-off']],[30,'P. Nowak','Valve, pre-op',22,'Tomorrow',[]]];
document.getElementById('queue').innerHTML=q.map(r=>`<li><span class="bed">${String(r[0]).padStart(2,'0')}</span><div><div class="who">${r[1]}</div><div class="why">${r[2]}</div>${r[5].map(b=>`<span class="blk">⏸ ${b}</span>`).join('')}<div class="prob" aria-label="Discharge likelihood ${r[3]} percent"><div class="t"><i style="width:${r[3]}%;background:${r[3]>70?'var(--free)':r[3]>40?'var(--pend)':'var(--occ)'}"></i></div><b>${r[3]}%</b></div></div><div class="eta">${r[4]}<small>ready by</small></div></li>`).join('');

// transfers
const tr=[['A. Moreau','Emergency','Telemetry','hi','48 min'],['B. Osei','Cath lab','Post-procedure','hi','22 min'],['C. Lindqvist','ICU step-down','Telemetry','md','1h 35m'],['V. Ruiz','Emergency','Standard','lo','12 min']];
const tb=document.getElementById('transfers');
tb.innerHTML=tr.map((r,i)=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><span class="tag ${r[3]}">${{hi:'High',md:'Medium',lo:'Low'}[r[3]]}</span></td><td class="mono">${r[4]}</td><td><button class="btn sm pri" data-i="${i}">Assign bed</button></td></tr>`).join('');
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',2600)};
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const free=beds.find(x=>x.s==='free');if(!free){toast('No free bed. Check the discharge queue.');return}
  free.s='occ';free.name=tr[b.dataset.i][0];paint();b.closest('tr').remove();document.getElementById('t-count').textContent=tb.children.length;
  document.getElementById('k-free').textContent=beds.filter(x=>x.s==='free').length;toast(`${free.name} assigned to bed ${free.id}`)});

// clock
const ck=()=>{const d=new Date();document.getElementById('clock').textContent=d.toTimeString().slice(0,5)};ck();setInterval(ck,10000);
document.getElementById('wall').addEventListener('click',e=>{const on=document.body.classList.toggle('wall');e.currentTarget.setAttribute('aria-pressed',on);setTimeout(resize,30)});

// --- 3D floor ---
const canvas=document.getElementById('map');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();scene.background=new THREE.Color('#F7F9FB');
const cam=new THREE.OrthographicCamera(-10,10,10,-10,0.1,200);
cam.position.set(22,24,22);cam.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight('#ffffff','#C9D3DD',2.2));
const sun=new THREE.DirectionalLight('#ffffff',1.4);sun.position.set(10,20,6);scene.add(sun);
const M=c=>new THREE.MeshLambertMaterial({color:c});
// floor + corridor
const floor=new THREE.Mesh(new THREE.BoxGeometry(34,.3,16),M('#E3E8ED'));floor.position.y=-.15;scene.add(floor);
const corr=new THREE.Mesh(new THREE.BoxGeometry(34,.02,3.2),M('#FFFFFF'));corr.position.y=.01;scene.add(corr);
// nurse station
const ns=new THREE.Mesh(new THREE.BoxGeometry(4,1,1.6),M('#0F2A44'));ns.position.set(0,.5,0);scene.add(ns);
const wallM=M('#C3CDD7');
const bedMeshes=[];
const geoBed=new THREE.BoxGeometry(1.1,.55,2), geoPil=new THREE.BoxGeometry(.9,.18,.45);
beds.forEach((b,i)=>{
  const side=i<16?-1:1, idx=i%16, room=Math.floor(idx/2), pos=idx%2;
  const x=-15+room*4+ (pos?1.0:-1.0) +0.4, z=side*5.2;
  const g=new THREE.Group();g.position.set(x,0,z);
  const m=new THREE.Mesh(geoBed,M(C[b.s]));m.position.y=.4;m.userData.bed=b;g.add(m);
  const p=new THREE.Mesh(geoPil,M('#FFFFFF'));p.position.set(0,.76,side*.7);g.add(p);
  scene.add(g);bedMeshes.push(m);b.mesh=m;
  if(pos===0){ // room walls
    const w1=new THREE.Mesh(new THREE.BoxGeometry(.12,1.2,4.8),wallM);w1.position.set(-15+room*4-1.6,.6,side*5.4);scene.add(w1);
    const back=new THREE.Mesh(new THREE.BoxGeometry(4,1.2,.12),wallM);back.position.set(-15+room*4+.4,.6,side*7.8);scene.add(back);
  }
});
let by='status';
const acCol=['#DCE7F2','#9FB9D3','#4F7AA6','#0F2A44'];
function paint(){bedMeshes.forEach(m=>{const b=m.userData.bed;m.material.color.set(by==='status'?C[b.s]:acCol[b.acuity-1])});
  document.getElementById('legend').innerHTML=by==='status'?Object.keys(C).map(k=>`<span><i class="sym" style="background:${C[k]}">${SYM[k]}</i>${LBL[k]}</span>`).join(''):acCol.map((c,i)=>`<span><i class="sym" style="background:${c};color:${i<2?'#0F2A44':'#fff'}">${i+1}</i>Acuity ${i+1}</span>`).join('')}
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;by=b.dataset.by;document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});

function resize(){const r=canvas.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);const a=r.width/r.height,h=r.width<600?14:11;cam.left=-h*a;cam.right=h*a;cam.top=h;cam.bottom=-h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),tip=document.getElementById('tip'),det=document.getElementById('detail');
let hover=null;
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,cam);
  const h=ray.intersectObjects(bedMeshes)[0];
  if(hover&&hover!==h?.object)hover.scale.set(1,1,1);
  if(h){hover=h.object;hover.scale.set(1.08,1.3,1.08);const b=h.object.userData.bed;tip.style.display='block';tip.style.left=(e.clientX-r.left)+'px';tip.style.top=(e.clientY-r.top)+'px';tip.innerHTML=`<b>Bed ${b.id}</b> · ${LBL[b.s]}${b.name?' · '+b.name:''}`;canvas.style.cursor='pointer'}
  else{hover=null;tip.style.display='none';canvas.style.cursor='default'}});
canvas.addEventListener('pointerleave',()=>{tip.style.display='none'});
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,cam);
  const hit=ray.intersectObjects(bedMeshes)[0];if(!hit)return;const b=hit.object.userData.bed;det.classList.add('on');
  det.innerHTML=`<button class="close" aria-label="Close">×</button><h3>Bed ${b.id}</h3><span class="tag ${b.s==='crit'?'hi':b.s==='pend'?'md':'lo'}">${LBL[b.s]}</span>
  <dl>${b.name?`<dt>Patient</dt><dd>${b.name}</dd><dt>Reason</dt><dd>${b.dx}</dd><dt>Length of stay</dt><dd>${b.los} days</dd>`:'<dt>Patient</dt><dd>None</dd>'}<dt>Nurse</dt><dd>${b.nurse}</dd><dt>Acuity</dt><dd>${b.acuity} of 4</dd></dl>
  <div style="display:flex;gap:8px">${b.s==='free'?'<button class="btn pri sm">Assign admit</button>':b.s==='clean'?'<button class="btn pri sm" id="mk">Mark clean</button>':'<button class="btn pri sm">Open chart</button><button class="btn sm">Start discharge</button>'}</div>`;
  det.querySelector('.close').onclick=()=>det.classList.remove('on');
  const mk=det.querySelector('#mk');if(mk)mk.onclick=()=>{b.s='free';paint();document.getElementById('k-free').textContent=beds.filter(x=>x.s==='free').length;det.classList.remove('on');toast(`Bed ${b.id} is ready`)};});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=0;
(function loop(){requestAnimationFrame(loop);t+=.03;
  if(!reduce)bedMeshes.forEach(m=>{if(m.userData.bed.s==='crit'&&m!==hover)m.position.y=.4+Math.abs(Math.sin(t*2))*.18});
  renderer.render(scene,cam)})();
})().catch(err => console.error('[pulsegrid] 3D view could not load:', err));
