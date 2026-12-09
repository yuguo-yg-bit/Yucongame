(function () {
  'use strict';
  var ID = 'paddle-hero';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var PW = 110, PH = 16, paddleX = W / 2, ballX = W / 2, ballY = H - 60, vx = 0, vy = 0, BALLR = 9;
  var score = 0, lives = 3, running = false, raf, last, bricks = [], keys = {}, level = 1, stuck = true;

  function genBricks() {
    bricks = [];
    var cols = 9, rows = 4, bw = 74, bh = 26, ox = (W - cols * bw) / 2, oy = 50;
    for (var r = 0; r < rows; r++) for (var col = 0; col < cols; col++) bricks.push({ x: ox + col * bw, y: oy + r * bh, w: bw - 4, h: bh - 4, alive: true, c: (r + col) % 5 });
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; level = 1; genBricks(); paddleX = W / 2; stuck = true; keys = {};
    ballX = paddleX; ballY = H - 60; vx = 0; vy = 0;
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '通过 ' + (level - 1) + ' 关，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function launch() { if (stuck && running) { stuck = false; vy = -330; vx = (Math.random() - .5) * 160; YG.click(); } }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (keys.left) paddleX -= 420 * dt; if (keys.right) paddleX += 420 * dt;
    paddleX = Math.max(PW / 2, Math.min(W - PW / 2, paddleX));
    if (stuck) { ballX = paddleX; ballY = H - 60 - PH / 2 - BALLR; draw(); raf = requestAnimationFrame(tick); return; }
    ballX += vx * dt; ballY += vy * dt;
    if (ballX < BALLR) { ballX = BALLR; vx = Math.abs(vx); }
    if (ballX > W - BALLR) { ballX = W - BALLR; vx = -Math.abs(vx); }
    if (ballY < BALLR) { ballY = BALLR; vy = Math.abs(vy); }
    if (ballY > H - 60 - PH / 2 - BALLR && ballY < H - 40 && vy > 0 && Math.abs(ballX - paddleX) < PW / 2 + BALLR) {
      ballY = H - 60 - PH / 2 - BALLR;
      var off = (ballX - paddleX) / (PW / 2);
      vx = off * 300; vy = -Math.sqrt(Math.max(200 * 200, 330 * 330 - vx * vx)); YG.click();
    }
    for (var i = 0; i < bricks.length; i++) {
      var b = bricks[i]; if (!b.alive) continue;
      if (ballX > b.x && ballX < b.x + b.w && ballY > b.y && ballY < b.y + b.h) {
        b.alive = false; score += 10; YG.good(); hud();
        var overlapX = Math.min(ballX - b.x, b.x + b.w - ballX), overlapY = Math.min(ballY - b.y, b.y + b.h - ballY);
        if (overlapX < overlapY) vx = -vx; else vy = -vy;
        break;
      }
    }
    if (ballY > H + 20) {
      lives--; YG.bad(); hud();
      if (lives <= 0) { end('球掉下去了！'); return; }
      stuck = true; ballX = paddleX; ballY = H - 60;
    }
    var alive = bricks.some(function (b) { return b.alive; });
    if (!alive) { level++; score += 200; genBricks(); stuck = true; ballX = paddleX; ballY = H - 60; hud(); YG.good(); }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    var COLORS = ['#22c55e', '#a3e635', '#f4c95d', '#7dd3fc', '#f472b6'];
    bricks.forEach(function (b) { if (b.alive) { c.fillStyle = COLORS[b.c]; c.fillRect(b.x, b.y, b.w, b.h); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(b.x, b.y, b.w, 5); } });
    c.fillStyle = '#a3e635'; c.fillRect(paddleX - PW / 2, H - 60, PW, PH);
    c.fillStyle = '#eafff2'; c.beginPath(); c.arc(ballX, ballY, BALLR, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 第 ' + level + ' 关 · 得分 ' + score, 12, 24);
    if (stuck) { c.fillStyle = '#f4c95d'; c.textAlign = 'center'; c.font = '16px sans-serif'; c.fillText('点击 / 空格 发球', W / 2, 300); }
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    if (k === ' ') { launch(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    if (stuck) { launch(); return; }
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    paddleX = Math.max(PW / 2, Math.min(W - PW / 2, mx));
  });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    paddleX = Math.max(PW / 2, Math.min(W - PW / 2, mx));
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
