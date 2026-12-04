/* Contact form and Android waitlist (Formspree). Texts come from window.FORM_TEXT. */
(function () {
  const T = window.FORM_TEXT, $ = (s) => document.querySelector(s);
  let platform = null, opener = null;
  const open = (id) => { opener = document.activeElement; $(id).classList.add('active'); $(id + ' input').focus(); };
  window.openWaitlistModal = (p) => { platform = p; open('#waitlistModal'); };
  window.openContactModal = () => open('#contactModal');
  window.closeModals = () => {
    document.querySelectorAll('.modal-overlay.active').forEach((m) => {
      m.classList.remove('active'); m.querySelector('form').reset(); m.querySelector('.form-message').className = 'form-message';
      if (opener) opener.focus();
    });
  };
  function wire(formId, endpoint, data, idle, busy, ok) {
    $(formId).addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target, btn = form.querySelector('.submit-btn'), note = form.querySelector('.form-message');
      btn.disabled = true; btn.textContent = busy;
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data()) });
        if (!res.ok) throw new Error(res.status);
        form.reset(); note.className = 'form-message success'; note.textContent = ok; setTimeout(window.closeModals, 2000);
      } catch (err) {
        note.className = 'form-message error'; note.textContent = T.error;
      } finally { btn.disabled = false; btn.textContent = idle; }
    });
  }
  wire('#waitlistForm', 'https://formspree.io/f/mdalznrk', () => ({ email: $('#userEmail').value, platform }), T.join, T.joining, T.joined);
  wire('#contactForm', 'https://formspree.io/f/xwvnbkpy', () => ({ email: $('#contactEmail').value, message: $('#contactMessage').value }), T.send, T.sending, T.sent);
  document.querySelectorAll('.modal-overlay').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) window.closeModals(); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.closeModals(); });
  if (location.hash === '#contact') window.openContactModal();
})();
