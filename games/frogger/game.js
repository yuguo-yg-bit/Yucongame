(function () {
  'use strict';
  var ID = 'frogger';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('froggerCanvas'), ctx = cv.getContext('2d'), W = 480, H = 500;
  var COLS = 10, ROWS = 10, CW = W / COLS, CH = H / ROWS;
  var frog, cars = [], logs = [], score = 0, lives = 3, running = false, raf = 0, last = 0;

  function laneType(r) { if (r === 0) return 'goal'; if (r >= 1 && r <= 3) return 'river'; if (r === 4) return 'safe'; if (r >= 5 && r <= 8) return 'road'; return 'start'; }
  function buildLanes() {
    cars = []; logs = [];
    for (var r = 5; r <= 8; r++) {
      var dir = r % 2 === 0 ? 1 : -1, k;
      for (k = 0; k < 2; k++) cars.push({ r: r, x: ((k * CW * 5) + (dir < 0 ? CW * 2 : 0)) % W, w: CW * 1.5, dir: dir, v: 45 + r * 5 });
    }
    for (var r2 = 1; r2 <= 3; r2++) {
      var d = r2 % 2 === 0 ? -1 : 1, k2;
      for (k2 = 0; k2 < 3; k2++) logs.push({ r: r2, x: (k2 * CW * 3.4) % W, w: CW * 3.0, dir: d, v: 40 + r2 * 6 });
    }
  }
  function resetFrog() { frog = { c: 4, r: 9, onLog: null }; }
  function hud() { $('score').textContent = score; $('lives').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() { score = 0; lives = 3; buildLanes(); resetFrog(); running = true; $('overlay').classList.add('hidden'); hud(); last = performance.now(); }
  function end() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '游戏结束'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function die() { lives--; YG.bad(); hud(); if (lives <= 0) end(); else resetFrog(); }
  function move(dc, dr) {
    if (!running) return;
    var nc = Math.max(0, Math.min(COLS - 1, frog.c + dc)), nr = Math.max(0, Math.min(9, frog.r + dr));
    frog.c = nc; frog.r = nr; YG.click();
    if (nr === 0) { score += 100; hud(); YG.good(); resetFrog(); }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      cars.forEach(function (c) { c.x += c.dir * c.v * dt; if (c.x > W) c.x = -c.w; if (c.x + c.w < 0) c.x = W; });
      logs.forEach(function (l) { l.x += l.dir * l.v * dt; if (l.x > W) l.x = -l.w; if (l.x + l.w < 0) l.x = W; });
      var fx = frog.c * CW + CW / 2;
      if (laneType(frog.r) === 'road') {
        for (var i = 0; i < cars.length; i++) { var c = cars[i]; if (c.r === frog.r && fx > c.x && fx < c.x + c.w) { die(); break; } }
      } else if (laneType(frog.r) === 'river') {
        var on = null;
        for (var j = 0; j < logs.length; j++) { var l = logs[j]; if (l.r === frog.r && fx > l.x && fx < l.x + l.w) { on = l; break; } }
        if (on) frog.c = Math.max(0, Math.min(COLS - 1, (fx + on.dir * on.v * dt) / CW - .5));
        else die();
      }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#08160f'; ctx.fillRect(0, 0, W, H);
    for (var r = 0; r < ROWS; r++) {
      var t = laneType(r);
      ctx.fillStyle = t === 'river' ? '#0b2d3a' : t === 'road' ? '#15171c' : t === 'goal' ? '#123a1f' : '#0d2418';
      ctx.fillRect(0, r * CH, W, CH);
      if (t === 'road') { ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.setLineDash([14, 14]); ctx.beginPath(); ctx.moveTo(0, r * CH + CH / 2); ctx.lineTo(W, r * CH + CH / 2); ctx.stroke(); ctx.setLineDash([]); }
      if (t === 'river') { ctx.strokeStyle = 'rgba(120,200,255,.12)'; ctx.beginPath(); for (var x = 0; x < W; x += 20) { ctx.moveTo(x, r * CH + 8); ctx.lineTo(x + 8, r * CH + 8); } ctx.stroke(); }
    }
    logs.forEach(function (l) { ctx.fillStyle = '#7c5c3b'; ctx.fillRect(l.x, l.r * CH + 5, l.w, CH - 10); ctx.fillStyle = '#5b4129'; ctx.fillRect(l.x, l.r * CH + 5, l.w, 4); });
    cars.forEach(function (c) { ctx.fillStyle = c.dir > 0 ? '#f43f5e' : '#3b82f6'; ctx.fillRect(c.x, c.r * CH + 8, c.w, CH - 16); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(c.x + (c.dir > 0 ? c.w - 12 : 6), c.r * CH + 11, 8, 6); });
    if (running) {
      var fx = frog.c * CW + CW / 2, fy = frog.r * CH + CH / 2;
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(fx, fy, CW * .38, 0, 7); ctx.fill();
      ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(fx - 5, fy - 5, 5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(fx + 5, fy - 5, 5, 0, 7); ctx.fill();
    }
  }
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { move(0, -1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { move(0, 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { move(-1, 0); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { move(1, 0); e.preventDefault(); }
  });
  var tsx = 0, tsy = 0;
  cv.addEventListener('touchstart', function (e) { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tsx, dy = e.changedTouches[0].clientY - tsy;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0); else move(0, dy > 0 ? 1 : -1);
  }, { passive: true });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
