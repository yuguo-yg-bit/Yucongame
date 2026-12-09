(function () {
  'use strict';
  var ID = 'sort-by-color';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var COLORS = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc'];
  var NAMES = ['红','蓝','绿','黄','紫'];
  var BINS = 5, binW = W / BINS, mouthX = W / 2, balls = [], spawnT = 0, lives = 3, combo = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '♥' + lives;
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() { balls = []; spawnT = 0; lives = 3; combo = 0; mouthX = W / 2; }
  function spawn() { balls.push({ x: 40 + Math.random() * (W - 80), y: -20, color: YG.randInt(BINS), speed: 120 + score * .5 }); }
  function update(dt) {
    spawnT += dt;
    if (spawnT > .7) { spawnT = 0; spawn(); }
    if (keys.l) mouthX -= 300 * dt; if (keys.r) mouthX += 300 * dt;
    mouthX = Math.max(22, Math.min(W - 22, mouthX));
    for (var i = balls.length - 1; i >= 0; i--) {
      var b = balls[i];
      b.y += b.speed * dt;
      if (b.y > H - 62) {
        // 分拣口把球导向它当前所在的桶
        var bin = Math.floor(mouthX / binW);
        if (bin === b.color) { combo++; addScore(10 + combo * 2); YG.note(b.color); }
        else { combo = 0; lives--; YG.bad(); if (lives <= 0) finish('投错了', '三次错误，游戏结束'); }
        balls.splice(i, 1);
      }
    }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    // 桶
    for (var i = 0; i < BINS; i++) {
      var x = i * binW;
      c.fillStyle = COLORS[i] + '33'; c.fillRect(x + 3, H - 50, binW - 6, 46);
      c.strokeStyle = COLORS[i]; c.lineWidth = 2; c.strokeRect(x + 3, H - 50, binW - 6, 46);
      c.fillStyle = COLORS[i]; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(NAMES[i], x + binW / 2, H - 27);
    }
    // 分拣口
    c.fillStyle = 'rgba(163,230,53,.25)'; c.fillRect(mouthX - 22, H - 62, 44, 12);
    c.fillStyle = '#a3e635'; c.fillRect(mouthX - 2, H - 62, 4, 12);
    balls.forEach(function (b) { c.fillStyle = COLORS[b.color]; c.beginPath(); c.arc(b.x, b.y, 13, 0, Math.PI * 2); c.fill(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.stroke(); });
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 28);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('A/D 或左右滑动移动分拣口，把球接进同色桶 · 连击 ×' + combo, 12, 14);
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
  var keys = {};
  window.addEventListener('keydown', function (e) { if (!running) return; if (e.key === 'a' || e.key === 'ArrowLeft') keys.l = true; if (e.key === 'd' || e.key === 'ArrowRight') keys.r = true; });
  window.addEventListener('keyup', function (e) { if (e.key === 'a' || e.key === 'ArrowLeft') keys.l = false; if (e.key === 'd' || e.key === 'ArrowRight') keys.r = false; });
  cv.addEventListener('pointermove', function (e) { if (!running) return; var r = cv.getBoundingClientRect(); mouthX = (e.clientX - r.left) * W / r.width; });
  reset(); hud(); draw();
})();
