/* mendwell: original page script, moved out of the HTML unchanged. */
const $=id=>document.getElementById(id);
const hit=new Set();let shots=0,safe=null,step=0;
const parts=[['fb','Front bumper','M60 20h140v26H60z'],['hood','Hood','M66 48h128v70H66z'],['ws','Windscreen','M72 120h116l-10 34H82z'],['roof','Roof','M82 156h96v80H82z'],['fl','Front-left door','M30 120h36v70H30z'],['fr','Front-right door','M194 120h36v70h-36z'],['rl','Rear-left door','M30 192h36v70H30z'],['rr','Rear-right door','M194 192h36v70h-36z'],['trunk','Trunk','M70 238h120v56H70z'],['rb','Rear bumper','M60 296h140v26H60z'],['hl','Left headlight','M36 20h22v26H36z'],['hr','Right headlight','M202 20h22v26h-22z']];
const steps=[
 {t:'Are you and everyone else safe?',r:()=>`<h2>First, are you and everyone else safe?</h2><p class="lead">Take a breath. Nothing here is urgent except people.</p>
  <button class="choice" data-safe="1" aria-pressed="${safe===1}"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" fill="none" stroke="#5A4FCF" stroke-width="3"/></svg></span><span>Yes, everyone is OK<small>We'll take care of the car together</small></span></button>
  <button class="choice sos" data-safe="0"><span class="ic" style="background:#FCE4E4"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 3h5l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v5a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2z" fill="#C62828"/></svg></span><span>Someone is hurt<small>Calls emergency services (190) now</small></span></button>
  <div class="breathe"><i aria-hidden="true"></i>If you're shaken, breathe with the circle. Your answers are saved as you go.</div>`,ok:()=>safe===1},
 {t:'Where and when',r:()=>`<h2>Where did it happen?</h2><p class="lead">We filled this in from your phone. Change it if it's wrong.</p>
  <div class="map"><svg viewBox="0 0 360 150" aria-hidden="true"><path d="M0 95h360M180 0v150M0 40l360 30" stroke="#fff" stroke-width="14"/><circle cx="182" cy="88" r="12" fill="#5A4FCF"/><circle cx="182" cy="88" r="26" fill="none" stroke="#5A4FCF" stroke-width="2"/></svg></div>
  <div class="info"><div class="r"><span>Place</span><b>Av. Habib Bourguiba × Rue de Marseille, Tunis</b></div><div class="r"><span>Time</span><b>Today, 17:12</b></div><div class="r"><span>Your car</span><b>Kia Picanto · 214 TU 8812</b></div><div class="r"><span>Cover</span><b style="color:var(--ok)">Comprehensive ✓</b></div></div>`,ok:()=>true},
 {t:'Damage',r:()=>`<h2>Tap where your car is damaged</h2><p class="lead">Rough is fine. The photos will show the detail.</p>
  <div class="car-wrap"><svg viewBox="0 0 260 340" role="group" aria-label="Car seen from above, front at the top">${parts.map(p=>`<path class="part ${hit.has(p[0])?'hit':''}" d="${p[2]}" data-p="${p[0]}" tabindex="0" role="checkbox" aria-checked="${hit.has(p[0])}" aria-label="${p[1]}"/>`).join('')}<text x="130" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#5E5A7A">FRONT</text></svg></div>
  <div class="tags" id="tags">${[...hit].map(h=>`<span>${parts.find(p=>p[0]===h)[1]}</span>`).join('')||'<span style="background:var(--line)">Nothing selected yet</span>'}</div>`,ok:()=>hit.size>0},
 {t:'Photos',r:()=>`<h2>Four photos, guided</h2><p class="lead">Fit the corner inside the frame. We'll tell you if it's too dark or blurry.</p>
  <div class="cam"><div class="tip"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2E9E6A"/><path d="m7 12 3 3 7-7" stroke="#fff" stroke-width="2.5" fill="none"/></svg>${['Step back 2 metres. Front-left corner in frame.','Now the damage close up, about 50 cm away.','The whole front, straight on.','The other car\'s number plate.'][Math.min(shots,3)]}</div><div class="frame"></div><svg class="ghost" width="200" height="120" viewBox="0 0 200 120" aria-hidden="true"><path d="M20 90 40 50h110l30 40v20H20z" fill="none" stroke="#fff" stroke-width="3"/><circle cx="55" cy="108" r="12" fill="none" stroke="#fff" stroke-width="3"/><circle cx="150" cy="108" r="12" fill="none" stroke="#fff" stroke-width="3"/></svg><button class="shutter" id="shutter" aria-label="Take photo"></button></div>
  <div class="shots">${['Corner','Close-up','Front','Other plate'].map((s,i)=>`<div class="shot ${i<shots?'ok':''}">${i<shots?'✓ ':''}${s}</div>`).join('')}</div>`,ok:()=>shots>=4},
 {t:'Other driver',r:()=>`<h2>The other driver</h2><p class="lead">We read the plate from your photo. Just check the rest.</p>
  <div class="plate" aria-label="Plate 187 TU 4410">187 <small style="font-size:13px">تونس</small> 4410</div>
  <div class="info"><div class="r"><span>Insurer</span><b>Found · policy active</b></div></div>
  <div class="field"><label for="on">Their name</label><input id="on" value="Mehdi Trabelsi" autocomplete="off"></div>
  <div class="field"><label for="op">Their phone (optional)</label><input id="op" inputmode="tel" placeholder="+216"></div>`,ok:()=>true},
 {t:'Review',r:()=>`<h2>Check and send</h2><p class="lead">You can still change anything.</p>
  <div class="info"><div class="r"><span>Everyone safe</span><b>Yes</b></div><div class="r"><span>Where</span><b>Tunis centre, 17:12</b></div><div class="r"><span>Damage</span><b>${[...hit].map(h=>parts.find(p=>p[0]===h)[1]).join(', ')}</b></div><div class="r"><span>Photos</span><b>4 of 4, all clear</b></div><div class="r"><span>Other driver</span><b>187 TU 4410</b></div></div>
  <div class="breathe" style="color:var(--ink)"><i aria-hidden="true" style="animation:none;background:var(--vio-soft);border-color:var(--vio)"></i>Your adjuster will contact you by 11:00 tomorrow. You don't need to call anyone.</div>`,ok:()=>true},
 {t:'Sent',r:()=>`<div class="done-hero"><div class="check"><svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="#fff" stroke-width="3"/></svg></div><h2>Done. You can go home.</h2><p class="lead">Claim MW-48213 is with Nadia, your adjuster. We'll message you at each step.</p></div>
  <div class="info"><div class="r"><span>Need a tow?</span><b style="color:var(--vio)">Book one →</b></div><div class="r"><span>Courtesy car</span><b>Included in your cover</b></div></div>`,ok:()=>true}];
