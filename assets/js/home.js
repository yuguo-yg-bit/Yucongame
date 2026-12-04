/* 首页轮播：自动播放 / 箭头 / 指示点 / 键盘 / 触摸滑动 / 悬停暂停 */
(function () {
  const root = document.getElementById('carousel');
  if (!root) return;
  const track = root.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const dots = Array.from(root.querySelectorAll('.dot-btn'));
  let index = 0;
  let timer = null;
  const DELAY = 5200;

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
  }
  function start() { stop(); timer = setInterval(() => go(index + 1), DELAY); }
  function stop() { if (timer) clearInterval(timer); timer = null; }

  root.querySelector('.prev').addEventListener('click', () => { go(index - 1); start(); });
  root.querySelector('.next').addEventListener('click', () => { go(index + 1); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); start(); }));
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { go(index - 1); start(); }
    if (e.key === 'ArrowRight') { go(index + 1); start(); }
  });
  let startX = null;
  root.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
    startX = null; start();
  }, { passive: true });
  go(0); start();
})();
