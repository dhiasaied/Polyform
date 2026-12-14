/* clausewise: original page script, moved out of the HTML unchanged. */
const $=id=>document.getElementById(id);
const C={c2:{t:'Auto-renewal for 36 months',l:'hi',lv:'High',conf:94,why:'You could be locked in until 2033. 180 days is longer than the 60–90 days common for small business service deals.',from:'36 months and renews automatically for further 36-month periods unless either party gives 180 days\' written notice',to:'24 months and renews for 12-month periods unless either party gives 60 days\' written notice'},
c3:{t:'Payment in 15 days',l:'md',lv:'Medium',conf:81,why:'Your own customers pay you in 45 days. Paying Atlas in 15 squeezes your cash.',from:'15 days',to:'30 days'},
c5:{t:'Liability capped at 1 month',l:'hi',lv:'High',conf:97,why:'Spoiled chilled goods are your main risk and they are excluded. One month of fees is about TND 9,500.',from:'the fees paid in the one (1) month before the claim',to:'the fees paid in the twelve (12) months before the claim, including the value of spoiled goods'},
c7:{t:'Early termination fee',l:'md',lv:'Medium',conf:76,why:'Six months applies even if Atlas misses its service levels. Tie it to a no-fault exit only.',from:'Client pays an early termination fee equal to six months of fees',to:'If Client ends this Agreement without cause, Client pays a fee equal to two months of fees'}};
const levels={c1:'lo',c2:'hi',c3:'md',c4:'lo',c5:'hi',c6:'lo',c7:'md',c8:'lo',c9:'lo',c10:'no'};
const titles=[...document.querySelectorAll('.cl h3')].map(h=>h.textContent);
$('ol').innerHTML=titles.map((t,i)=>`<li><button data-c="c${i+1}"><span class="shape ${levels['c'+(i+1)]}" aria-label="${{hi:'High risk',md:'Medium risk',lo:'Standard',no:'No analysis'}[levels['c'+(i+1)]]}"></span>${t}</button></li>`).join('');
function go(id){document.querySelectorAll('.cl').forEach(c=>c.classList.toggle('focus',c.id===id));$(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
  document.querySelectorAll('.ol button').forEach(b=>b.toggleAttribute('aria-current',b.dataset.c===id));const card=$('card-'+id);if(card)card.scrollIntoView({block:'nearest'})}
$('ol').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.c)});
$('doc').addEventListener('click',e=>{const m=e.target.closest('mark');if(m)go(m.dataset.k)});
function cards(){$('cards').innerHTML=Object.entries(C).map(([k,c])=>`<section class="card" id="card-${k}" style="margin-bottom:12px"><div class="hd"><span class="shape ${c.l}"></span><span class="lvl" style="color:var(--${c.l})">${c.lv} risk</span><span class="conf">Clause ${k.slice(1)} · ${c.conf}% sure</span></div><h3>${c.t}</h3><div class="why"><b>Why it matters.</b> ${c.why}</div>${c.done?`<p style="color:var(--ins);font-weight:600">✓ Change proposed to Atlas</p>`:`<div class="sugg"><small style="font:600 11px 'Schibsted Grotesk';color:var(--cobalt);text-transform:uppercase;letter-spacing:.06em">Suggested wording</small><br>${c.to}</div><div class="acts"><button class="btn sm pri" data-a="${k}">Propose change</button><button class="btn sm" data-x="${k}">Edit</button><button class="btn sm" data-g="${k}">Show in contract</button></div>`}</section>`).join('')}
cards();
$('cards').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.g)go(b.dataset.g);
  if(b.dataset.a){const k=b.dataset.a,c=C[k],m=document.querySelector(`mark[data-k=${k}]`);m.outerHTML=`<del>${c.from}</del> <ins>${c.to}</ins><span class="anchor">You</span>`;c.done=true;cards();
    if(c.l==='hi')$('n-hi').textContent=Object.values(C).filter(x=>x.l==='hi'&&!x.done).length;go(k)}
  if(b.dataset.x){const s=b.closest('.card').querySelector('.sugg');s.contentEditable=true;s.focus()}});
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{$('doc').classList.toggle('view-clean',b.dataset.m==='clean');document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('reply').onsubmit=e=>{e.preventDefault();const i=e.target.querySelector('input');if(!i.value.trim())return;const d=document.createElement('div');d.className='msg';d.innerHTML=`<span class="av" style="background:#2346D8">YN</span><div><p></p><small>You · now</small></div>`;d.querySelector('p').textContent=i.value;$('thread').append(d);i.value=''};
// signing
const dlg=$('dlg'),pad=$('pad'),ctx=pad.getContext('2d');let draw=false;
$('signbtn').onclick=()=>{const open=Object.values(C).filter(c=>!c.done).length;$('dlg-p').textContent=open?`${open} flagged clause${open>1?'s are':' is'} still open. You can sign anyway, or resolve them first. Draw your signature below.`:'All flagged clauses are resolved. Draw your signature below.';ctx.clearRect(0,0,400,120);dlg.showModal()};
$('dlgc').onclick=()=>dlg.close();$('dlgs').onclick=()=>{dlg.close();document.querySelectorAll('.pipe span')[3].className='d';document.querySelectorAll('.pipe span')[3].querySelector('i').textContent='✓';document.querySelectorAll('.pipe span')[2].className='d'};
const pos=e=>{const r=pad.getBoundingClientRect();return[(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*120/r.height]};
pad.onpointerdown=e=>{draw=true;ctx.beginPath();ctx.moveTo(...pos(e));ctx.lineWidth=2.2;ctx.lineCap='round';ctx.strokeStyle='#14171F'};
pad.onpointermove=e=>{if(!draw)return;ctx.lineTo(...pos(e));ctx.stroke()};onpointerup=()=>draw=false;
