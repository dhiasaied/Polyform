/* saqia: original page script.
 * It was an inline ES module; it now runs as a classic script that loads
 * three.js with dynamic import() (resolved by the page's import map), so the
 * page also works from file://. The code below is otherwise unchanged. */
(async () => {
'use strict';
const THREE = await import('three');
const EN={name:"Saqia",tag:"An offline irrigation planner for small farms",offline:"Offline · last sync 05:40",q:"Water today?",min:" minutes",p1:"Plot 1 · young olives",p2:"Plot 2 · old olive grove",p3:"Plot 3 · almonds",p4:"Plot 4 · vegetables",start:"Start watering",rain:"Rain · postpone",listen:"Hear the advice",week:"Water this week",t1:"Today",t2:"My land",t3:"Well",t4:"Co-op",
farmh:"Soil moisture · Am Hédi's farm, Kairouan",sensors:"3 sensors · hourly reading",wet:"Wet",okk:"Enough",dryy:"Dry",coop:"Ouslatia co-op · shared quota",limit:"Quota: 62% used",wellh:"Shared well",wellp:"Level is low. Evening watering for all members this week.",smsx:"SMS: \"P2 40m morning. Rain Thu\"",
f1:"Hédi · 4 plots",f1s:"Olives · drip",f2:"Fatma · 2 plots",f2s:"Date palms · no smartphone",f3:"Mohamed · 3 plots",f3s:"Olives & almonds",ok:"Within quota",over:"+12% over quota",stop:"Stop",running:"Watering… ",dn:"Done for today",d:["Sat","Sun","Mon","Tue","Wed","Thu","Fri"]};
const AR={};document.querySelectorAll('[data-t]').forEach(e=>AR[e.dataset.t]=e.textContent);
Object.assign(AR,{p1:"القطعة 1 · زيتون صغير",p2:"القطعة 2 · الزيتون الكبير",p3:"القطعة 3 · لوز",p4:"القطعة 4 · خضر",stop:"أوقف",running:"جارٍ الري… ",dn:"انتهى ري اليوم",d:["سبت","أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة"]});
let L=AR,lang='ar';
const plots=[{k:'p1',m:.55,min:20,c:'#6E8C4A'},{k:'p2',m:.18,min:40,c:'#C9A227'},{k:'p3',m:.85,min:0,c:'#1F5673'},{k:'p4',m:.4,min:25,c:'#6E8C4A'}];
let sel=1;
const water=[2,3,0,2,3,0,1]; // drops per day
function week(){document.getElementById('week').innerHTML=water.map((w,i)=>`<div class="day ${i===3?'today':''}" role="listitem" aria-label="${L.d[i]}: ${w} of 3">${L.d[i]}<div class="drops">${[0,1,2].map(j=>`<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M6 1C3 6 1 8 1 10a5 5 0 0 0 10 0c0-2-2-4-5-9z" fill="${j<w?(i===3?'#EFE4CF':'#1F5673'):'none'}" stroke="${i===3?'#EFE4CF':'#1E1A14'}" stroke-width="1.5"/></svg>`).join('')}</div></div>`).join('')}
function plotsUI(){document.getElementById('plots').innerHTML=plots.map((p,i)=>`<button aria-pressed="${i===sel}" data-i="${i}"><i class="m" style="background:${p.c}"></i>${L[p.k]}</button>`).join('')}
function decide(){const p=plots[sel];document.getElementById('mins').textContent=p.min;document.getElementById('plotname').textContent=L[p.k]}
function apply(){document.querySelectorAll('[data-t]').forEach(e=>{const v=L[e.dataset.t];if(typeof v==='string')e.textContent=v});week();plotsUI();decide()}
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;L=lang==='ar'?AR:EN;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('.lang button').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()});
document.getElementById('plots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.i;plotsUI();decide();focusPlot()});
let timer=null;
document.getElementById('start').addEventListener('click',e=>{const btn=e.currentTarget,span=btn.querySelector('span');
  if(timer){clearInterval(timer);timer=null;btn.classList.remove('done');span.textContent=L.start;return}
  let left=plots[sel].min;btn.classList.add('done');span.textContent=L.stop;
  timer=setInterval(()=>{left-=5;plots[sel].m=Math.min(.85,plots[sel].m+.08);recolor();document.getElementById('mins').textContent=Math.max(left,0);
    if(left<=0){clearInterval(timer);timer=null;btn.classList.remove('done');span.textContent=L.dn;plots[sel].min=0;plots[sel].c='#1F5673';plotsUI()}},600)});
document.getElementById('vbtn').addEventListener('click',()=>{const v=document.getElementById('voice');v.classList.add('talk');
  const txt=lang==='ar'?`اسقِ ${L[plots[sel].k]} ${plots[sel].min} دقيقة اليوم صباحًا`:`Water ${L[plots[sel].k]} for ${plots[sel].min} minutes this morning`;
  if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(txt);u.lang=lang==='ar'?'ar-TN':'en-GB';u.onend=()=>v.classList.remove('talk');speechSynthesis.speak(u);setTimeout(()=>v.classList.remove('talk'),5000)}else setTimeout(()=>v.classList.remove('talk'),2500)});
apply();

// ---- 3D farm ----
const cv=document.getElementById('farm');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene();sc.background=new THREE.Color('#F4ECDD');
const cam=new THREE.PerspectiveCamera(36,1,.1,200);cam.position.set(0,20,24);cam.lookAt(0,0,0);
sc.add(new THREE.HemisphereLight('#FFF7E6','#B49A6A',2));const s=new THREE.DirectionalLight('#FFFFFF',2);s.position.set(-8,14,6);sc.add(s);
const L3=c=>new THREE.MeshLambertMaterial({color:c,flatShading:true});
const ground=new THREE.Mesh(new THREE.BoxGeometry(30,1,22),L3('#D9C49C'));ground.position.y=-.6;sc.add(ground);
const colFor=m=>m>.7?'#1F5673':m>.35?'#6E8C4A':'#C9A227';
const pos=[[-6.5,-4.5],[6.5,-4.5],[-6.5,5],[6.5,5]];
const tiles=[],groups=[];
plots.forEach((p,i)=>{const g=new THREE.Group();g.position.set(pos[i][0],0,pos[i][1]);sc.add(g);groups.push(g);
  const t=new THREE.Mesh(new THREE.BoxGeometry(11.5,.4,8.2),L3(colFor(p.m)));t.position.y=-.1;g.add(t);tiles.push(t);
  // furrows
  for(let k=-3;k<=3;k++){const f=new THREE.Mesh(new THREE.BoxGeometry(11,.08,.12),L3('#1E1A14'));f.position.set(0,.12,k*1.1);g.add(f)}
  // trees / crops
  const n=i===3?0:6;
  for(let a=0;a<n;a++){const x=-4+(a%3)*4,z=a<3?-2:2;const tr=new THREE.Mesh(new THREE.CylinderGeometry(.18,.26,1.2,6),L3('#6B4A2B'));tr.position.set(x,.7,z);g.add(tr);
    const c=new THREE.Mesh(new THREE.IcosahedronGeometry(i===0?.8:1.15,0),L3(i===2?'#7E9A5A':'#4F6B2D'));c.position.set(x,1.8,z);g.add(c)}
  if(i===3)for(let a=0;a<18;a++){const v=new THREE.Mesh(new THREE.ConeGeometry(.25,.6,5),L3('#4F6B2D'));v.position.set(-4.5+(a%6)*1.8,.4,-2.2+Math.floor(a/6)*2.2);g.add(v)}
});
// well + pipe
const well=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,1.4,10),L3('#A0522D'));well.position.set(0,.3,0);sc.add(well);
const wtr=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.1,10),L3('#1F5673'));wtr.position.set(0,1.02,0);sc.add(wtr);
const pipeM=L3('#1E1A14');[[0,0,-4.5,12.5,'x'],[0,0,5,12.5,'x'],[0,0,0,9.5,'z']].forEach(([x,y,z,len,ax])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(ax==='x'?len:.18,.18,ax==='z'?len:.18),pipeM);p.position.set(x,.15,z);sc.add(p)});
// marker for selected
const mk=new THREE.Mesh(new THREE.ConeGeometry(.7,1.4,4),L3('#A0522D'));mk.rotation.x=Math.PI;sc.add(mk);
// water particles (drops)
const drops=[];for(let d=0;d<40;d++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.12,0),L3('#1F5673'));m.visible=false;sc.add(m);drops.push(m)}
function recolor(){plots.forEach((p,i)=>tiles[i].material.color.set(colFor(p.m)))}
function focusPlot(){}
function size(){const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;const k=cam.aspect<1?1.7:cam.aspect<1.6?1.35:1.1;cam.position.set(0,20*k,24*k);cam.lookAt(0,0,1);cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let t=0;
(function loop(){requestAnimationFrame(loop);t+=.016;const g=groups[sel];mk.position.set(g.position.x,4.2+(reduce?0:Math.sin(t*3)*.3),g.position.z);mk.rotation.y+=reduce?0:.02;
  drops.forEach((d,i)=>{d.visible=!!timer;if(timer){const ph=(t*1.5+i/40)%1;d.position.set(g.position.x-5+(i%10)*1.1,.2+ (1-ph)*1.2,g.position.z-3+Math.floor(i/10)*2)}});
  r.render(sc,cam)})();
})().catch(err => console.error('[saqia] 3D view could not load:', err));
