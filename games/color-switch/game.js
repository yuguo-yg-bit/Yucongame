/* 颜色切换 · 切换球色穿过同色障碍环 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'color-switch';
  var COLORS = ['#22c55e', '#f87171', '#60a5fa', '#f4c95d'];
  var ball = { x: W / 2, y: 90, color: 0 }, rings = [], score = 0, level = 0, passed = 0;
  var running = false, raf = 0, last = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function build() {
    rings = [];
    for (var i = 0; i < 5; i++) {
      rings.push({ y: 250 + i * 110, color: YG.randInt(COLORS.length), passed: false, gap: 76 });
    }
    ball = { x: W / 2, y: 90, color: 0 }; passed = 0;
  }
  function start() {
    score = 0; level = 1; build(); running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '点击画面 / 空格切换颜色 · 穿过同色缺口'; hud(); last = performance.now();
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '撞到障碍了';
    $('ovText').textContent = '得分 ' + score + ' · 通过 ' + (level - 1) + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function switchColor() { if (running) { ball.color = (ball.color + 1) % COLORS.length; YG.click(); } }
  function update(dt) {
    ball.y += (140 + level * 12) * dt;
    for (var i = 0; i < rings.length; i++) {
      var r = rings[i];
      if (!r.passed && ball.y >= r.y && ball.y <= r.y + 14) {
        r.passed = true;
        if (ball.color === r.color) { passed++; score += 25 + level * 3; YG.good(); hud(); }
        else { end(); return; }
      }
    }
    if (passed >= rings.length) { level++; score += 150; build(); YG.good(); hud(); }
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.05)'; for (var y = 0; y < H; y += 28) ctx.fillRect(0, y, W, 1);
    rings.forEach(function (r) {
      var rw = 150, rh = 16, x = (W - rw) / 2;
      ctx.fillStyle = COLORS[r.color];
      ctx.fillRect(x, r.y, (rw - r.gap) / 2, rh);
      ctx.fillRect(x + (rw + r.gap) / 2, r.y, (rw - r.gap) / 2, rh);
      ctx.globalAlpha = .35; ctx.fillRect(x + (rw - r.gap) / 2, r.y, r.gap, 3); ctx.globalAlpha = 1;
    });
    ctx.fillStyle = COLORS[ball.color]; ctx.beginPath(); ctx.arc(ball.x, ball.y, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#eafff2'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '13px sans-serif'; ctx.fillText('当前颜色', W / 2, 36);
    ctx.fillStyle = COLORS[ball.color]; ctx.fillRect(W / 2 - 40, 50, 80, 8);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  document.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'ArrowUp') { switchColor(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', switchColor);
  $('ctrl').addEventListener('click', function (e) { var b = e.target.closest('[data-key="a"]'); if (b) switchColor(); });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
