(function () {
  'use strict';
  var ID = 'neon-dodge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, lives, running, raf, last, bestAtStart, px, blocks, spawnT, tickT, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = lives;
  }
  function spawn() {
    var w = 36 + Math.random() * 46, x = Math.random() * (W - w);
    blocks.push({ x: x, y: -30, w: w, h: 16 + Math.random() * 14, c: ['#f87171', '#c084fc', '#38bdf8'][YG.randInt(3)], v: 150 + Math.random() * 110 + score * .8 });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lives = 3; running = true; px = W / 2;
    blocks = []; spawnT = 0; tickT = 0; keys = {}; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (keys.left) px -= 340 * dt; if (keys.right) px += 340 * dt;
    px = Math.max(16, Math.min(W - 16, px));
    spawnT -= dt; tickT += dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(.24, .6 - score / 2200); }
    score += dt * 12;
    var i, b;
    for (i = blocks.length - 1; i >= 0; i--) {
      b = blocks[i]; b.y += b.v * dt;
      if (b.y > H - 34 && b.y < H - 6 && px > b.x - 12 && px < b.x + b.w + 12) {
        blocks.splice(i, 1); lives--; YG.bad(); hud();
        if (lives <= 0) { finish('被霓虹方块击中。'); return; }
        continue;
      }
      if (b.y > H + 20) blocks.splice(i, 1);
    }
    if (Math.floor(tickT) !== Math.floor(tickT - dt)) hud();
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#080d16'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(129,140,248,.09)';
    for (var i = 0; i < 10; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, H); c.stroke(); }
    blocks.forEach(function (b) {
      c.fillStyle = b.c; c.globalAlpha = .85; c.fillRect(b.x, b.y, b.w, b.h); c.globalAlpha = 1;
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(b.x, b.y, b.w, 3);
    });
    c.fillStyle = '#a3e635'; c.shadowColor = '#a3e635'; c.shadowBlur = 16;
    c.beginPath(); c.arc(px, H - 20, 12, 0, Math.PI * 2); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left';
    c.fillText('得分 = 存活时间 · 速度会逐渐加快', 12, 22);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * W; });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; lives = 3; px = W / 2; blocks = []; hud(); draw();
})();