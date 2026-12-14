/* hearthline: original page script, moved out of the HTML unchanged. */
const $=id=>document.getElementById(id);
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{document.body.className=b.dataset.v==='both'?'':'only-'+b.dataset.v;document.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
let fs=1;document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{fs=Math.min(1.4,Math.max(.9,fs+ +b.dataset.z*.1));document.documentElement.style.setProperty('--fs',fs)});
document.getElementById('tasks').addEventListener('change',e=>e.target.closest('.task').classList.toggle('done',e.target.checked));
const tick=()=>{const d=new Date();$('clk').textContent=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});$('dte').textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})};tick();setInterval(tick,15000);
$('medbtn').onclick=e=>{const b=e.currentTarget;if(b.getAttribute('aria-pressed')==='true')return;b.setAttribute('aria-pressed','true');b.querySelector('span').textContent='Done. Thank you, Leila';
  const t=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});const ev=$('ev-med');ev.className='ev done new';ev.querySelector('b').textContent='Morning medicine taken';ev.querySelector('p').textContent=`Confirmed on tablet at ${t}. Bisoprolol 5 mg, Atorvastatin 20 mg`;
  $('medtxt').textContent='Taken · '+t;$('today-m').innerHTML='<span class="pill y" aria-label="taken">✓</span>'};
let hold,start;const help=$('help'),fill=$('fill');
const down=()=>{start=Date.now();hold=setInterval(()=>{const p=Math.min(1,(Date.now()-start)/2000);fill.style.width=p*100+'%';if(p>=1){clearInterval(hold);fill.style.width='0';help.querySelector('span').textContent='Help is coming';$('sos').classList.add('on');
  const li=document.createElement('li');li.className='ev flag new';li.innerHTML='<time>now</time><span class="dot"></span><div><b>Leila pressed Help</b><p>Calling Sami · Zohra notified</p></div>';$('tl').prepend(li)}},40)};
const up=()=>{clearInterval(hold);if(fill.style.width!=='0px')fill.style.width='0'};
help.addEventListener('pointerdown',down);['pointerup','pointerleave'].forEach(e=>help.addEventListener(e,up));
help.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)down()});help.addEventListener('keyup',up);
