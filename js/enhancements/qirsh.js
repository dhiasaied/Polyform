/* Qirsh — wiring for controls the original concept left without behaviour:
 * top navigation, hero shortcuts, withdrawal confirmation, the identity
 * checks, sending the invoice and the tax report / CSV downloads. */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const $ = id => document.getElementById(id);
  const f2 = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const f3 = n => n.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const num = s => parseFloat(String(s).replace(/[^0-9.\-]/g, '')) || 0;
  const SYM = { USD: '$', EUR: '€' };

  /* ---------- navigation ---------- */
  document.querySelector('header.top .logo').addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: UIUX.reducedMotion() ? 'auto' : 'smooth' });
  });
  UIUX.sectionNav(document.querySelectorAll('header.top nav a'), ['body', '#inv', '#pay', '#rep']);

  const [newInvoiceBtn, withdrawBtn] = document.querySelectorAll('.hello button');
  newInvoiceBtn.addEventListener('click', () => UIUX.scrollTo('#inv', { focus: '#cl' }));
  withdrawBtn.addEventListener('click', () => UIUX.scrollTo('#pay', { focus: '#send' }));

  /* ---------- balances ---------- */
  const balance = { USD: num(document.querySelector('.bal.usd b').textContent), EUR: num(document.querySelector('.bal.eur b').textContent), TND: num(document.querySelector('.bal.tnd b').textContent) };
  const showAvail = () => { const c = $('from').value; $('avail').textContent = `Available: ${SYM[c]}${f2(balance[c])}`; };
  ['input', 'change'].forEach(ev => { $('send').addEventListener(ev, showAvail); $('from').addEventListener(ev, showAvail); });
  const bump = el => { if (!UIUX.reducedMotion()) el.animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' }); };

  /* ---------- withdrawal ---------- */
  const confirmBtn = document.querySelector('#pay .btn.pri');
  confirmBtn.addEventListener('click', () => {
    const cur = $('from').value;
    const amount = num($('send').value);
    if (amount <= 0) { UIUX.toast('Enter an amount to withdraw'); $('send').focus(); return; }
    if (amount > balance[cur]) { UIUX.toast(`That's more than your ${cur} balance of ${SYM[cur]}${f2(balance[cur])}`); $('send').focus(); return; }
    const speed = document.querySelector('[name=sp]:checked').value === 'fast' ? 'Instant' : 'Standard';
    const get = num($('get2').textContent);
    UIUX.modal({
      title: 'Confirm withdrawal',
      body: `<div class="ux-rows">
        <div><span>You send</span><b>${SYM[cur]}${f2(amount)}</b></div>
        <div><span>Rate</span><b>${UIUX.esc($('rate').textContent)}</b></div>
        <div><span>Qirsh fee</span><b>${UIUX.esc($('fee').textContent)}</b></div>
        <div><span>You receive</span><b>${UIUX.esc($('get2').textContent)}</b></div>
        <div><span>To</span><b>BIAT •••• 7712</b></div>
        <div><span>Speed · arrives</span><b>${speed} · ${UIUX.esc($('eta').textContent)}</b></div></div>
        <p class="ux-note">The rate is locked for the time shown. If anything costs more, we refund the difference.</p>`,
      actions: [
        { label: 'Cancel' },
        {
          label: 'Withdraw now', primary: true, onClick: () => {
            balance[cur] -= amount;
            balance.TND += get;
            const balEl = document.querySelector(cur === 'USD' ? '.bal.usd b' : '.bal.eur b');
            balEl.textContent = f2(balance[cur]);
            document.querySelector('.bal.tnd b').textContent = f3(balance.TND);
            bump(balEl); bump(document.querySelector('.bal.tnd b'));
            showAvail();
            const li = document.createElement('li');
            li.className = 'ux-new';
            li.innerHTML = `<span class="ic out" aria-hidden="true">↑</span><div><b style="font-family:inherit;font-weight:700">To BIAT •••• 7712</b><div class="muted" style="font-size:13px"></div></div><b></b>`;
            li.querySelector('.muted').textContent = `${cur} → TND at ${$('rate').textContent.split('= ')[1].replace(' TND', '')} · ${speed.toLowerCase()}`;
            li.lastElementChild.textContent = `−${SYM[cur]}${f2(amount)}`;
            document.querySelector('.act ul').prepend(li);
            const orig = confirmBtn.textContent;
            confirmBtn.textContent = '✓ Withdrawal sent';
            setTimeout(() => { confirmBtn.textContent = orig; }, 2600);
            UIUX.toast(`${f3(get)} TND on its way to BIAT •••• 7712`);
          }
        }
      ]
    });
  });

  /* ---------- identity checks (KYC) ---------- */
  const kyc = document.querySelector('.kyc');
  const steps = Array.from(kyc.querySelectorAll('ol li'));
  const timer = kyc.querySelector('.timer');
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/*,application/pdf';
  picker.hidden = true;
  document.body.appendChild(picker);

  const complete = (li, note) => {
    li.classList.remove('now');
    li.classList.add('done', 'ux-new');
    li.querySelector('.n').textContent = '✓';
    li.querySelector('small').textContent = note;
    const b = li.querySelector('button'); if (b) b.remove();
    const next = steps.find(s => !s.classList.contains('done'));
    if (next) {
      next.classList.add('now');
      const nb = document.createElement('button');
      nb.className = 'btn dark';
      nb.style.cssText = 'margin-left:auto;padding:8px 14px';
      nb.textContent = 'Upload';
      nb.dataset.upload = '1';
      next.appendChild(nb);
      timer.textContent = '≈ 1 min left';
    } else {
      timer.textContent = 'Complete ✓';
      kyc.querySelector('h2').textContent = 'EUR payouts unlocked';
      kyc.querySelector(':scope > p').textContent = 'All checks passed. Clients in Europe can now pay you by SEPA.';
      UIUX.toast('Verified. EUR payouts are unlocked.');
    }
  };
  let uploadLi = null;
  kyc.addEventListener('click', e => {
    const b = e.target.closest('li button');
    if (!b) return;
    const li = b.closest('li');
    if (b.dataset.upload) { uploadLi = li; picker.value = ''; picker.click(); return; }
    b.disabled = true;
    b.textContent = 'Checking…';
    setTimeout(() => { complete(li, 'Matched to your ID · just now'); UIUX.toast('Selfie check passed'); }, 1600);
  });
  picker.addEventListener('change', () => {
    const file = picker.files && picker.files[0];
    if (!file || !uploadLi) return;
    const b = uploadLi.querySelector('button');
    b.disabled = true;
    b.textContent = 'Checking…';
    const li = uploadLi;
    setTimeout(() => complete(li, `${file.name} · accepted`), 1400);
  });

  /* ---------- send invoice ---------- */
  const sendBtn = document.querySelector('.paper .btn.dark');
  const resetSend = () => { if (sendBtn.disabled) { sendBtn.disabled = false; sendBtn.textContent = 'Send to client'; } };
  ['input', 'change', 'click'].forEach(ev => document.querySelector('.inv > div').addEventListener(ev, e => { if (ev !== 'click' || e.target.closest('button')) resetSend(); }));
  sendBtn.addEventListener('click', () => {
    const total = num($('ptot').textContent);
    const client = $('cl').value.trim();
    if (!client) { UIUX.toast('Add a client first'); $('cl').focus(); return; }
    if (total <= 0) { UIUX.toast('Add at least one line with an amount'); return; }
    const clientName = client.split('·')[0].trim();
    UIUX.modal({
      title: 'Send invoice QR-2026-0142',
      body: `<div class="ux-rows"><div><span>Bill to</span><b>${UIUX.esc(client)}</b></div><div><span>Total due</span><b>${UIUX.esc($('ptot').textContent)}</b></div><div><span>Terms</span><b>${UIUX.esc($('due').value)}</b></div></div>
        <div class="ux-field"><label for="ux-mail">Client email</label><input id="ux-mail" type="email" value="accounts@${clientName.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'client'}.example"></div>
        <div class="ux-field"><label for="ux-msg">Message</label><textarea id="ux-msg">Hi, here is the invoice for this month's work. You can pay by card, ACH or SEPA from the link. Thank you!</textarea></div>`,
      actions: [
        { label: 'Cancel' },
        {
          label: 'Send invoice', primary: true, onClick: d => {
            const mail = d.querySelector('#ux-mail');
            if (!mail.checkValidity() || !mail.value.trim()) { mail.focus(); UIUX.toast('Enter a valid email address'); return false; }
            sendBtn.disabled = true;
            sendBtn.textContent = '✓ Sent to client';
            UIUX.toast(`Invoice sent to ${mail.value.trim()}`);
          }
        }
      ]
    });
  });

  /* ---------- reports ---------- */
  // same monthly figures the bar chart above is drawn from
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const EARN = [1800, 2400, 2100, 3300, 2900, 3600, 3100, 4200, 3900, 4500, 5200, 1940];
  const RATE = 3.09;
  const [pdfBtn, csvBtn] = document.querySelectorAll('#rep .btn');
  pdfBtn.addEventListener('click', () => {
    const total = EARN.reduce((a, b) => a + b, 0);
    const lines = [
      { text: 'Qirsh - 2026 earnings and tax summary', size: 18, bold: true, gap: 0 },
      { text: 'Salma Ben Amor - Product designer - Sfax, Tunisia', gap: 24 },
      { text: `Generated ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Amounts in TND use a reference rate of ${RATE.toFixed(2)}.`, size: 9 },
      { text: `${'Month'.padEnd(14)}${'USD'.padStart(12)}${'TND'.padStart(16)}`, mono: true, bold: true, gap: 30 }
    ];
    EARN.forEach((v, i) => lines.push({ text: `${MONTHS[i].padEnd(14)}${('$' + f2(v)).padStart(12)}${f3(v * RATE).padStart(16)}`, mono: true }));
    lines.push({ text: `${'Total'.padEnd(14)}${('$' + f2(total)).padStart(12)}${f3(total * RATE).padStart(16)}`, mono: true, bold: true, gap: 24 });
    lines.push({ text: 'Earned from 9 clients in 4 countries. For your accountant; not tax advice.', size: 9, gap: 30 });
    UIUX.download('qirsh-tax-summary-2026.pdf', window.UIUXPdf.textPage(lines, 'Qirsh 2026 tax summary'));
    UIUX.toast('Tax report downloaded');
  });
  csvBtn.addEventListener('click', () => {
    const rows = [['Month', 'Earnings (USD)', `Earnings (TND @ ${RATE})`]].concat(EARN.map((v, i) => [MONTHS[i] + ' 2026', v.toFixed(2), (v * RATE).toFixed(3)]));
    rows.push(['Total', EARN.reduce((a, b) => a + b, 0).toFixed(2), (EARN.reduce((a, b) => a + b, 0) * RATE).toFixed(3)]);
    UIUX.download('qirsh-earnings-2026.csv', '﻿' + rows.map(r => r.join(',')).join('\r\n'), 'text/csv;charset=utf-8');
    UIUX.toast('CSV exported');
  });
})();
