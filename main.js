// Progressive enhancement. All content is in the HTML; this only adds motion.
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function init(root) {
  if (!root || reduce() || typeof IntersectionObserver === 'undefined') return () => {};
  root.classList.add('d-js');
  const cleanups = [];

  const reveals = root.querySelectorAll('[data-reveal]');
  reveals.forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * 60}ms`));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const c = e.target.querySelector('[data-count]');
      if (c) count(c);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  reveals.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());

  function count(el) {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const final = `${end}${suffix}`;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = p < 1 ? `${v}${suffix}` : final;
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = `0${suffix}`;
    requestAnimationFrame(tick);
  }
  return () => cleanups.forEach((f) => f());
}
