(function () {
  'use strict';
  var ID = 'coin-rush';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var playerX = W / 2, PW = 70, score = 0, lives = 3, timeLeft = 60, running = false, raf, last;
  var items = [], spawnT = 0, keys = {};

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; timeLeft = 60; items = []; spawnT = 0; playerX = W / 2; keys = {};
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (keys.left) playerX -= 340 * dt; if (keys.right) playerX += 340 * dt;
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, playerX));
    timeLeft -= dt; if (timeLeft <= 0) { end('时间到！'); return; }
    spawnT -= dt;
    if (spawnT <= 0) { spawnT = .5 + Math.random() * .4; items.push({ x: 40 + Math.random() * (W - 80), y: -20, bomb: Math.random() < .22, sp: 200 + Math.random() * 140 }); }
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i]; it.y += it.sp * dt;
      if (it.y > H - 56 && it.y < H - 10 && Math.abs(it.x - playerX) < PW / 2 + 14) {
        if (it.bomb) { lives--; YG.bad(); if (lives <= 0) { items.splice(i, 1); end('被炸药炸到了！'); return; } }
        else { score += 20; YG.good(); }
        items.splice(i, 1); hud(); continue;
      }
      if (it.y > H + 20) items.splice(i, 1);
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#14301f'; c.fillRect(0, H - 46, W, 46);
    items.forEach(function (it) {
      c.font = '28px sans-serif'; c.textAlign = 'center';
      c.fillText(it.bomb ? '💣' : '🪙', it.x, it.y + 20);
    });
    c.fillStyle = '#a3e635'; c.fillRect(playerX - PW / 2, H - 52, PW, 16);
    c.fillStyle = '#22c55e'; c.fillRect(playerX - 10, H - 40, 20, 22);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 剩余 ' + Math.max(0, Math.ceil(timeLeft)) + 's', 12, 24);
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
