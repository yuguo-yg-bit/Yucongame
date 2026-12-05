(function () {
  'use strict';
  var ID = 'space-shooter';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('shooterCanvas'), ctx = cv.getContext('2d');
  var W = 420, H = 560;
  var ship = { x: W / 2, y: H - 52 };
  var bullets = [], enemies = [], ebullets = [], stars = [];
  var score = 0, life = 3, wave = 1, running = false, raf = 0, last = 0;
  var keys = { left: false, right: false, fire: false }, spawnT = 0, shootT = 0, elapsed = 0;

  for (var i = 0; i < 70; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, s: Math.random() * 1.6 + .4, v: 20 + Math.random() * 60 });

  function hud() {
    $('score').textContent = score; $('life').textContent = life;
    $('wave').textContent = wave; $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    score = 0; life = 3; wave = 1; bullets = []; enemies = []; ebullets = [];
    ship.x = W / 2; running = true; spawnT = 500; elapsed = 0; shootT = 0;
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end() {
    running = false;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '任务结束';
    $('ovText').textContent = '得分 ' + score + ' · 到达第 ' + wave + ' 波' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function spawnEnemy() {
    var type = Math.random() < .22 ? 2 : 1;
    enemies.push({ x: 34 + Math.random() * (W - 68), y: -30, w: 30, h: 26, hp: wave > 3 ? 2 : 1, type: type, shoot: .8 + Math.random() * 1.8, v: 48 + wave * 8 + Math.random() * 36 });
  }
  function shoot() {
    if (shootT > 0) return;
    bullets.push({ x: ship.x, y: ship.y - 18 });
    shootT = .16;
    YG.tone(880, .05, 'square', .03);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    var i, j;
    for (i = 0; i < stars.length; i++) { stars[i].y += stars[i].v * dt; if (stars[i].y > H) { stars[i].y = -2; stars[i].x = Math.random() * W; } }
    if (running) {
      elapsed += dt;
      if (keys.left) ship.x -= 270 * dt;
      if (keys.right) ship.x += 270 * dt;
      ship.x = Math.max(18, Math.min(W - 18, ship.x));
      shootT -= dt;
      if (keys.fire) shoot();
      spawnT -= dt * 1000;
      if (spawnT <= 0) { spawnEnemy(); spawnT = Math.max(240, 880 - wave * 65) * (.7 + Math.random() * .6); }
      if (Math.floor(elapsed / 18) + 1 > wave) wave++;
      for (i = bullets.length - 1; i >= 0; i--) { bullets[i].y -= 470 * dt; if (bullets[i].y < -10) bullets.splice(i, 1); }
      for (i = enemies.length - 1; i >= 0; i--) {
        var e = enemies[i]; e.y += e.v * dt;
        if (e.type === 2 && e.y > 40 && e.y < H * .62) {
          e.shoot -= dt;
          if (e.shoot <= 0) { ebullets.push({ x: e.x, y: e.y + 14 }); e.shoot = 1.3 + Math.random() * 1.2; }
        }
        if (e.y > H + 30) { enemies.splice(i, 1); life--; YG.bad(); hud(); if (life <= 0) { end(); return; } continue; }
        for (j = bullets.length - 1; j >= 0; j--) {
          var b = bullets[j];
          if (Math.abs(b.x - e.x) < e.w / 2 + 5 && Math.abs(b.y - e.y) < e.h / 2 + 9) {
            bullets.splice(j, 1); e.hp--;
            if (e.hp <= 0) { enemies.splice(i, 1); score += 10 * wave; YG.tone(520 + Math.random() * 220, .08, 'square', .05); hud(); }
            else YG.tone(300, .06, 'square', .04);
            break;
          }
        }
      }
      for (i = ebullets.length - 1; i >= 0; i--) {
        var eb = ebullets[i]; eb.y += 250 * dt;
        if (eb.y > H + 10) { ebullets.splice(i, 1); continue; }
        if (Math.abs(eb.x - ship.x) < 18 && Math.abs(eb.y - ship.y) < 22) { ebullets.splice(i, 1); life--; YG.bad(); hud(); if (life <= 0) { end(); return; } }
      }
      for (i = enemies.length - 1; i >= 0; i--) {
        var en = enemies[i];
        if (Math.abs(en.x - ship.x) < 26 && Math.abs(en.y - ship.y) < 30) { enemies.splice(i, 1); life--; YG.bad(); hud(); if (life <= 0) { end(); return; } }
      }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#050f0a'; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) {
      ctx.fillStyle = 'rgba(160,230,190,' + (.25 + stars[i].s * .2) + ')';
      ctx.fillRect(stars[i].x, stars[i].y, stars[i].s, stars[i].s);
    }
    ctx.save(); ctx.translate(ship.x, ship.y);
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(16, 18); ctx.lineTo(0, 10); ctx.lineTo(-16, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a3e635'; ctx.fillRect(-4, -6, 8, 12);
    ctx.restore();
    ctx.fillStyle = '#f4c95d';
    for (i = 0; i < bullets.length; i++) ctx.fillRect(bullets[i].x - 2, bullets[i].y - 8, 4, 12);
    ctx.fillStyle = '#f43f5e';
    for (i = 0; i < ebullets.length; i++) { ctx.beginPath(); ctx.arc(ebullets[i].x, ebullets[i].y, 4, 0, 7); ctx.fill(); }
    for (i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      ctx.fillStyle = e.type === 2 ? '#a855f7' : '#f43f5e';
      ctx.beginPath(); ctx.moveTo(e.x, e.y + e.h / 2); ctx.lineTo(e.x - e.w / 2, e.y - e.h / 2); ctx.lineTo(e.x + e.w / 2, e.y - e.h / 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(e.x - 3, e.y - 4, 6, 6);
    }
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.left = true; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.right = true; e.preventDefault(); }
    if (e.key === ' ') { keys.fire = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    if (e.key === ' ') keys.fire = false;
  });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect();
    ship.x = Math.max(18, Math.min(W - 18, (e.clientX - r.left) / r.width * W));
  });
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); shoot(); });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
