/* Pulsegrid — wiring for controls the original concept left without behaviour:
 * side-rail navigation, queue sorting, alert muting, shift handover and the
 * actions inside the bed detail card. The original page script is untouched. */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const $ = id => document.getElementById(id);
  const sec = id => document.querySelector(`section[aria-labelledby="${id}"]`);

  // use the page's own toast so messages look native
  const toast = msg => {
    const t = $('toast');
    if (!t) { UIUX.toast(msg); return; }
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t._h);
    t._h = setTimeout(() => { t.style.display = 'none'; }, 2600);
  };
  const leaveWall = () => { const w = $('wall'); if (document.body.classList.contains('wall')) w.click(); };

  /* ---------- side rail ---------- */
  const railLinks = document.querySelectorAll('.rail a');
  UIUX.sectionNav(railLinks, ['.top', () => sec('map-h'), () => sec('q-h'), () => sec('t-h'), () => sec('a-h')], {
    before: k => { if (k > 1) leaveWall(); },
    after: k => { if (k === 4) setTimeout(handover, UIUX.reducedMotion() ? 0 : 500); }
  });

  /* ---------- discharge queue: sort by likelihood / ready time ---------- */
  const sortBtn = document.querySelector('.qcard .act .btn');
  let sortBy = 'likelihood';
  const etaKey = li => { const t = li.querySelector('.eta').firstChild.textContent.trim(); return /^\d{1,2}:\d{2}$/.test(t) ? t.padStart(5, '0') : '99:99'; };
  const probKey = li => parseInt(li.querySelector('.prob b').textContent, 10) || 0;
  sortBtn.setAttribute('aria-live', 'polite');
  sortBtn.addEventListener('click', () => {
    const q = $('queue');
    sortBy = sortBy === 'likelihood' ? 'ready time' : 'likelihood';
    UIUX.flip(q, () => {
      Array.from(q.children)
        .sort((a, b) => sortBy === 'likelihood' ? probKey(b) - probKey(a) : etaKey(a).localeCompare(etaKey(b)))
        .forEach(li => q.appendChild(li));
    });
    sortBtn.textContent = 'Sort: ' + sortBy;
  });

  /* ---------- alerts: mute low-severity for 30 minutes ---------- */
  const alertsCard = sec('a-h');
  const muteBtn = alertsCard.querySelector('.act .btn');
  const countEl = alertsCard.querySelector('header .count');
  const lowAlerts = Array.from(alertsCard.querySelectorAll('.alerts li')).filter(li => /--clean/.test(li.querySelector('.sev').getAttribute('style')));
  let muteTimer = null;
  muteBtn.setAttribute('aria-pressed', 'false');
  const setMuted = on => {
    lowAlerts.forEach(li => {
      if (on) {
        li.style.height = li.offsetHeight + 'px';
        li.classList.add('ux-collapsing');
        requestAnimationFrame(() => { li.style.height = '0px'; li.style.opacity = '0'; li.style.paddingBlock = '0'; li.style.borderBottomWidth = '0'; });
        setTimeout(() => { li.hidden = true; }, UIUX.reducedMotion() ? 0 : 360);
      } else {
        li.hidden = false;
        li.removeAttribute('style');
        li.classList.remove('ux-collapsing');
        li.classList.add('ux-new');
        setTimeout(() => li.classList.remove('ux-new'), 1600);
      }
    });
    const open = alertsCard.querySelectorAll('.alerts li').length - (on ? lowAlerts.length : 0);
    countEl.textContent = on ? `${open} open · ${lowAlerts.length} muted` : `${open} open`;
    muteBtn.textContent = on ? 'Unmute low' : 'Mute low · 30 min';
    muteBtn.setAttribute('aria-pressed', String(on));
    clearTimeout(muteTimer);
    if (on) muteTimer = setTimeout(() => setMuted(false), 30 * 60 * 1000);
  };
  muteBtn.addEventListener('click', () => {
    const on = muteBtn.getAttribute('aria-pressed') !== 'true';
    setMuted(on);
    toast(on ? 'Low-priority alerts muted for 30 minutes' : 'Low-priority alerts back on');
  });

  /* ---------- shift handover summary ---------- */
  function handover() {
    const kpis = Array.from(document.querySelectorAll('.kpi')).map(k => `${k.querySelector('span').textContent}: ${k.querySelector('b').textContent.replace(/\s+/g, ' ')}`);
    const alerts = Array.from(alertsCard.querySelectorAll('.alerts li')).map(li => `- ${li.querySelector('time').textContent}  ${li.querySelector('b').textContent}`);
    const transfers = Array.from(document.querySelectorAll('#transfers tr')).map(tr => { const c = tr.children; return `- ${c[0].textContent} from ${c[1].textContent}, ${c[2].textContent}, waiting ${c[4].textContent}`; });
    const queue = Array.from(document.querySelectorAll('#queue li')).map(li => `- Bed ${li.querySelector('.bed').textContent} ${li.querySelector('.who').textContent}, ${li.querySelector('.prob b').textContent}, ready ${li.querySelector('.eta').firstChild.textContent}`);
    const text = [
      `Ward 4 East · Cardiology — shift handover ${UIUX.time()}`,
      '', 'STATUS', ...kpis.map(k => '- ' + k),
      '', 'ALERTS', ...(alerts.length ? alerts : ['- None']),
      '', 'INCOMING TRANSFERS', ...(transfers.length ? transfers : ['- None waiting']),
      '', 'DISCHARGE QUEUE', ...queue
    ].join('\n');
    const pre = document.createElement('pre');
    pre.className = 'ux-pre';
    pre.textContent = text;
    UIUX.modal({
      title: 'Shift handover',
      body: pre,
      actions: [
        { label: 'Download .txt', onClick: () => { UIUX.download(`handover-ward-4E-${new Date().toISOString().slice(0, 10)}.txt`, text); toast('Handover saved'); return false; } },
        { label: 'Copy', primary: true, onClick: () => { UIUX.copy(text).then(() => toast('Handover copied'), () => toast('Copy blocked by the browser')); } }
      ]
    });
  }

  /* ---------- bed detail card actions ---------- */
  const detail = $('detail');
  detail.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.classList.contains('close') || b.id === 'mk') return;
    const bed = (detail.querySelector('h3') || {}).textContent || 'Bed';
    const label = b.textContent.trim();
    if (label === 'Assign admit') {
      const first = document.querySelector('#transfers tr');
      if (!first) { toast('No incoming transfers are waiting'); return; }
      const name = first.children[0].textContent;
      toast(`${bed} offered to ${name} · ${first.children[1].textContent} notified`);
      detail.classList.remove('on');
    } else if (label === 'Open chart') {
      const dl = detail.querySelector('dl');
      const rows = dl ? Array.from(dl.querySelectorAll('dt')).map(dt => `<div><span>${UIUX.esc(dt.textContent)}</span><b>${UIUX.esc(dt.nextElementSibling.textContent)}</b></div>`).join('') : '';
      const status = (detail.querySelector('.tag') || {}).textContent || '';
      UIUX.modal({
        title: `${bed} · chart`,
        body: `<div class="ux-rows"><div><span>Status</span><b>${UIUX.esc(status)}</b></div>${rows}<div><span>Last observations</span><b>${UIUX.time()}</b></div></div><p class="ux-note">Concept view. The full record opens in the hospital's patient record system.</p>`,
        actions: [{ label: 'Close', primary: true }]
      });
    } else if (label === 'Start discharge') {
      b.textContent = 'Discharge started ✓';
      b.disabled = true;
      toast(`${bed}: discharge started · pharmacy and transport notified`);
    }
  });
})();
