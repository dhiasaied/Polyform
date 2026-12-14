/* Clausewise — wiring for the "Share" button, which the original concept
 * left without behaviour, plus a confirmation after signing. */
(function () {
  'use strict';
  const UIUX = window.UIUX;
  const shareBtn = Array.from(document.querySelectorAll('.top .right .btn')).find(b => b.textContent.trim() === 'Share');

  shareBtn.addEventListener('click', () => {
    const link = window.location.href.split('#')[0];
    UIUX.modal({
      title: 'Share this agreement',
      body: `<p>Anyone in your workspace with the link can read the contract, the tracked changes and the thread.</p>
        <div class="ux-field"><label for="ux-link">Link</label><input id="ux-link" readonly></div>
        <div class="ux-field"><label for="ux-who">Or invite by email</label><input id="ux-who" type="email" placeholder="name@company.com"></div>`,
      onOpen: d => { const i = d.querySelector('#ux-link'); i.value = link; i.addEventListener('focus', () => i.select()); },
      actions: [
        {
          label: 'Send invite', onClick: d => {
            const who = d.querySelector('#ux-who');
            if (!who.value.trim() || !who.checkValidity()) { who.focus(); UIUX.toast('Enter an email address to invite'); return false; }
            UIUX.toast(`Invite sent to ${who.value.trim()}`);
          }
        },
        {
          label: 'Copy link', primary: true, onClick: () => {
            UIUX.copy(link).then(() => UIUX.toast('Link copied'), () => UIUX.toast('Copy blocked by the browser. Select the link and copy it.'));
          }
        }
      ]
    });
  });

  // after a signature is applied, confirm it and update the main button
  const signBtn = document.getElementById('signbtn');
  document.getElementById('dlgs').addEventListener('click', () => {
    signBtn.textContent = 'Signed ✓';
    signBtn.disabled = true;
    UIUX.toast('Signed. Atlas Logistics will receive the sealed PDF.');
  });
})();
