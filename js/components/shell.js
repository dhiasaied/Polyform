/* ==========================================================================
   Site shell — shared by the hub and every project page.
   - collection navigation pill (all projects / previous / next)
   - animated page transitions between pages
   - staggered section reveal
   - window.UIUX helpers used by the per-project enhancement scripts:
     toast, modal, scrollTo, flash, flip, download, copy, time
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const projects = window.UIUX_PROJECTS || [];
  const slug = root.dataset.uxProject || null;
  const isHub = root.dataset.uxPage === 'hub';
  const base = isHub ? '' : '../../';
  const project = projects.find(p => p.slug === slug) || null;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => motion.matches;

  /* ---------- theme ---------- */
  if (project && project.theme) {
    const t = project.theme;
    const map = { accent: '--ux-accent', onAccent: '--ux-on-accent', ink: '--ux-ink', surface: '--ux-surface', line: '--ux-line', font: '--ux-font', radius: '--ux-radius' };
    Object.keys(map).forEach(k => { if (t[k]) root.style.setProperty(map[k], t[k]); });
  }

  const UIUX = (window.UIUX = window.UIUX || {});
  UIUX.project = project;
  UIUX.projects = projects;
  UIUX.reducedMotion = reduced;
  UIUX.hrefFor = s => base + 'projects/' + s + '/index.html';
  UIUX.homeHref = base + 'index.html';
  UIUX.copyright = '© 2026 Dhia Eddine Saied';

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  UIUX.esc = esc;

  /* ---------- page transitions ---------- */
  UIUX.navigate = function (url) {
    if (reduced()) { window.location.href = url; return; }
    root.classList.add('ux-leaving');
    window.setTimeout(() => { window.location.href = url; }, 320);
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-ux-nav]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    e.preventDefault();
    UIUX.navigate(a.href);
  });
  // coming back through the browser's back/forward cache: lift the curtain again
  window.addEventListener('pageshow', e => { if (e.persisted) root.classList.remove('ux-leaving'); });

  /* ---------- collection pill on project pages ---------- */
  if (project) {
    const i = projects.indexOf(project);
    const n = projects.length;
    const prev = projects[(i - 1 + n) % n];
    const next = projects[(i + 1) % n];
    const pad = x => String(x).padStart(2, '0');
    const nav = document.createElement('nav');
    nav.className = 'ux-shell';
    nav.setAttribute('aria-label', 'Concept collection');
    nav.innerHTML =
      `<a class="ux-home" href="${UIUX.homeHref}" data-ux-nav aria-label="All projects">` +
      `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="6" fill="currentColor"/><rect x="9" y="1" width="6" height="6" fill="currentColor"/><rect x="1" y="9" width="6" height="6" fill="currentColor"/><rect x="9" y="9" width="6" height="6" fill="currentColor"/></svg>` +
      `<span class="ux-home-label">All projects</span></a>` +
      `<span class="ux-sep" aria-hidden="true"></span>` +
      `<a class="ux-step" href="${UIUX.hrefFor(prev.slug)}" data-ux-nav aria-label="Previous project: ${esc(prev.name)}" title="${esc(prev.name)}">` +
      `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>` +
      `<span class="ux-where"><b>${pad(i + 1)}</b>/ ${pad(n)} · ${esc(project.name)}</span>` +
      `<a class="ux-step" href="${UIUX.hrefFor(next.slug)}" data-ux-nav aria-label="Next project: ${esc(next.name)}" title="${esc(next.name)}">` +
      `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>` +
      `<span class="ux-sep" aria-hidden="true"></span>` +
      `<small class="ux-copy">${UIUX.copyright}</small>`;
    document.body.appendChild(nav);
  }

  /* ---------- staggered section reveal ---------- */
  UIUX.reveal = function (selectors, mode) {
    if (reduced() || !selectors || !selectors.length) return;
    const seen = new Set();
    const els = [];
    selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => { if (!seen.has(el)) { seen.add(el); els.push(el); } }));
    els.forEach((el, k) => {
      el.style.setProperty('--ux-d', Math.min(0.22 + k * 0.06, 0.9).toFixed(2) + 's');
      el.classList.add('ux-reveal');
      if (mode === 'fade') el.classList.add('ux-fade');
      const done = e => {
        if (e.target !== el) return;
        el.classList.remove('ux-reveal', 'ux-fade');
        el.style.removeProperty('--ux-d');
        el.removeEventListener('animationend', done);
      };
      el.addEventListener('animationend', done);
    });
  };
  if (project && project.reveal) UIUX.reveal(project.reveal, project.revealMode);

  /* ---------- scrolling + attention ---------- */
  UIUX.flash = function (el) {
    if (!el || reduced()) return;
    el.classList.remove('ux-flash');
    void el.offsetWidth; // restart the animation
    el.classList.add('ux-flash');
    el.addEventListener('animationend', () => el.classList.remove('ux-flash'), { once: true });
  };
  UIUX.scrollTo = function (target, opts) {
    const o = opts || {};
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - (o.offset == null ? 16 : o.offset));
    window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
    if (o.focus) {
      const f = typeof o.focus === 'string' ? document.querySelector(o.focus) : o.focus;
      if (f) window.setTimeout(() => f.focus({ preventScroll: true }), reduced() ? 0 : 450);
    }
    if (o.flash !== false) window.setTimeout(() => UIUX.flash(el), reduced() ? 0 : 380);
  };

  /* ---------- FLIP reorder animation ---------- */
  UIUX.flip = function (container, mutate) {
    const kids = Array.from(container.children);
    const first = new Map(kids.map(k => [k, k.getBoundingClientRect().top]));
    mutate();
    if (reduced() || !Element.prototype.animate) return;
    Array.from(container.children).forEach(k => {
      const was = first.get(k);
      if (was == null) return;
      const dy = was - k.getBoundingClientRect().top;
      if (dy) k.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  };

  /* ---------- toast ---------- */
  let toastWrap = null;
  UIUX.toast = function (message, opts) {
    const o = opts || {};
    if (!toastWrap) {
      toastWrap = document.createElement('div');
      toastWrap.className = 'ux-toasts';
      toastWrap.setAttribute('role', 'status');
      toastWrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastWrap);
    }
    while (toastWrap.children.length >= 3) toastWrap.firstElementChild.remove();
    const t = document.createElement('div');
    t.className = 'ux-toast';
    t.textContent = message;
    toastWrap.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('ux-in')));
    window.setTimeout(() => {
      t.classList.remove('ux-in');
      t.classList.add('ux-out');
      window.setTimeout(() => t.remove(), 350);
    }, o.timeout || 3000);
    return t;
  };

  /* ---------- modal dialog ---------- */
  let modalId = 0;
  UIUX.modal = function (cfg) {
    const c = cfg || {};
    const id = 'ux-modal-' + (++modalId);
    const d = document.createElement('dialog');
    d.className = 'ux-modal';
    d.setAttribute('aria-labelledby', id + '-h');
    if (c.dir) d.dir = c.dir;
    d.innerHTML = `<div class="ux-modal-h"><h2 id="${id}-h"></h2><button type="button" class="ux-x" aria-label="${esc(c.closeLabel || 'Close')}">×</button></div><div class="ux-modal-b"></div><div class="ux-modal-f"></div>`;
    d.querySelector('h2').textContent = c.title || '';
    const body = d.querySelector('.ux-modal-b');
    if (typeof c.body === 'string') body.innerHTML = c.body; else if (c.body) body.appendChild(c.body);
    const foot = d.querySelector('.ux-modal-f');
    let closing = false;
    const close = () => {
      if (closing) return;
      closing = true;
      const end = () => { if (d.open) d.close(); d.remove(); if (c.onClose) c.onClose(); };
      if (reduced()) { end(); return; }
      d.classList.add('ux-closing');
      window.setTimeout(end, 180);
    };
    (c.actions || [{ label: 'Close', primary: true }]).forEach(a => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ux-btn' + (a.primary ? ' ux-pri' : '');
      b.textContent = a.label;
      b.addEventListener('click', () => { const r = a.onClick ? a.onClick(d, close) : undefined; if (r !== false) close(); });
      foot.appendChild(b);
    });
    d.querySelector('.ux-x').addEventListener('click', close);
    d.addEventListener('cancel', e => { e.preventDefault(); close(); });
    d.addEventListener('click', e => { if (e.target === d) close(); });
    d.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && c.submitOnEnter !== false) {
        const pri = foot.querySelector('.ux-pri');
        if (pri) { e.preventDefault(); pri.click(); }
      }
    });
    document.body.appendChild(d);
    d.showModal();
    const first = d.querySelector('.ux-modal-b input, .ux-modal-b select, .ux-modal-b textarea') || foot.querySelector('.ux-pri') || foot.querySelector('button');
    if (first) first.focus();
    if (c.onOpen) c.onOpen(d);
    return { el: d, close };
  };

  /* ---------- files + clipboard ---------- */
  UIUX.download = function (filename, content, mime) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
  };
  UIUX.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); } catch (err) { reject(err); }
      ta.remove();
    });
  };

  /* ---------- misc ---------- */
  UIUX.time = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  /* In-page section navigation for links that pointed at "#": scrolls to the
   * section, moves aria-current, and keeps it in sync while the user scrolls. */
  UIUX.sectionNav = function (links, targets, opts) {
    const o = opts || {};
    const list = Array.from(links);
    const setCurrent = idx => list.forEach((l, k) => { if (k === idx) l.setAttribute('aria-current', o.currentValue || 'page'); else l.removeAttribute('aria-current'); });
    list.forEach((l, k) => l.addEventListener('click', e => {
      e.preventDefault();
      const t = typeof targets[k] === 'function' ? targets[k]() : document.querySelector(targets[k]);
      if (o.before) o.before(k, t);
      setCurrent(k);
      if (k === 0 && o.firstIsTop !== false) window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      else if (t) UIUX.scrollTo(t);
      if (o.after) o.after(k, t);
    }));
    if (o.spy !== false) {
      const els = targets.map(t => (typeof t === 'function' ? t() : document.querySelector(t)));
      let queued = false;
      const spy = () => {
        queued = false;
        // current = the section whose top most recently passed 35% of the viewport
        let best = 0, bestTop = -Infinity;
        els.forEach((el, k) => {
          if (!el || k === 0 || el.offsetParent === null) return;
          const top = el.getBoundingClientRect().top;
          if (top < window.innerHeight * 0.35 && top > bestTop) { best = k; bestTop = top; }
        });
        if (window.scrollY < 40) best = 0;
        setCurrent(best);
      };
      window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
    }
    return { setCurrent };
  };
})();
