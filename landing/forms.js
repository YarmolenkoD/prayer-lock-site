/* Contact form and Android dialog (Formspree). Texts come from window.FORM_TEXT;
   the inner pages are English only and use the default Android texts below. */
(function () {
  const T = window.FORM_TEXT, $ = (s) => document.querySelector(s);
  const A = T.android || {
    title: 'Get it on Android', text: 'Pick one, or both.',
    test: 'Join the test now', test_hint: 'Install the app from Google Play today. Pro is free for 90 days.',
    mail: 'Email me at launch', mail_hint: 'We’ll write when Android is out for everyone.',
    go: 'Join the test', both: 'Save and join the test', saved: '✓ Saved! Opening the test page...',
  };
  const TEST_PAGE = A.page || '/android-beta/';
  let platform = null, opener = null;

  /* Android dialog: join the closed test, leave an email, or both. */
  const wait = $('#waitlistForm'), email = $('#userEmail'), emailRow = email.closest('.form-group');
  const pick = (id, title, hint, on) => {
    const row = document.createElement('label'), box = document.createElement('input'), text = document.createElement('span');
    const b = document.createElement('b'), small = document.createElement('small');
    row.className = 'pick'; box.type = 'checkbox'; box.id = id; box.defaultChecked = on; b.textContent = title; small.textContent = hint;
    text.append(b, small); row.append(box, text); wait.insertBefore(row, emailRow);
    return box;
  };
  $('#waitTitle').textContent = A.title;
  $('#waitlistModal p').textContent = A.text;
  const test = pick('wantTest', A.test, A.test_hint, true), mail = pick('wantMail', A.mail, A.mail_hint, false);
  const waitLabel = () => (test.checked ? (mail.checked ? A.both : A.go) : T.join);
  const sync = () => {
    const btn = wait.querySelector('.submit-btn');
    emailRow.hidden = !mail.checked; email.required = mail.checked; email.disabled = !mail.checked;
    btn.textContent = waitLabel(); btn.disabled = !test.checked && !mail.checked;
  };
  test.addEventListener('change', sync);
  mail.addEventListener('change', () => { sync(); if (mail.checked) email.focus(); });
  wait.addEventListener('reset', () => setTimeout(sync));
  /* Test only: nothing to save, go straight to the test page. */
  wait.addEventListener('submit', (e) => {
    if (mail.checked) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href = TEST_PAGE;
  });
  sync();

  const open = (id) => { opener = document.activeElement; $(id).classList.add('active'); $(id + ' input').focus(); };
  window.openWaitlistModal = (p) => { platform = p; open('#waitlistModal'); };
  window.openContactModal = () => open('#contactModal');
  window.closeModals = () => {
    document.querySelectorAll('.modal-overlay.active').forEach((m) => {
      m.classList.remove('active'); m.querySelector('form').reset(); m.querySelector('.form-message').className = 'form-message';
      if (opener) opener.focus();
    });
  };
  /* next: page to open after a successful submit, read before the form is reset */
  function wire(formId, endpoint, data, busy, ok, next = () => null) {
    $(formId).addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target, btn = form.querySelector('.submit-btn'), note = form.querySelector('.form-message');
      const idle = btn.textContent, to = next();
      btn.disabled = true; btn.textContent = busy;
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data()) });
        if (!res.ok) throw new Error(res.status);
        form.reset(); note.className = 'form-message success'; note.textContent = to ? A.saved : ok;
        setTimeout(() => { window.closeModals(); if (to) location.href = to; }, to ? 900 : 2000);
      } catch (err) {
        note.className = 'form-message error'; note.textContent = T.error;
      } finally { btn.disabled = false; btn.textContent = idle; }
    });
  }
  wire('#waitlistForm', 'https://formspree.io/f/mdalznrk', () => ({ email: email.value, platform, test: test.checked ? 'yes' : 'no' }), T.joining, T.joined,
    () => (test.checked ? TEST_PAGE : null));
  wire('#contactForm', 'https://formspree.io/f/xwvnbkpy', () => ({ email: $('#contactEmail').value, message: $('#contactMessage').value }), T.sending, T.sent);
  document.querySelectorAll('.modal-overlay').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) window.closeModals(); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.closeModals(); });
  if (location.hash === '#contact') window.openContactModal();
})();
