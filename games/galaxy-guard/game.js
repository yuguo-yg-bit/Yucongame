(function () {
  'use strict';
  var ID = 'galaxy-guard';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, lives, running, raf, last, bestAtStart, ship, bullets, foes, spawnT, keys = {}, stars = [];
  for (var s = 0; s < 70; s++) stars.push({ x: Math.random() * W, y: Math.random() * H, v: Math.random() * 2 + .5 });
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = lives;
  }
  function spawn() { foes.push({ x: 40 + Math.random() * (W - 80), y: -20, vy: 1.2 + Math.random() * 1.5 + score / 2500, elite: Math.random() < .14 }); }
  function shoot() { if (!running) return; bullets.push({ x: ship.x, y: ship.y - 16 }); YG.click(); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lives = 3; running = true; keys = {};
    ship = { x: W / 2, y: H - 44 }; bullets = []; foes = []; spawnT = 0; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '防线失守';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    var frame = dt * 60;
    if (keys.left) ship.x -= 6 * frame; if (keys.right) ship.x += 6 * frame;
    ship.x = Math.max(20, Math.min(W - 20, ship.x));
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(.26, .75 - score / 3000); }
    var i, j, b, f, hit;
    for (i = bullets.length - 1; i >= 0; i--) { bullets[i].y -= 9 * frame; if (bullets[i].y < -10) bullets.splice(i, 1); }
    for (i = foes.length - 1; i >= 0; i--) {
      f = foes[i]; f.y += f.vy * frame; f.x += Math.sin(f.y / 40) * .5;
      hit = false;
      for (j = bullets.length - 1; j >= 0; j--) {
        b = bullets[j];
        if (Math.abs(b.x - f.x) < 18 && Math.abs(b.y - f.y) < 18) { bullets.splice(j, 1); hit = true; break; }
      }
      if (hit) { foes.splice(i, 1); score += f.elite ? 30 : 10; YG.good(); hud(); continue; }
      if (Math.abs(f.x - ship.x) < 26 && Math.abs(f.y - ship.y) < 24) {
        foes.splice(i, 1); lives--; YG.bad(); hud();
        if (lives <= 0) { finish('战机被撞毁。'); return; }
        continue;
      }
      if (f.y > H + 20) {
        foes.splice(i, 1); lives--; YG.bad(); hud();
        if (lives <= 0) { finish('敌机突破了防线。'); return; }
      }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#060f0c'; c.fillRect(0, 0, W, H);
    stars.forEach(function (s) { s.y += s.v; if (s.y > H) s.y = 0; c.fillStyle = 'rgba(163,230,53,' + (s.v / 4) + ')'; c.fillRect(s.x, s.y, 2, 2); });
    foes.forEach(function (f) {
      c.fillStyle = f.elite ? '#facc15' : '#7dd3fc';
      c.beginPath(); c.moveTo(f.x, f.y + 13); c.lineTo(f.x - 15, f.y - 11); c.lineTo(f.x + 15, f.y - 11); c.closePath(); c.fill();
    });
    bullets.forEach(function (b) { c.fillStyle = '#f4c95d'; c.fillRect(b.x - 2, b.y - 9, 4, 11); });
    c.fillStyle = '#a3e635'; c.beginPath(); c.moveTo(ship.x, ship.y - 17); c.lineTo(ship.x - 16, ship.y + 14); c.lineTo(ship.x + 16, ship.y + 14); c.closePath(); c.fill();
    c.fillStyle = '#22c55e'; c.fillRect(ship.x - 7, ship.y + 8, 14, 8);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === ' ') { shoot(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); ship.x = (e.clientX - r.left) / r.width * W; });
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); shoot(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; lives = 3; ship = { x: W / 2, y: H - 44 }; bullets = []; foes = []; hud(); draw();
})();