(function () {
  'use strict';
  var ID = 'stack-cup';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var stack = [], falling = null, x = W / 2, vx = 130, height = 0, best = 0, combo = 0;
  var CUPW = 62, CUPH = 30;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '高' + height;
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '倒了');
    $('ovText').textContent = (text || '') + '　得分 ' + score + '　最高 ' + height + ' 层' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() { stack = []; falling = null; x = W / 2; vx = 130; height = 0; combo = 0; drop(); }
  function drop() {
    var top = stack.length ? stack[stack.length - 1] : { x: W / 2, y: H - 60 };
    var off = (Math.random() < .5 ? -1 : 1) * (70 + Math.random() * 30);
    vx = (top.x + off < W / 2 ? 1 : -1) * 115;
    falling = { x: top.x + off, y: 40, vy: 0 };
  }
  function land() {
    var top = stack.length ? stack[stack.length - 1] : { x: W / 2 };
    var diff = Math.abs(falling.x - top.x);
    if (diff > CUPW) { YG.bad(); finish('没叠上', '偏差 ' + Math.round(diff) + 'px'); return; }
    var off = falling.x - top.x;
    // 完美叠加判定
    if (Math.abs(off) < 7) { combo++; addScore(30 + combo * 10); YG.good(); }
    else { combo = 0; addScore(10); YG.click(); }
    if (Math.abs(off) > CUPW * .45) {
      // 偏移过大，整体开始摇晃但仍可继续（简化：扣分并继续）
      score = Math.max(0, score - 5);
    }
    stack.push({ x: top.x + off * .7, y: H - 60 - stack.length * CUPH });
    height = stack.length; vx += 8;
    drop();
  }
  function update(dt) {
    if (!falling) return;
    falling.x += vx * dt;
    if (falling.x < CUPW / 2) { falling.x = CUPW / 2; vx *= -1; }
    if (falling.x > W - CUPW / 2) { falling.x = W - CUPW / 2; vx *= -1; }
    var targetY = H - 60 - stack.length * CUPH;
    falling.vy += 900 * dt; falling.y += falling.vy * dt;
    if (falling.y >= targetY) { falling.y = targetY; land(); }
  }
  function drawCup(cx, cy, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(cx - CUPW / 2, cy - CUPH); c.lineTo(cx + CUPW / 2, cy - CUPH); c.lineTo(cx + CUPW * .36, cy); c.lineTo(cx - CUPW * .36, cy); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.stroke();
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0e2b1c'; c.fillRect(0, H - 58, W, 58);
    stack.forEach(function (s, i) { drawCup(s.x, s.y, i % 2 ? '#22c55e' : '#16a34a'); });
    if (falling) drawCup(falling.x, falling.y, '#a3e635');
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 28);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('空格 / 点击 放下杯子 · 对准叠加有连击加分 · 已叠 ' + height + ' 层', 12, 14);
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
  function doDrop() { if (running && falling) falling.vy = 620; }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { doDrop(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', function (e) { doDrop(); e.preventDefault(); });
  reset(); hud(); draw();
})();
