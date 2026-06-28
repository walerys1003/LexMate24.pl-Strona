// ─── Live clock ─────────────────────────────────────────────
function tickClock() {
  const el = document.getElementById('clock');
  if (!el) return;
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
tickClock();
setInterval(tickClock, 1000);

// ─── Counters animate when in view ──────────────────────────
const fmt = new Intl.NumberFormat('pl-PL');
const counters = document.querySelectorAll('.counter-num[data-target]');
const animateCounter = (el) => {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2200;
  const start = performance.now();
  const ease = t => 1 - Math.pow(1 - t, 3);
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const val = Math.floor(target * ease(t));
    el.textContent = fmt.format(val);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
counters.forEach(c => io.observe(c));

// ─── Reveal on scroll ───────────────────────────────────────
const revealEls = document.querySelectorAll('.section-head, .manifest-h, .skala-card, .product-title, .product-lede, .product-stats, .product-ai, .device-frame, .ai-doc, .product-stack, .tech-h, .step, .promise, .founder-h, .founder-stats, .founder-quote, .cta-h, .eco-h, .eco-pill, .para');
revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .8s cubic-bezier(.2,.7,.2,1) ${Math.min(i*0.02, 0.2)}s, transform .8s cubic-bezier(.2,.7,.2,1) ${Math.min(i*0.02, 0.2)}s`;
});
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revealIO.observe(el));

// ─── Subtle parallax on portrait stamp ──────────────────────
const stamp = document.querySelector('.portrait-stamp');
if (stamp) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    stamp.style.transform = `rotate(${-12 + Math.sin(y * 0.002) * 4}deg)`;
  }, { passive: true });
}
