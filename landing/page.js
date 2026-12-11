/* Inner pages: fill drawn illustrations and mark the header when the page scrolls. */
(function () {
  if (window.ART) document.querySelectorAll('[data-art]').forEach((el) => { el.innerHTML = window.ART[el.dataset.art] || ''; });
  const top = document.querySelector('.top');
  if (top) addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 10), { passive: true });
})();
