/* Hub page: renders the project grid from js/data/projects.js, plus search,
 * scroll-driven reveals, the progress bar and the sticky nav state. */
(function () {
  'use strict';

  const UIUX = window.UIUX;
  const items = window.UIUX_PROJECTS || [];
  const $ = id => document.getElementById(id);
  const esc = UIUX.esc;
  const pad = n => String(n).padStart(2, '0');
  const reduced = UIUX.reducedMotion;

  /* ---------- cards ---------- */
  const grid = $('grid');
  grid.innerHTML = items.map((it, i) => {
    const accent = it.palette[2].toLowerCase() === it.bg.toLowerCase() ? it.palette[3] : it.palette[2];
    const hay = [it.name, it.summary, it.sector].join(' ').toLowerCase();
    return `<a class="card" href="${UIUX.hrefFor(it.slug)}" data-ux-nav data-search="${esc(hay)}" style="--bg:${it.bg};--fg:${it.fg};--accent:${accent}" aria-label="${esc(it.name)}: ${esc(it.summary)}, ${esc(it.sector)}">
 <div class="n"><span>${pad(i + 1)}</span><span>${esc(it.sector)}</span></div>
 <div class="name">${esc(it.name)}<span class="go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M3 9h11M9 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span></div>
 <div class="meta"><span>${esc(it.summary)}</span><span class="chips" aria-hidden="true">${it.palette.map((c, k) => `<i style="--c:${c};--k:${k}"></i>`).join('')}</span></div></a>`;
  }).join('');
  const cards = Array.from(grid.children);
  $('tally').textContent = pad(items.length);

  /* ---------- reveal on scroll (cards stagger by column) ---------- */
  const markReady = el => {
    const done = e => { if (e.target === el && e.propertyName === 'transform') { el.classList.add('ready'); el.removeEventListener('transitionend', done); } };
    el.addEventListener('transitionend', done);
  };
  const reveal = (els, step) => {
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in', 'ready'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
      visible.forEach((el, k) => {
        el.style.setProperty('--d', (k * step).toFixed(2) + 's');
        el.classList.add('in');
        markReady(el);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  };
  // first screen waits for the intro curtain to lift
  window.setTimeout(() => reveal(cards, 0.08), reduced() ? 0 : 500);
  const rv = Array.from(document.querySelectorAll('.about h2, .principle'));
  rv.forEach(el => el.classList.add('rv'));
  reveal(rv, 0.1);

  /* ---------- search ---------- */
  const q = $('q');
  const status = $('status');
  const empty = $('empty');
  const filter = () => {
    const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach(c => {
      const hit = terms.every(t => c.dataset.search.includes(t));
      c.hidden = !hit;
      if (hit) {
        shown++;
        // re-entering cards animate back in
        if (!reduced() && c.classList.contains('ready') && c.dataset.wasHidden === '1') {
          c.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
        c.classList.add('in', 'ready');
      }
      c.dataset.wasHidden = hit ? '0' : '1';
    });
    status.textContent = `Showing ${shown} of ${cards.length}`;
    empty.hidden = shown > 0;
    $('empty-q').textContent = q.value.trim();
  };
  q.addEventListener('input', filter);
  q.addEventListener('keydown', e => { if (e.key === 'Escape' && q.value) { q.value = ''; filter(); } });
  $('clear').addEventListener('click', () => { q.value = ''; filter(); q.focus(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      q.focus();
    }
  });

  /* ---------- nav state, progress bar, active section ---------- */
  const nav = $('topnav');
  const bar = $('progress');
  const links = Array.from(document.querySelectorAll('.links a'));
  const sections = links.map(a => document.getElementById(a.dataset.section));
  let queued = false;
  const onScroll = () => {
    queued = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    nav.classList.toggle('scrolled', y > 8);
    let cur = -1;
    sections.forEach((s, k) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.45) cur = k; });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) cur = sections.length - 1;
    links.forEach((a, k) => { if (k === cur) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  };
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // in-page links: smooth scroll below the sticky nav, without a "#" jump
  links.forEach((a, k) => a.addEventListener('click', e => {
    e.preventDefault();
    UIUX.scrollTo(sections[k], { offset: nav.offsetHeight, flash: false });
    history.replaceState(null, '', '#' + a.dataset.section);
  }));
  $('totop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
  // arriving with #work / #about in the URL
  if (location.hash && document.querySelector(location.hash)) {
    window.setTimeout(() => UIUX.scrollTo(location.hash, { offset: nav.offsetHeight, flash: false }), 100);
  }
})();
