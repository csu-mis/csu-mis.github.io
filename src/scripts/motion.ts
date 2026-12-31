/**
 * 全站互動效果：
 * - 頁首捲動後縮小
 * - 背景游標聚光、卡片滑鼠聚光（寫入 CSS 變數 --mx/--my）
 * - 捲動進場（.reveal，[data-stagger] 內的子項依序出現）
 * - 數字跑動（[data-count]）
 * - hero 系徽跟著滑鼠微傾（[data-tilt]）
 * 系統開啟「減少動態」時，只保留頁首狀態與直接顯示內容。
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;

// 頁首
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// 捲動進場
const items = [...document.querySelectorAll<HTMLElement>('.reveal')];
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
  [...group.querySelectorAll<HTMLElement>(':scope > .reveal')].forEach((child, i) => {
    child.style.setProperty('--stagger', String(i));
  });
});

const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || reduceMotion) return;
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 4))));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};

if (reduceMotion || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  items.forEach((el) => observer.observe(el));
  // 保險：直接跳到頁尾等情況，6 秒後全部顯示
  window.setTimeout(() => items.forEach((el) => el.classList.add('is-visible')), 6000);
}

if (finePointer && !reduceMotion) {
  root.classList.add('has-pointer');
  const spot = document.querySelector<HTMLElement>('[data-spot]');
  const tilt = document.querySelector<HTMLElement>('[data-tilt]');
  let x = 0;
  let y = 0;
  let queued = false;

  const render = () => {
    queued = false;
    spot?.style.setProperty('--spot-x', `${x}px`);
    spot?.style.setProperty('--spot-y', `${y}px`);
    if (tilt) {
      const r = tilt.getBoundingClientRect();
      const dx = (x - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (y - (r.top + r.height / 2)) / window.innerHeight;
      tilt.style.setProperty('--tilt-x', `${(-dy * 14).toFixed(2)}deg`);
      tilt.style.setProperty('--tilt-y', `${(dx * 18).toFixed(2)}deg`);
    }
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(render);
      }
    },
    { passive: true }
  );

  // 卡片聚光：只在滑鼠所在的卡片上更新
  document.addEventListener(
    'pointermove',
    (event) => {
      const card = (event.target as HTMLElement).closest?.<HTMLElement>('.card, .document-link, .officer-row');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - r.left}px`);
      card.style.setProperty('--my', `${event.clientY - r.top}px`);
    },
    { passive: true }
  );
}
