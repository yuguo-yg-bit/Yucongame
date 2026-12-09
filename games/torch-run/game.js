(function () {
  'use strict';
  var ID = 'torch-run';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var playerX = W / 2, PW = 52, torch = 100, score = 0, running = false, raf, last, spawnT = 0, elapsed = 0, keys = {};
  var items = [];

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = Math.max(0, Math.ceil(torch)); $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; torch = 100; items = []; spawnT = 0; elapsed = 0; playerX = W / 2; keys = {};
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '，坚持 ' + Math.floor(elapsed) + ' 秒。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    if (keys.left) playerX -= 340 * dt; if (keys.right) playerX += 340 * dt;
    playerX = Math.max(PW / 2, Math.min(W - PW / 2, playerX));
    torch -= 13 * dt; if (torch <= 0) { end('火把熄灭了！'); return; }
    spawnT -= dt;
    if (spawnT <= 0) { spawnT = .4 + Math.random() * .3; items.push({ x: 40 + Math.random() * (W - 80), y: -20, sp: 210 + Math.random() * 120, fire: Math.random() < .78 }); }
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i]; it.y += it.sp * dt;
      if (it.y > H - 56 && it.y < H - 8 && Math.abs(it.x - playerX) < PW / 2 + 14) {
        if (it.fire) { torch = Math.min(100, torch + 16); score += 15; YG.good(); }
        else { torch -= 20; score = Math.max(0, score - 10); YG.bad(); }
        items.splice(i, 1); hud(); continue;
      }
      if (it.y > H + 20) items.splice(i, 1);
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    var shade = Math.max(0, Math.min(1, torch / 100));
    c.fillStyle = '#050a06'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0f2417'; c.fillRect(0, H - 44, W, 44);
    items.forEach(function (it) { c.font = '26px sans-serif'; c.textAlign = 'center'; c.fillText(it.fire ? '🔥' : '💧', it.x, it.y + 18); });
    c.fillStyle = '#a3e635'; c.fillRect(playerX - PW / 2, H - 50, PW, 14);
    c.fillStyle = '#eafff2'; c.fillRect(playerX - 9, H - 38, 18, 20);
    if (torch > 0) {
      c.fillStyle = 'rgba(244,201,93,' + (.35 * shade) + ')';
      c.beginPath(); c.arc(playerX, H - 58, 40 + Math.sin(elapsed * 12) * 4, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#f4c95d'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('火把 ' + Math.max(0, Math.ceil(torch)) + '/100 · 得分 ' + score, 12, 24);
    c.fillStyle = 'rgba(0,0,0,' + (0.55 * (1 - shade)) + ')'; c.fillRect(0, 0, W, H);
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
