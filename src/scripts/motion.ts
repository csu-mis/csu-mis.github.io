/**
 * 全站互動：頁首捲動後加陰影；.reveal 進場（只用在少數區塊）。
 * 系統開啟「減少動態」時直接顯示內容。
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const items = [...document.querySelectorAll<HTMLElement>('.reveal')];
if (reduceMotion || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  items.forEach((el) => observer.observe(el));
  window.setTimeout(() => items.forEach((el) => el.classList.add('is-visible')), 4000);
}
