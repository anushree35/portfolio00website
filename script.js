/* ── Boot loader ── */
const BOOT_MSGS = ['Loading...', 'Building layout...', 'Initializing...', 'Almost there...', 'Welcome.'];

(function boot() {
  const bar    = document.getElementById('loader-bar');
  const status = document.getElementById('loader-status');
  const loader = document.getElementById('loader');
  if (!loader) return;

  document.body.style.overflow = 'hidden';
  let pct = 0, msgIdx = 0;

  const tick = setInterval(() => {
    pct = Math.min(100, pct + Math.random() * 16 + 5);
    bar.style.width = pct + '%';

    const idx = Math.min(Math.floor((pct / 100) * BOOT_MSGS.length), BOOT_MSGS.length - 1);
    if (idx !== msgIdx) { msgIdx = idx; status.textContent = BOOT_MSGS[msgIdx]; }

    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        reveal();
      }, 400);
    }
  }, 70);
})();

/* ── Scrolled nav ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  reveal();
}, { passive: true });

/* ── Scroll reveal ── */
function reveal() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.93)
      el.classList.add('visible');
  });
}

/* ── 3D tilt on cards ── */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width  / 2) / rect.width)  *  10;
    card.style.transition = 'transform 0.08s ease';
    card.style.transform  = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease';
    card.style.transform  = '';
  });
});

/* ── Experience accordion ── */
function toggleTL(item) {
  item.classList.toggle('open');
}
