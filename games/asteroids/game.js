(function () {
  'use strict';
  var ID = 'asteroids';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var keys = {}, ship, bullets, rocks, score = 0, lives = 3, over = false, invuln = 0, raf = 0, last = 0;

  function hud() {
    $('score').textContent = score; $('lives').textContent = lives;
    $('best').textContent = YG.best(ID) || '--';
  }
  function makeRock(x, y, r) {
    var a = Math.random() * Math.PI * 2, sp = 28 + Math.random() * 34;
    return { x: x == null ? Math.random() * W : x, y: y == null ? Math.random() * H : y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: r || (20 + Math.random() * 14), rot: Math.random() * 6 };
  }
  function resetShip() { ship = { x: W / 2, y: H / 2, a: -Math.PI / 2, vx: 0, vy: 0 }; invuln = 2; }
  function start() {
    score = 0; lives = 3; over = false; bullets = []; rocks = [];
    for (var i = 0; i < 5; i++) rocks.push(makeRock());
    resetShip(); hud();
    $('overlay').classList.add('hidden');
    if (raf) cancelAnimationFrame(raf);
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function fire() {
    if (over) return;
    var sp = 300;
    bullets.push({ x: ship.x + Math.cos(ship.a) * 16, y: ship.y + Math.sin(ship.a) * 16,
      vx: Math.cos(ship.a) * sp + ship.vx, vy: Math.sin(ship.a) * sp + ship.vy, life: 1.3 });
    YG.tone(720, .07, 'square', .03);
  }
  function wrap(o) {
    if (o.x < 0) o.x += W; else if (o.x > W) o.x -= W;
    if (o.y < 0) o.y += H; else if (o.y > H) o.y -= H;
  }
  function splitRock(i) {
    var r = rocks[i];
    rocks.splice(i, 1);
    score += Math.round(120 / r.r) + 10;
    if (r.r > 18) {
      for (var k = 0; k < 2; k++) {
        var nr = makeRock(r.x, r.y, r.r * .58);
        nr.vx += (k ? 1 : -1) * 30; rocks.push(nr);
      }
    }
    YG.tone(180 + Math.random() * 120, .12, 'sawtooth', .05);
    hud();
    if (rocks.length === 0) { for (var j = 0; j < 4; j++) rocks.push(makeRock()); }
  }
  function update(dt) {
    if (keys.left) ship.a -= 3.4 * dt;
    if (keys.right) ship.a += 3.4 * dt;
    if (keys.thrust) {
      ship.vx += Math.cos(ship.a) * 210 * dt;
      ship.vy += Math.sin(ship.a) * 210 * dt;
    }
    ship.vx *= .992; ship.vy *= .992;
    ship.x += ship.vx * dt; ship.y += ship.vy * dt; wrap(ship);
    invuln = Math.max(0, invuln - dt);
    bullets.forEach(function (b) { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; wrap(b); });
    bullets = bullets.filter(function (b) { return b.life > 0; });
    rocks.forEach(function (r) { r.x += r.vx * dt; r.y += r.vy * dt; r.rot += dt; wrap(r); });
    for (var i = rocks.length - 1; i >= 0; i--) {
      var r = rocks[i];
      for (var j = bullets.length - 1; j >= 0; j--) {
        var b = bullets[j], dx = b.x - r.x, dy = b.y - r.y;
        if (dx * dx + dy * dy < r.r * r.r) { bullets.splice(j, 1); splitRock(i); break; }
      }
    }
    if (invuln <= 0) {
      for (var i2 = 0; i2 < rocks.length; i2++) {
        var r2 = rocks[i2], dx2 = ship.x - r2.x, dy2 = ship.y - r2.y;
        if (dx2 * dx2 + dy2 * dy2 < (r2.r + 9) * (r2.r + 9)) {
          lives--; YG.bad(); resetShip(); hud();
          if (lives <= 0) { finish(); return; }
          break;
        }
      }
    }
  }
  function draw() {
    ctx.fillStyle = '#07140e'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.06)';
    for (var x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2;
    rocks.forEach(function (r) {
      ctx.beginPath();
      for (var k = 0; k < 9; k++) {
        var a = r.rot + k * Math.PI * 2 / 9, rr = r.r * (.75 + .25 * Math.sin(k * 3.1));
        var px = r.x + Math.cos(a) * rr, py = r.y + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    });
    ctx.fillStyle = '#f4c95d';
    bullets.forEach(function (b) { ctx.beginPath(); ctx.arc(b.x, b.y, 2.5, 0, 7); ctx.fill(); });
    if (invuln <= 0 || Math.floor(invuln * 10) % 2 === 0) {
      ctx.strokeStyle = '#86efac'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(ship.x + Math.cos(ship.a) * 14, ship.y + Math.sin(ship.a) * 14);
      ctx.lineTo(ship.x + Math.cos(ship.a + 2.5) * 11, ship.y + Math.sin(ship.a + 2.5) * 11);
      ctx.lineTo(ship.x + Math.cos(ship.a - 2.5) * 11, ship.y + Math.sin(ship.a - 2.5) * 11);
      ctx.closePath(); ctx.stroke();
    }
  }
  function loop(now) {
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    if (!over) { update(dt); draw(); raf = requestAnimationFrame(loop); }
  }
  function finish() {
    over = true; cancelAnimationFrame(raf);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '飞船失联';
    $('ovText').textContent = '本次得分 ' + score + ' · 击碎小行星若干' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function bind(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); keys[key] = true; if (key === 'fire') fire(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { el.addEventListener(t, function () { keys[key] = false; }); });
  }
  bind('btnL', 'left'); bind('btnR', 'right'); bind('btnT', 'thrust'); bind('btnF', 'fire');
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = true;
    else if (k === 'arrowright' || k === 'd') keys.right = true;
    else if (k === 'arrowup' || k === 'w') keys.thrust = true;
    else if (e.key === ' ' || k === 'f') { fire(); e.preventDefault(); }
    else return;
    e.preventDefault();
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
    else if (k === 'arrowup' || k === 'w') keys.thrust = false;
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
