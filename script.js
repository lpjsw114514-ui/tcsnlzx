// 加载页：5 秒进度条，结束后淡出进入主页面
(function () {
  const DURATION = 5000;
  const loading = document.getElementById('loading');
  const bar = document.getElementById('progressBar');
  const text = document.getElementById('progressText');

  let start = null;

  function tick(now) {
    if (start === null) start = now;
    const elapsed = Math.min(now - start, DURATION);
    const percent = (elapsed / DURATION) * 100;

    bar.style.width = percent + '%';
    text.textContent = Math.round(percent) + '%';

    if (elapsed < DURATION) {
      requestAnimationFrame(tick);
    } else {
      loading.classList.add('done');
      // 加载结束才显示主页，避免图片未就绪时出现双图重叠
      document.body.classList.remove('is-loading');
      setTimeout(() => loading.remove(), 750);
    }
  }

  requestAnimationFrame(tick);
})();
