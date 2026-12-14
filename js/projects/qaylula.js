/* qaylula: original page script, moved out of the HTML unchanged. */
const $=id=>document.getElementById(id);
document.querySelector('.stripes').innerHTML='<i></i>'.repeat(60);
const toast=m=>{const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',2600)};
// site map
const zones=[[20,20,300,170,'Tower core · L18–24'],[340,20,250,170,'Facade · east'],[610,20,170,170,'Crane yard'],[20,210,420,210,'Podium · slab pour'],[460,210,320,210,'Laydown + logistics']];
const shade=[[560,330,90,70,'Shade C'],[214,140,100,44,'Cool room B'],[700,220,70,60,'Gate 3']];
const workers=[];const rnd=(a,b)=>a+Math.random()*(b-a);
const crews=[['Crew 7','Facade, level 22','h',6,1],['Crew 3','Slab pour, podium','h',12,3],['Crew 11','Crane yard rigging','m',4,2],['Crew 2','Tower core, L19','m',9,0],['Crew 5','Logistics','l',8,4],['Crew 9','Tower core, L23','l',7,0]];
crews.forEach(c=>{const z=zones[c[4]];for(let i=0;i<c[3];i++)workers.push({r:i<2&&c[2]==='h'?'h':i<1&&c[2]==='m'?'m':c[2]==='h'?'m':'l',x:rnd(z[0]+20,z[0]+z[2]-20),y:rnd(z[1]+30,z[1]+z[3]-20)})});
let filt='all';
function drawSite(){let s=zones.map(z=>`<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" fill="#F2F2EE" stroke="#111" stroke-width="3"/><text x="${z[0]+10}" y="${z[1]+22}" font-family="Archivo" font-weight="800" font-size="14">${z[4].toUpperCase()}</text>`).join('');
  s+=shade.map(z=>`<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" fill="#0072CE"/><text x="${z[0]+6}" y="${z[1]+18}" fill="#fff" font-family="Archivo" font-weight="800" font-size="12">${z[4]}</text>`).join('');
  s+=workers.filter(w=>filt==='all'||w.r==='h').map(w=>w.r==='h'?`<polygon class="pulse" points="${w.x},${w.y-9} ${w.x+9},${w.y+7} ${w.x-9},${w.y+7}" fill="#E4002B" stroke="#111" stroke-width="1.5"/>`:w.r==='m'?`<rect x="${w.x-6}" y="${w.y-6}" width="12" height="12" fill="#FF8A00" stroke="#111" stroke-width="2"/>`:`<circle cx="${w.x}" cy="${w.y}" r="6" fill="#fff" stroke="#111" stroke-width="2"/>`).join('');
  $('site').innerHTML=s}
drawSite();
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filt=b.dataset.f;document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawSite()});
$('crews').innerHTML=crews.map(c=>{const hyd=c[2]==='h'?2:c[2]==='m'?4:6;return`<li class="crew"><span class="risk ${c[2]}" aria-label="${{h:'High',m:'Watch',l:'OK'}[c[2]]} risk">${{h:'!',m:'?',l:'✓'}[c[2]]}</span><div><b>${c[0]} · ${c[3]} workers</b><small>${c[1]} · on shift ${c[2]==='h'?'52':'38'} min</small><div class="meter" aria-label="Water checks ${hyd} of 6">${Array.from({length:6},(_,i)=>`<i class="${i<hyd?'f':''}"></i>`).join('')}</div></div><button class="btn ${c[2]==='h'?'k':''}" data-c="${c[0]}">${c[2]==='h'?'Send to shade':'Message'}</button></li>`}).join('');
$('crews').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)toast(`${b.dataset.c}: sent to Shade C, watches buzzing`)});
$('recall').onclick=()=>toast('All 214 workers recalled to shade. Supervisors notified.');
// forecast chart
const hrs=[6,7,8,9,10,11,12,13,14,15,16,17,18],v=[26,27.5,29,30.5,32,33,33.8,34.2,33.6,32.4,31,29.5,28];
const X=h=>60+(h-6)*55,Y=t=>200-(t-24)*16;
let f=`<rect x="${X(12.5)}" y="20" width="${X(15)-X(12.5)}" height="180" fill="#FFD400"/><text x="${X(12.5)+6}" y="36" font-family="Archivo" font-weight="800" font-size="12">NO WORK OUTSIDE</text>`;
[[29,'L3'],[31,'L4'],[33,'L5']].forEach(([t,l])=>{f+=`<line x1="60" x2="720" y1="${Y(t)}" y2="${Y(t)}" stroke="#111" stroke-dasharray="4 4"/><text x="724" y="${Y(t)+4}" font-family="Archivo Narrow" font-weight="700" font-size="12">${l}</text>`});
f+=`<polyline points="${hrs.map((h,i)=>X(h)+','+Y(v[i])).join(' ')}" fill="none" stroke="#111" stroke-width="4"/>`;
f+=hrs.map((h,i)=>`<circle cx="${X(h)}" cy="${Y(v[i])}" r="${h===10?8:4}" fill="${h===10?'#E4002B':'#111'}"/><text x="${X(h)}" y="222" text-anchor="middle" font-family="Archivo Narrow" font-weight="700" font-size="12">${String(h).padStart(2,'0')}</text>`).join('');
f+=`<text x="${X(10)+10}" y="${Y(32)-10}" font-family="Archivo" font-weight="900" font-size="13">NOW 32.4</text>`;
$('fc').innerHTML=f;
$('drink').onclick=e=>{e.currentTarget.textContent='✓ Logged';toast('Water logged for A. Khan, Crew 7')};
let s=2700;setInterval(()=>{s=s>0?s-1:2700;$('cd').textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`},1000);
