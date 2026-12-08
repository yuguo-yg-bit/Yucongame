(function () {
  'use strict';
  var ID = 'parking-master';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, bestAtStart, level, car, spot, obstacles, keys, raf, last, holdT;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.min(level + 1, 3) + '/3';
  }
  function setup() {
    car = { x: 90, y: 120, a: 0 };
    if (level === 0) { spot = { x: 470, y: 300, w: 76, h: 140, a: 0 }; obstacles = [{ x: 300, y: 200, w: 60, h: 60 }]; }
    else if (level === 1) { spot = { x: 470, y: 90, w: 76, h: 140, a: 0 }; obstacles = [{ x: 300, y: 210, w: 60, h: 60 }, { x: 430, y: 260, w: 60, h: 60 }]; }
    else { spot = { x: 250, y: 320, w: 76, h: 140, a: 0 }; obstacles = [{ x: 180, y: 180, w: 60, h: 60 }, { x: 400, y: 180, w: 60, h: 60 }, { x: 470, y: 330, w: 60, h: 60 }]; }
    keys = {}; holdT = 0;
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 0; setup(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '挑战结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再来一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function crash() {
    score = Math.max(0, score - 20); YG.bad(); hud(); setup();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.03, (now - last) / 1000); last = now;
    var fwd = 0, turn = 0;
    if (keys.up) fwd = 1; if (keys.down) fwd = -1;
    if (keys.left) turn = -1; if (keys.right) turn = 1;
    car.a += turn * 2.2 * dt * (fwd < 0 ? -1 : 1);
    car.x += Math.cos(car.a) * fwd * 110 * dt;
    car.y += Math.sin(car.a) * fwd * 110 * dt;
    car.x = Math.max(24, Math.min(W - 24, car.x)); car.y = Math.max(24, Math.min(H - 24, car.y));
    var i, o;
    for (i = 0; i < obstacles.length; i++) {
      o = obstacles[i];
      if (Math.abs(car.x - (o.x + o.w / 2)) < 22 + o.w / 2 && Math.abs(car.y - (o.y + o.h / 2)) < 22 + o.h / 2) { crash(); return; }
    }
    var angDiff = Math.abs(((car.a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
    if (angDiff > Math.PI) angDiff = Math.PI * 2 - angDiff;
    if (Math.abs(car.x - (spot.x + spot.w / 2)) < 22 && Math.abs(car.y - (spot.y + spot.h / 2)) < 40 && angDiff < .4) {
      score += 100; level++; YG.good(); hud();
      if (level >= 3) { finish('三关全部通关！'); return; }
      setup();
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1510'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.12)'; c.lineWidth = 1;
    for (var i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 60, 0); c.lineTo(i * 60, H); c.stroke(); }
    c.strokeStyle = 'rgba(163,230,53,.5)'; c.lineWidth = 3; c.strokeRect(spot.x, spot.y, spot.w, spot.h);
    c.fillStyle = 'rgba(163,230,53,.1)'; c.fillRect(spot.x, spot.y, spot.w, spot.h);
    c.fillStyle = '#86efac'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText('P', spot.x + spot.w / 2, spot.y + 24);
    obstacles.forEach(function (o) { c.fillStyle = '#3a2a1a'; c.fillRect(o.x, o.y, o.w, o.h); c.strokeStyle = '#f4c95d'; c.lineWidth = 2; c.strokeRect(o.x, o.y, o.w, o.h); });
    c.save(); c.translate(car.x, car.y); c.rotate(car.a);
    c.fillStyle = '#22c55e'; c.fillRect(-22, -13, 44, 26);
    c.fillStyle = '#86efac'; c.fillRect(-6, -11, 18, 22);
    c.fillStyle = '#0a1510'; c.fillRect(14, -10, 5, 20);
    c.restore();
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('把车停进高亮车位并摆正车身', 14, 22);
  }
  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right'); bindHold('mUp', 'up'); bindHold('mDown', 'down');
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === 'arrowup' || k === 'w') { keys.up = true; e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { keys.down = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
    else if (k === 'arrowup' || k === 'w') keys.up = false;
    else if (k === 'arrowdown' || k === 's') keys.down = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 0; setup(); hud(); draw();
})();