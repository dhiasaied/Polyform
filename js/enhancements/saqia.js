/* Saqia — wiring for controls the original concept left without behaviour:
 * the "Rain · postpone" button and the phone's bottom tab bar.
 * Messages follow the page language (Arabic / English). */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const isAr = () => document.documentElement.lang === 'ar';
  const T = {
    postponed: { ar: 'تم التأجيل · تراجع', en: 'Postponed · undo' },
    toastOn: { ar: 'أُجّل الري بسبب المطر. سنذكّرك غدًا على الساعة 06:00', en: 'Watering postponed for rain. We\'ll remind you tomorrow at 06:00' },
    toastOff: { ar: 'أُلغي التأجيل. الري مبرمج اليوم', en: 'Postponement cancelled. Watering is back on for today' },
    busy: { ar: 'أوقف الري أولًا', en: 'Stop watering first' }
  };
  const t = k => T[k][isAr() ? 'ar' : 'en'];

  /* ---------- Rain · postpone ---------- */
  const skip = document.getElementById('skip');
  const start = document.getElementById('start');
  let postponed = false;
  const paint = () => {
    skip.setAttribute('aria-pressed', String(postponed));
    skip.classList.toggle('done', postponed);
    if (postponed) skip.querySelector('span').textContent = t('postponed');
    start.disabled = postponed;
    start.style.opacity = postponed ? '.45' : '';
    start.style.cursor = postponed ? 'not-allowed' : '';
  };
  skip.setAttribute('aria-pressed', 'false');
  skip.addEventListener('click', () => {
    if (start.classList.contains('done') && !postponed) { UIUX.toast(t('busy')); return; }
    postponed = !postponed;
    // back to the original label, in the current language
    if (!postponed) skip.querySelector('span').textContent = isAr() ? 'مطر · أجّل' : 'Rain · postpone';
    paint();
    UIUX.toast(t(postponed ? 'toastOn' : 'toastOff'));
  });
  // the language switch re-translates every label; re-apply our state after it
  document.querySelector('.lang').addEventListener('click', () => setTimeout(paint, 0));

  /* ---------- phone tab bar ---------- */
  const tabs = Array.from(document.querySelectorAll('.tabbar button'));
  const targets = [
    () => document.querySelector('.phone'),
    () => document.querySelector('section[aria-labelledby="f-h"]'),
    () => document.querySelector('.well'),
    () => document.querySelector('section[aria-labelledby="c-h"]')
  ];
  tabs.forEach((b, k) => b.addEventListener('click', () => {
    tabs.forEach(x => (x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
    const el = targets[k]();
    if (k === 0) { UIUX.scrollTo(el, { flash: false }); UIUX.flash(document.querySelector('.decide')); return; }
    UIUX.scrollTo(el);
  }));
})();
