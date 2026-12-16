export const scroller = { lenis: null };
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToId(id, e) {
  const el = document.querySelector(id);
  if (!el) return;
  if (e) e.preventDefault();
  if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: id === '#hero' ? 0 : -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

let toastTimer;
export function toast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
}
