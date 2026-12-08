(function () {
  'use strict';
  var ID = 'billiards';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var L = 60, T = 40, R = 580, B = 440, RAD = 12;
  var POCKETS = [[L, T], [W / 2, T - 6], [R, T], [L, B], [W / 2, B + 6], [R, B]];
  var COL = ['#facc15', '#38bdf8', '#f87171', '#c084fc', '#fb923c', '#4ade80', '#f472b6'];
  var score, running, bestAtStart, balls, shots, moving, aim, power, dragging, aimAng, aimPow, raf, last;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = shots;
  }
  function resetBalls() {
    balls = [{ x: 190, y: H / 2, vx: 0, vy: 0, c: '#fff', cue: true, r: RAD }];
    var colors = COL.slice(); YG.shuffle(colors);
    for (var i = 0; i < 7; i++) {
      var row = i < 3 ? 0 : i < 5 ? 1 : 2;
      balls.push({ x: 430 + row * 30, y: H / 2 - 45 + (i % 5) * 22, vx: 0, vy: 0, c: colors[i], r: RAD });
    }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; shots = 3; running = true; moving = false;
    resetBalls(); aimAng = 0; aimPow = 5; dragging = false; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '本局结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再来一局';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function shoot() {
    if (!running || moving || shots <= 0) return;
    var cue = balls[0];
    cue.vx = Math.cos(aimAng) * aimPow; cue.vy = Math.sin(aimAng) * aimPow;
    shots--; moving = true; YG.click(); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.03, (now - last) / 1000); last = now;
    if (moving) {
      var i, j, a, b, dx, dy, d, still = true;
      for (i = 0; i < balls.length; i++) {
        a = balls[i];
        a.x += a.vx * dt * 60; a.y += a.vy * dt * 60;
        a.vx *= .992; a.vy *= .992;
        if (a.x - a.r < L) { a.x = L + a.r; a.vx *= -.8; }
        if (a.x + a.r > R) { a.x = R - a.r; a.vx *= -.8; }
        if (a.y - a.r < T) { a.y = T + a.r; a.vy *= -.8; }
        if (a.y + a.r > B) { a.y = B - a.r; a.vy *= -.8; }
        if (Math.hypot(a.vx, a.vy) > .15) still = false;
      }
      for (i = 0; i < balls.length; i++) for (j = i + 1; j < balls.length; j++) {
        a = balls[i]; b = balls[j];
        dx = b.x - a.x; dy = b.y - a.y; d = Math.hypot(dx, dy);
        if (d < a.r + b.r && d > 0) {
          var nx = dx / d, ny = dy / d, rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (rel > 0) { a.vx -= rel * nx; a.vy -= rel * ny; b.vx += rel * nx; b.vy += rel * ny; YG.click(); }
          var ov = (a.r + b.r - d) / 2;
          a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
        }
      }
      for (i = balls.length - 1; i >= 0; i--) {
        a = balls[i];
        for (j = 0; j < POCKETS.length; j++) {
          if (Math.hypot(a.x - POCKETS[j][0], a.y - POCKETS[j][1]) < 22) {
            if (!a.cue) { score += 50; YG.good(); hud(); }
            else { /* 母球落袋，重置 */ a.x = 190; a.y = H / 2; }
            balls.splice(i, 1); break;
          }
        }
        if (i < balls.length && balls[i] === a) { /* 仍在 */ }
      }
      if (balls.length <= 1) { finish('清台得分！'); return; }
      if (still) {
        if (balls[0] && balls[0].cue) { moving = false; if (shots <= 0) finish('三杆用完。'); }
      }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#06110c'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#124c30'; c.fillRect(L, T, R - L, B - T);
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; c.strokeRect(L, T, R - L, B - T);
    c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.moveTo(380, T); c.lineTo(380, B); c.stroke();
    POCKETS.forEach(function (p) { c.fillStyle = '#04150d'; c.beginPath(); c.arc(p[0], p[1], 18, 0, Math.PI * 2); c.fill(); });
    if (!moving && running && shots > 0 && balls[0]) {
      var cue = balls[0];
      c.strokeStyle = '#f4c95d'; c.lineWidth = 2; c.setLineDash([6, 5]);
      c.beginPath(); c.moveTo(cue.x, cue.y); c.lineTo(cue.x + Math.cos(aimAng) * 80, cue.y + Math.sin(aimAng) * 80); c.stroke(); c.setLineDash([]);
    }
    balls.forEach(function (b) {
      c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(b.x - 4, b.y - 4, 3, 0, Math.PI * 2); c.fill();
    });
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left';
    c.fillText('力度 ' + Math.round(aimPow * 10) + '% · 角度 ' + Math.round(aimAng * 180 / Math.PI) + '°', 16, 24);
  }
  function aimFromEvent(e) {
    if (!running || moving || !balls[0]) return;
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    var cue = balls[0];
    aimAng = Math.atan2(my - cue.y, mx - cue.x);
    aimPow = Math.max(2, Math.min(11, Math.hypot(mx - cue.x, my - cue.y) / 14));
  }
  cv.addEventListener('pointerdown', function (e) { dragging = true; aimFromEvent(e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (dragging) aimFromEvent(e); });
  cv.addEventListener('pointerup', function (e) { if (dragging) { dragging = false; shoot(); } });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft') { aimAng -= .08; e.preventDefault(); }
    else if (k === 'arrowright') { aimAng += .08; e.preventDefault(); }
    else if (k === 'arrowup') { aimPow = Math.min(11, aimPow + .5); e.preventDefault(); }
    else if (k === 'arrowdown') { aimPow = Math.max(2, aimPow - .5); e.preventDefault(); }
    else if (k === ' ') { shoot(); e.preventDefault(); }
  });
  $('shootBtn').addEventListener('click', function () { YG.click(); shoot(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; shots = 3; resetBalls(); hud(); draw();
})();