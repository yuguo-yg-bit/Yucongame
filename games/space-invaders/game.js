/* 太空侵略者 · 编队下压 / 射击 / 波次挑战 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'space-invaders';
  var ship = { x: W / 2, y: H - 46, w: 44 }, aliens = [], bullets = [], ebullets = [], parts = [];
  var score = 0, wave = 1, lives = 3, running = false, raf = 0, last = 0, dir = 1, moveT = 0, shootT = 0, keys = {};

  function hud() { $('score').textContent = score; $('extra').textContent = wave; $('best').textContent = YG.best(KEY) || '--'; }
  function buildWave() {
    aliens = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) {
      aliens.push({ x: 66 + c * 44, y: 70 + r * 40, alive: true, t: r });
    }
    dir = 1; moveT = 0; shootT = 0;
  }
  function start() {
    score = 0; wave = 1; lives = 3; bullets = []; ebullets = []; parts = [];
    buildWave(); running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '← → 移动 · 空格开火 ·  Lives ♥♥♥'; hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '防线守住了！' : '基地失守';
    $('ovText').textContent = '得分 ' + score + ' · 通过 ' + (wave - 1) + ' 波' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function fire() {
    if (!running) return;
    if (bullets.length < 3) { bullets.push({ x: ship.x, y: ship.y - 16 }); YG.click(); }
  }
  function boom(x, y, color) {
    for (var i = 0; i < 10; i++) parts.push({ x: x, y: y, vx: (Math.random() - .5) * 180, vy: (Math.random() - .5) * 180, life: 1, c: color });
  }
  function update(dt) {
    var sp = 260;
    if (keys.ArrowLeft || keys.a) ship.x -= sp * dt;
    if (keys.ArrowRight || keys.d) ship.x += sp * dt;
    ship.x = Math.max(ship.w / 2 + 6, Math.min(W - ship.w / 2 - 6, ship.x));

    moveT += dt * 1000;
    var interval = Math.max(90, 420 - wave * 26);
    if (moveT >= interval) {
      moveT = 0;
      var edge = false;
      aliens.forEach(function (a) { if (a.alive && (a.x <= 34 || a.x >= W - 34)) edge = true; });
      if (edge) { dir *= -1; aliens.forEach(function (a) { a.y += 14; }); }
      else aliens.forEach(function (a) { a.x += dir * 12; });
    }
    shootT += dt * 1000;
    if (shootT > Math.max(300, 900 - wave * 60)) {
      shootT = 0;
      var alive = aliens.filter(function (a) { return a.alive; });
      if (alive.length) { var a = alive[YG.randInt(alive.length)]; ebullets.push({ x: a.x, y: a.y + 12 }); }
    }
    for (var i = bullets.length - 1; i >= 0; i--) {
      var b = bullets[i]; b.y -= 420 * dt;
      if (b.y < -10) { bullets.splice(i, 1); continue; }
      for (var j = 0; j < aliens.length; j++) {
        var a = aliens[j];
        if (a.alive && Math.abs(b.x - a.x) < 20 && Math.abs(b.y - a.y) < 16) {
          a.alive = false; bullets.splice(i, 1); score += (4 - a.t) * 10; boom(a.x, a.y, '#a3e635'); YG.good(); hud(); break;
        }
      }
    }
    for (var k = ebullets.length - 1; k >= 0; k--) {
      var eb = ebullets[k]; eb.y += 240 * dt;
      if (eb.y > H + 10) { ebullets.splice(k, 1); continue; }
      if (Math.abs(eb.x - ship.x) < 22 && Math.abs(eb.y - ship.y) < 16) {
        ebullets.splice(k, 1); lives--; boom(ship.x, ship.y, '#f87171'); YG.bad(); hud();
        if (lives <= 0) { end(false); return; }
      }
    }
    aliens.forEach(function (a) { if (a.alive && a.y > ship.y - 30) end(false); });
    var remain = aliens.filter(function (a) { return a.alive; }).length;
    if (!remain) { wave++; score += 200; YG.good(); buildWave(); hud(); }
    for (var p = parts.length - 1; p >= 0; p--) {
      var q = parts[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * 2;
      if (q.life <= 0) parts.splice(p, 1);
    }
  }
  function draw() {
    ctx.fillStyle = '#050d09'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.05)';
    for (var y = 0; y < H; y += 30) ctx.fillRect(0, y, W, 1);
    aliens.forEach(function (a) {
      if (!a.alive) return;
      var cols = ['#a3e635', '#86efac', '#4ade80', '#22c55e'];
      ctx.fillStyle = cols[a.t];
      ctx.fillRect(a.x - 15, a.y - 9, 30, 18);
      ctx.fillStyle = '#04150d'; ctx.fillRect(a.x - 8, a.y - 2, 5, 5); ctx.fillRect(a.x + 3, a.y - 2, 5, 5);
    });
    ctx.fillStyle = '#a3e635'; bullets.forEach(function (b) { ctx.fillRect(b.x - 2, b.y - 8, 4, 12); });
    ctx.fillStyle = '#f87171'; ebullets.forEach(function (b) { ctx.fillRect(b.x - 2, b.y, 4, 10); });
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.moveTo(ship.x, ship.y - 18); ctx.lineTo(ship.x + ship.w / 2, ship.y + 12); ctx.lineTo(ship.x - ship.w / 2, ship.y + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a3e635'; ctx.fillRect(ship.x - 6, ship.y + 2, 12, 6);
    parts.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); });
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#86efac'; ctx.font = '14px sans-serif'; ctx.textAlign = 'right'; ctx.fillText('♥'.repeat(Math.max(0, lives)), W - 12, 24);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  document.addEventListener('keydown', function (e) {
    if (['ArrowLeft', 'ArrowRight', ' ', 'a', 'd'].indexOf(e.key) >= 0) { keys[e.key] = true; e.preventDefault(); }
    if (e.key === ' ') fire();
  });
  document.addEventListener('keyup', function (e) { keys[e.key] = false; });
  $('ctrl').addEventListener('click', function (e) {
    var b = e.target.closest('[data-key]'); if (!b) return;
    var k = b.getAttribute('data-key');
    if (k === 'a') fire();
    else { keys[k] = true; setTimeout(function () { keys[k] = false; }, 260); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(); ship.x = (e.clientX - r.left) / r.width * W; fire();
  });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
