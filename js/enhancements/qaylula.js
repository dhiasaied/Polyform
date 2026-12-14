/* Qaylula — wiring for controls the original concept left without behaviour:
 * the top navigation, the watch buttons (Navigate, No / Yes) and
 * "Report incident". Messages use the page's own toast. */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const $ = id => document.getElementById(id);
  const sec = id => document.querySelector(`section[aria-labelledby="${id}"]`);
  const toast = msg => {
    const t = $('toast');
    if (!t) { UIUX.toast(msg); return; }
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t.h);
    t.h = setTimeout(() => { t.style.display = 'none'; }, 2600);
  };
  const addFeed = (title, text) => {
    const li = document.createElement('li');
    li.className = 'ux-new';
    li.innerHTML = '<time></time><div><b></b><br><span></span></div>';
    li.querySelector('time').textContent = UIUX.time();
    li.querySelector('b').textContent = title;
    li.querySelector('span').textContent = text;
    $('feed').prepend(li);
  };

  /* ---------- top navigation ---------- */
  UIUX.sectionNav(document.querySelectorAll('.bar nav a'), ['.hero', () => sec('cr-h'), () => sec('fd-h'), () => sec('fc-h')]);

  /* ---------- watch screens ---------- */
  const watches = document.querySelectorAll('.watch');
  const navBtn = watches[1].querySelector('.wbtn');
  navBtn.addEventListener('click', () => {
    navBtn.textContent = 'On route';
    toast('Route to Shade C sent: north gate, 2 min walk');
    setTimeout(() => { navBtn.textContent = 'Navigate'; }, 3000);
  });
  const [noBtn, yesBtn] = watches[2].querySelectorAll('.wbtn');
  const big = watches[2].querySelector('.big');
  noBtn.addEventListener('click', () => {
    big.textContent = 'OK. Next check in 10 min';
    toast('R. Thapa feels fine · next check in 10 min');
    setTimeout(() => { big.textContent = 'Feeling dizzy?'; }, 4000);
  });
  yesBtn.addEventListener('click', () => {
    big.textContent = 'Medic is coming. Sit in shade.';
    addFeed('R. Thapa · reported dizziness', 'Site medic dispatched from Cool room B.');
    toast('Site medic called for R. Thapa');
    setTimeout(() => { big.textContent = 'Feeling dizzy?'; }, 6000);
  });

  /* ---------- report incident ---------- */
  const reportBtn = sec('fd-h').querySelector('.btn.red');
  const crews = () => Array.from(document.querySelectorAll('#crews .crew b')).map(b => b.textContent.split(' · ')[0]);
  reportBtn.addEventListener('click', () => {
    UIUX.modal({
      title: 'Report incident',
      body: `<div class="ux-field"><label for="ux-type">What happened</label><select id="ux-type">
          <option>Heat illness symptoms</option><option>Worker collapsed</option><option>Water station empty</option><option>Shade or cool room unavailable</option><option>Near miss</option><option>Other</option></select></div>
        <div class="ux-field"><label for="ux-crew">Crew</label><select id="ux-crew">${crews().map(c => `<option>${UIUX.esc(c)}</option>`).join('')}<option>Not sure</option></select></div>
        <div class="ux-field"><label for="ux-det">Details</label><textarea id="ux-det" placeholder="Where, who, what you can see"></textarea></div>
        <p class="ux-note">Serious cases: call the site medic first, then log it here.</p>`,
      actions: [
        { label: 'Cancel' },
        {
          label: 'Log incident', primary: true, onClick: d => {
            const type = d.querySelector('#ux-type').value;
            const crew = d.querySelector('#ux-crew').value;
            const det = d.querySelector('#ux-det').value.trim();
            addFeed(`${crew} · ${type}`, det || 'Logged by site supervisor. HSE notified.');
            toast('Incident logged · HSE and site medic notified');
            UIUX.flash(sec('fd-h'));
          }
        }
      ]
    });
  });
})();
