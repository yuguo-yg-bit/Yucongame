(function () {
  'use strict';
  var ID = 'star-catcher';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, lives, time, running, raf, last, bestAtStart, bx, items, spawnT, combo, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = lives;
  }
  function spawn() {
    var rock = Math.random() < .28;
    items.push({ x: 24 + Math.random() * (W - 48), y: -20, vy: 120 + Math.random() * 130 + score / 30, rock: rock, spin: Math.random() * 6 });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lives = 3; time = 60; combo = 0; running = true;
    bx = W / 2; items = []; spawnT = 0; keys = {}; hud();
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
    time -= dt; if (time <= 0) { finish('坚持满 60 秒。'); return; }
    if (keys.left) bx -= 360 * dt; if (keys.right) bx += 360 * dt;
    bx = Math.max(42, Math.min(W - 42, bx));
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = .42 + Math.random() * .4; }
    var i, it;
    for (i = items.length - 1; i >= 0; i--) {
      it = items[i]; it.y += it.vy * dt; it.spin += dt * 3;
      if (it.y > H - 50 && it.y < H - 20 && Math.abs(it.x - bx) < 42) {
        if (it.rock) {
          lives--; combo = 0; YG.bad(); hud(); items.splice(i, 1);
          if (lives <= 0) { finish('篮子被陨石砸坏了。'); return; }
        } else {
          combo++; score += 10 + Math.min(9, combo * 2); YG.good(); hud(); items.splice(i, 1);
        }
        continue;
      }
      if (it.y > H + 20) { if (!it.rock) combo = 0; items.splice(i, 1); }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#07130d'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 40; i++) {
      var sx = (i * 97 + 31) % W, sy = (i * 53 + 17) % (H - 80);
      c.fillStyle = 'rgba(163,230,53,' + (.15 + (i % 4) * .12) + ')'; c.fillRect(sx, sy, 2, 2);
    }
    items.forEach(function (it) {
      if (it.rock) {
        c.fillStyle = '#9ca3af'; c.beginPath(); c.arc(it.x, it.y, 14, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#4b5563'; c.beginPath(); c.arc(it.x + 5, it.y + 4, 4, 0, Math.PI * 2); c.fill();
      } else {
        c.save(); c.translate(it.x, it.y); c.rotate(it.spin);
        c.fillStyle = '#facc15'; c.beginPath();
        for (var k = 0; k < 10; k++) { var a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 6 : 14; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        c.closePath(); c.fill(); c.restore();
      }
    });
    c.fillStyle = '#a3e635'; c.beginPath(); c.moveTo(bx - 42, H - 44); c.lineTo(bx + 42, H - 44); c.lineTo(bx + 30, H - 14); c.lineTo(bx - 30, H - 14); c.closePath(); c.fill();
    c.fillStyle = '#8fae9e'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('剩余 ' + Math.max(0, Math.ceil(time)) + 's · 连击 ×' + Math.max(1, combo), 12, 22);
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
  cv.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); bx = (e.clientX - r.left) / r.width * W; });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; lives = 3; time = 60; combo = 0; bx = W / 2; items = []; hud(); draw();
})();