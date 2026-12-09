(function () {
  'use strict';
  var ID = 'balloon-lift';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var bx = W / 2, by = H - 80, screenY = 0, obstacles = [], coins = [], lv = 1, alive = true, left = false, right = false;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = lv + '段';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '坠毁');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function genChunk(base) {
    // 生成一段障碍与金币
    for (var k = 0; k < 3; k++) {
      var y = base - k * 130;
      obstacles.push({ x: 60 + Math.random() * (W - 120), y: y, w: 70 + Math.random() * 90, h: 22 });
      obstacles.push({ x: 60 + Math.random() * (W - 120), y: y - 45, w: 60 + Math.random() * 70, h: 20 });
      coins.push({ x: 40 + Math.random() * (W - 80), y: y - 20, got: false });
    }
  }
  function reset() {
    bx = W / 2; by = H - 80; screenY = 0; lv = 1; alive = true; left = false; right = false;
    obstacles = []; coins = []; genChunk(-200);
  }
  function update(dt) {
    if (!alive) return;
    var lift = 170;
    by -= lift * dt; screenY += lift * dt;
    if (left) bx -= 250 * dt; if (right) bx += 250 * dt;
    bx = Math.max(30, Math.min(W - 30, bx));
    obstacles.forEach(function (o) { o.y += lift * dt; });
    coins.forEach(function (o) { o.y += lift * dt; });
    // 碰撞
    obstacles.forEach(function (o) {
      if (by + 18 > o.y - o.h / 2 && by - 18 < o.y + o.h / 2 && bx + 16 > o.x - o.w / 2 && bx - 16 < o.x + o.w / 2) {
        alive = false; YG.bad(); finish('撞上障碍', '上升了 ' + Math.round(screenY) + ' 米');
      }
    });
    coins.forEach(function (o) {
      if (!o.got && Math.hypot(bx - o.x, by - o.y) < 26) { o.got = true; addScore(15); YG.note(YG.randInt(8)); }
    });
    obstacles = obstacles.filter(function (o) { return o.y < H + 60; });
    coins = coins.filter(function (o) { return o.y < H + 60 && !o.got; });
    // 显示进度
    if (Math.floor(screenY / 600) + 1 > lv) { lv = Math.floor(screenY / 600) + 1; addScore(50); }
    // 补充
    var minY = Math.min.apply(null, obstacles.map(function (o) { return o.y; }).concat([H]));
    if (minY > -100) genChunk(minY - 40);
  }
  function draw() {
    c.fillStyle = '#0a1c2a'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(125,211,252,.08)';
    for (var y = 0; y < H; y += 50) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    obstacles.forEach(function (o) {
      c.fillStyle = '#94a3b8'; c.fillRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h);
      c.fillStyle = '#64748b'; c.fillRect(o.x - o.w / 2, o.y + o.h / 2 - 4, o.w, 4);
    });
    coins.forEach(function (o) { if (!o.got) { c.fillStyle = '#facc15'; c.beginPath(); c.arc(o.x, o.y, 10, 0, Math.PI * 2); c.fill(); } });
    // 气球
    c.strokeStyle = '#86efac'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(bx, by - 12); c.lineTo(bx, by + 14); c.stroke();
    c.fillStyle = '#f87171'; c.beginPath(); c.ellipse(bx, by - 30, 20, 26, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#dc2626'; c.fillRect(bx - 2, by - 6, 4, 6);
    c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(bx, by + 22, 10, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 28);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('左右移动躲尖刺云、吃金币 · 高度 ' + Math.round(screenY) + 'm', 12, 14);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft' || e.key === 'a') { left = true; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd') { right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a') left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') right = false;
  });
  cv.addEventListener('pointermove', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect(); bx = (e.clientX - r.left) * W / r.width;
  });
  reset(); hud(); draw();
})();
