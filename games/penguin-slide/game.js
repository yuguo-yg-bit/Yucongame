(function () {
  'use strict';
  var ID = 'penguin-slide';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var playerX = W / 2, PW = 50, score = 0, lives = 3, running = false, raf, last, spawnT = 0, elapsed = 0, keys = {}, fish = 0;
  var obs = [];

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; obs = []; spawnT = 0; elapsed = 0; playerX = W / 2; keys = {}; fish = 0;
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '吃鱼 ' + fish + ' 条，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    if (keys.left) playerX -= 360 * dt; if (keys.right) playerX += 360 * dt;
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, playerX));
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(.3, .7 - elapsed * .005);
      var isFish = Math.random() < .65;
      obs.push({ x: 40 + Math.random() * (W - 80), y: -20, sp: 240 + Math.random() * 130 + elapsed, fish: isFish });
    }
    for (var i = obs.length - 1; i >= 0; i--) {
      var o = obs[i]; o.y += o.sp * dt;
      if (o.y > 400 && o.y < 458 && Math.abs(o.x - playerX) < PW / 2 + 14) {
        if (o.fish) { fish++; score += 20; YG.good(); }
        else { lives--; YG.bad(); if (lives <= 0) { obs.splice(i, 1); end('撞上冰山！'); return; } }
        obs.splice(i, 1); hud(); continue;
      }
      if (o.y > H + 20) obs.splice(i, 1);
    }
    score += dt * 6; hud();
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0b1a24'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#123040'; c.fillRect(0, H - 44, W, 44);
    c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2;
    for (var i = 0; i < 16; i++) { var yy = (i * 40 + elapsed * 120) % H; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy + 10); c.stroke(); }
    obs.forEach(function (o) { c.font = '28px sans-serif'; c.textAlign = 'center'; c.fillText(o.fish ? '🐟' : '🧊', o.x, o.y + 16); });
    c.fillStyle = '#eafff2'; c.beginPath(); c.ellipse(playerX, H - 50, 20, 16, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0a1710'; c.beginPath(); c.arc(playerX + 10, H - 56, 2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f4c95d'; c.beginPath(); c.moveTo(playerX + 18, H - 50); c.lineTo(playerX + 28, H - 47); c.lineTo(playerX + 18, H - 44); c.fill();
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 鱼 ' + fish + ' · 得分 ' + Math.floor(score), 12, 24);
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
