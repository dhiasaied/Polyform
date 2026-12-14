/* Hearthline — wiring for the tablet's "Call my family" button, which the
 * original concept left without behaviour. The call is simulated: the tablet
 * shows the call state and the family timeline records it. */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const btn = document.querySelector('.tb.call');
  const label = btn.querySelector('span');
  const original = label.textContent;
  let busy = false;

  btn.setAttribute('aria-live', 'polite');
  btn.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    btn.setAttribute('aria-busy', 'true');
    label.textContent = 'Calling Sami…';
    if (!UIUX.reducedMotion()) btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 900, iterations: 2 });
    setTimeout(() => {
      label.textContent = 'Sami is on the line';
      const li = document.createElement('li');
      li.className = 'ev done new';
      li.innerHTML = '<time>now</time><span class="dot"></span><div><b>Leila called the family</b><p>Sami answered from the tablet call.</p></div>';
      document.getElementById('tl').prepend(li);
      UIUX.toast('Leila is talking to Sami');
    }, 1800);
    setTimeout(() => {
      label.textContent = original;
      btn.removeAttribute('aria-busy');
      busy = false;
    }, 6000);
  });
})();
