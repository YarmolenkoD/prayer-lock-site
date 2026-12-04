(function () {
  const $ = (s) => document.querySelector(s);
  const L = window.L, fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const APPS = [
    ['Instagram', 'radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 62%,#285AEB 92%)', '<rect x="12" y="12" width="40" height="40" rx="12" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="32" cy="32" r="9.5" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="43.5" cy="20.5" r="3.2" fill="#fff"/>'],
    ['TikTok', '#0b0b0f', '<path d="M35 12h7c1 7 5 11 12 12v7c-5 0-9-1-12-4v14a14 14 0 11-14-14v8a6.5 6.5 0 106.5 6.5V12z" fill="#fff"/>'],
    ['YouTube', '#fff', '<rect x="9" y="17" width="46" height="31" rx="9" fill="#f00"/><path d="M27 25l14 7.5L27 40z" fill="#fff"/>'],
    ['Facebook', '#1877F2', '<path d="M36 64V42h8l2-10H36v-4c0-4 2-6 7-6h4v-9c-2 0-5-1-8-1-9 0-14 5-14 14v6h-8v10h8v22z" fill="#fff"/>'],
    ['Snapchat', '#FFFC00', '<path d="M32 12c10 0 14 8 13 19l6 1c1 3-3 4-5 5 2 6 7 9 11 10-1 3-6 3-8 4l-1 3c-4-1-7 0-9 2-4 3-10 3-14 0-2-2-5-3-9-2l-1-3c-2-1-7-1-8-4 4-1 9-4 11-10-2-1-6-2-5-5l6-1c-1-11 3-19 14-19z" fill="#fff" stroke="#111" stroke-width="2.5"/>'],
  ];

  /* Hero: tiny physics (gravity, walls, circle collisions, drag and throw). */
  const play = $('#play'), counter = $('#counter'), lead = $('#lead');
  const small = innerWidth < 700, total = small ? 8 : 10;
  const bodies = Array.from({ length: total }, (_, i) => {
    const [name, bg, glyph] = APPS[i % APPS.length];
    const z = (small ? 52 : 100) + (i % 3) * (small ? 6 : 17), el = document.createElement('button');
    el.type = 'button'; el.className = 'ico'; el.style.setProperty('--z', z + 'px');
    el.innerHTML = `<svg viewBox="0 0 64 64" style="background:${bg}" aria-hidden="true">${glyph}</svg>`;
    el.setAttribute('aria-label', fill(L.lock_app, { app: name })); el.setAttribute('aria-pressed', 'false'); play.appendChild(el);
    return { el, r: z / 2, x: (i + .5) / total * play.clientWidth, y: reduce ? play.clientHeight : -i * 120, vx: i % 2 ? 2 : -2, vy: 0, a: (i * 37) % 40 - 20, drag: false };
  });
  const count = () => {
    const n = bodies.filter((b) => b.el.classList.contains('locked')).length;
    counter.textContent = fill(L.counter, { n, total });
    if (n === total) lead.textContent = L.done;
  };
  const lock = (b, on) => { b.el.classList.toggle('locked', on); b.el.setAttribute('aria-pressed', on); b.vy = -13; count(); };
  bodies.forEach((b) => {
    let moved = 0, lx = 0, ly = 0;
    b.el.addEventListener('pointerdown', (e) => { b.drag = true; moved = 0; lx = e.clientX; ly = e.clientY; b.el.setPointerCapture(e.pointerId); });
    b.el.addEventListener('pointermove', (e) => { if (!b.drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); b.x += dx; b.y += dy; b.vx = dx; b.vy = dy; });
    const up = () => { b.drag = false; };
    b.el.addEventListener('pointerup', up); b.el.addEventListener('pointercancel', up);
    b.el.addEventListener('click', () => { if (moved < 6) lock(b, !b.el.classList.contains('locked')); moved = 0; });
  });
  count();
  $('#lockall').addEventListener('click', () => bodies.forEach((b, i) => setTimeout(() => lock(b, true), i * 90)));

  function step() {
    const W = play.clientWidth, H = play.clientHeight - 30;
    for (const b of bodies) {
      if (!b.drag) { b.vy += .55; b.vx *= .992; b.x += b.vx; b.y += b.vy; b.a += b.vx * .35; }
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .7; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .7; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = Math.abs(b.vy) < 2 ? 0 : -b.vy * .55; b.vx *= .93; }
    }
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const p = bodies[i], q = bodies[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, min = p.r + q.r;
      if (d >= min) continue;
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      if (!p.drag) { p.x -= nx * push; p.y -= ny * push; }
      if (!q.drag) { q.x += nx * push; q.y += ny * push; }
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rel > 0) continue;
      const k = rel * .75; p.vx += k * nx; p.vy += k * ny; q.vx -= k * nx; q.vy -= k * ny;
    }
  }
  /* Fixed 60 Hz steps so 120 Hz screens do not run twice as fast; idle while off screen. */
  let visible = true, last = 0, acc = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(play);
  function frame(now) {
    acc += Math.min(100, now - (last || now)); last = now;
    if (visible) {
      while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; }
      for (const b of bodies) b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px) rotate(${b.a}deg)`;
    } else acc = 0;
    requestAnimationFrame(frame);
  }
  step(); requestAnimationFrame(frame);

  /* Sticky buy bar: only once the hero is gone, and not over the final call to action. */
  const dock = $('#dock'), seen = new Map();
  const dockIO = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting)); dock.classList.toggle('off', [...seen.values()].some(Boolean)); });
  [play, $('.dial'), $('#pricing'), $('.end'), $('footer')].forEach((el) => dockIO.observe(el));

  /* Video: plays only while on screen; the button always wins. */
  const film = $('#film'), toggle = $('#filmToggle');
  let paused = reduce;
  const label = () => { toggle.textContent = film.paused ? '▶' : '❚❚'; toggle.setAttribute('aria-label', film.paused ? L.play : L.pause); };
  film.addEventListener('play', label); film.addEventListener('pause', label);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !paused) film.play().catch(label); else film.pause(); }, { threshold: .35 }).observe(film);
  toggle.addEventListener('click', () => { paused = !film.paused; if (paused) film.pause(); else film.play().catch(label); });
  label();

  /* Language picker closes on outside tap and Escape. */
  const langBox = $('#lang');
  document.addEventListener('click', (e) => { if (!langBox.contains(e.target)) langBox.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && langBox.open) { langBox.open = false; langBox.querySelector('summary').focus(); } });

  /* Marquee */
  const words = L.tape;
  $('#tape').innerHTML = [...words, ...words, ...words, ...words].map((w) => `<span>${w}</span><span>✦</span>`).join('');

  /* Phone time calculator: hours a day → whole days a year. */
  const out = $('#days'); let shown = +out.textContent, raf = 0;
  $('#opts').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#opts button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    const to = Math.round(b.dataset.h * 365 / 24); cancelAnimationFrame(raf);
    (function go() { shown += Math.sign(to - shown); out.textContent = shown; if (shown !== to) raf = requestAnimationFrame(go); })();
  });

  if (window.ART) document.querySelectorAll('[data-art]').forEach((el) => { el.innerHTML = window.ART[el.dataset.art]; });
})();
