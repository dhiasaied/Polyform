/* qirsh: original page script, moved out of the HTML unchanged. */
const R={USD:3.09,EUR:3.38};
const f3=n=>n.toLocaleString('en-US',{minimumFractionDigits:3,maximumFractionDigits:3}),f2=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const $=id=>document.getElementById(id);
function calc(){const v=parseFloat($('send').value.replace(/,/g,''))||0,c=$('from').value,fast=document.querySelector('[name=sp]:checked').value==='fast';
  const fee=Math.max(v*(fast?.012:.006),fast?3:2),conv=Math.max(v-fee,0),got=conv*R[c];
  $('rate').textContent=`1 ${c} = ${R[c].toFixed(4)} TND`;$('fee').textContent=`−${f2(fee)} ${c}`;$('conv').textContent=`${f2(conv)} ${c}`;
  $('get').textContent=f3(got);$('get2').textContent=f3(got)+' TND';$('eta').textContent=fast?'Today, in about 5 minutes':'Wed 9 Dec, before 12:00';
  $('avail').textContent=c==='USD'?'Available: $4,820.50':'Available: €1,215.00'}
['input','change'].forEach(e=>{$('send').addEventListener(e,calc);$('from').addEventListener(e,calc);document.querySelectorAll('[name=sp]').forEach(r=>r.addEventListener(e,calc))});calc();
let s=1799;setInterval(()=>{s=s>0?s-1:1799;$('lock').textContent=` ${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`},1000);
// invoice
let lines=[['Brand identity, phase 2',1,1800],['Design system audit',6,95]];
function draw(){$('lines').innerHTML=lines.map((l,i)=>`<div class="line"><input aria-label="Description" value="${l[0]}" data-i="${i}" data-k="0"><input aria-label="Quantity" value="${l[1]}" data-i="${i}" data-k="1" inputmode="numeric"><input aria-label="Unit price in USD" value="${l[2]}" data-i="${i}" data-k="2" inputmode="decimal"><button aria-label="Remove line" data-r="${i}">×</button></div>`).join('');preview()}
function preview(){let t=0;$('ptable').innerHTML=lines.map(l=>{const a=(+l[1]||0)*(+l[2]||0);t+=a;return`<tr><td>${l[0]}</td><td>${l[1]} × $${f2(+l[2]||0)}</td><td>$${f2(a)}</td></tr>`}).join('');$('ptot').textContent='$'+f2(t);$('pcl').textContent=$('cl').value;$('pdue').textContent=$('due').value.toUpperCase()}
$('lines').addEventListener('input',e=>{const t=e.target;if(t.dataset.i===undefined)return;lines[t.dataset.i][t.dataset.k]=t.value;preview()});
$('lines').addEventListener('click',e=>{const r=e.target.dataset.r;if(r!==undefined){lines.splice(r,1);draw()}});
$('add').onclick=()=>{lines.push(['New item',1,0]);draw()};$('cl').oninput=preview;$('due').onchange=preview;draw();
// bars
const data=[1800,2400,2100,3300,2900,3600,3100,4200,3900,4500,5200,1940],mx=5200,mo='JFMAMJJASOND';
$('bars').innerHTML=data.map((d,i)=>`<div><span>${d>=1000?(d/1000).toFixed(1)+'k':d}</span><i class="${i===11?'cur':''}" style="height:${d/mx*82}%"></i></div>`).join('');
$('months').innerHTML=[...mo].map(m=>`<span>${m}</span>`).join('');
