(function () {
  'use strict';
  var ID = 'dodge-rain';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var playerX = W / 2, PW = 56, score = 0, lives = 3, running = false, raf, last, spawnT = 0, elapsed = 0, keys = {};
  var drops = [];

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; drops = []; spawnT = 0; elapsed = 0; playerX = W / 2; keys = {};
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '存活 ' + Math.floor(elapsed) + ' 秒，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    if (keys.left) playerX -= 330 * dt; if (keys.right) playerX += 330 * dt;
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, playerX));
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(.16, .6 - elapsed * .006);
      var n = 1 + Math.floor(elapsed / 30); if (n > 3) n = 3;
      for (var k = 0; k < n; k++) drops.push({ x: 20 + Math.random() * (W - 40), y: -20, sp: 260 + Math.random() * 180 + elapsed * 2, ice: Math.random() < .4 });
    }
    for (var i = drops.length - 1; i >= 0; i--) {
      var d = drops[i]; d.y += d.sp * dt;
      if (d.y > H - 54 && d.y < H - 4 && Math.abs(d.x - playerX) < PW / 2 + 10) {
        lives--; YG.bad(); drops.splice(i, 1);
        if (lives <= 0) { end('被砸中了！'); return; }
        hud(); continue;
      }
      if (d.y > H + 20) { score += 2; drops.splice(i, 1); hud(); }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#07131c'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(125,211,252,.08)'; c.lineWidth = 1;
    for (var i = 0; i < 30; i++) { var rx = (i * 53) % W; c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx - 12, H); c.stroke(); }
    drops.forEach(function (d) {
      c.fillStyle = d.ice ? '#bae6fd' : '#7dd3fc';
      c.beginPath(); c.ellipse(d.x, d.y, 4, 11, 0, 0, Math.PI * 2); c.fill();
    });
    c.fillStyle = '#a3e635'; c.fillRect(playerX - PW / 2, H - 46, PW, 14);
    c.fillStyle = '#eafff2'; c.beginPath(); c.arc(playerX, H - 52, 12, Math.PI, 0); c.fill();
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 存活 ' + Math.floor(elapsed) + 's', 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, mx));
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, mx));
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