function render(){const s=steps[step];$('body').innerHTML=s.r();$('dots').innerHTML=steps.slice(0,6).map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('');
  $('pt').textContent=step<6?`Step ${step+1} of 6 · about ${Math.max(1,6-step)} min`:'Claim sent';$('next').textContent=step===5?'Send claim':step===6?'Start over':'Continue';
  $('next').disabled=!s.ok();$('back').style.visibility=step>0&&step<6?'visible':'hidden';bind()}
function bind(){document.querySelectorAll('[data-safe]').forEach(b=>b.onclick=()=>{if(b.dataset.safe==='0'){b.querySelector('small').textContent='Calling 190… stay on the line';return}safe=1;render()});
  document.querySelectorAll('.part').forEach(p=>{const t=()=>{const k=p.dataset.p;hit.has(k)?hit.delete(k):hit.add(k);render();const n=document.querySelector(`[data-p=${k}]`);n&&n.focus()};p.onclick=t;p.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();t()}}});
  const sh=$('shutter');if(sh)sh.onclick=()=>{shots=Math.min(4,shots+1);render()}}
$('next').onclick=()=>{if(step===6){step=0;hit.clear();shots=0;safe=null}else step++;render()};
$('back').onclick=()=>{if(step>0){step--;render()}};
$('pause').onclick=e=>{e.target.textContent='Saved ✓';setTimeout(()=>e.target.textContent='Finish later',1800)};
render();
