(function () {
  'use strict';
  var ID = 'pinball';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('pinballCanvas'), ctx = cv.getContext('2d'), W = 420, H = 520;
  var ball, flippers, bumpers, score = 0, balls = 3, running = false, launched = false, raf = 0, last = 0, leftDown = false, rightDown = false;

  function init() {
    bumpers = [{ x: 130, y: 120, r: 24 }, { x: 210, y: 90, r: 24 }, { x: 290, y: 120, r: 24 }];
    flippers = [{ side: -1, ang: 0 }, { side: 1, ang: 0 }];
  }
  function newBall() { ball = { x: W - 34, y: H - 70, vx: 0, vy: 0, r: 9 }; launched = false; }
  function hud() { $('score').textContent = score; $('balls').textContent = balls; $('best').textContent = YG.best(ID) || '--'; }
  function start() { score = 0; balls = 3; init(); newBall(); running = true; $('overlay').classList.add('hidden'); hud(); last = performance.now(); }
  function end() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '游戏结束'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function launch() { if (!running || launched) return; launched = true; ball.vx = -70 - Math.random() * 30; ball.vy = -640; YG.tone(240, .1, 'sawtooth', .06); }
  function loseBall() { balls--; YG.bad(); hud(); if (balls <= 0) end(); else newBall(); }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.03, (ts - last) / 1000 || 0); last = ts;
    var i;
    for (i = 0; i < 2; i++) flippers[i].ang += (((i === 0 ? leftDown : rightDown) ? .5 : 0) - flippers[i].ang) * Math.min(1, dt * 18);
    if (running && launched) {
      ball.vy += 480 * dt;
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < ball.r + 6) { ball.x = ball.r + 6; ball.vx = Math.abs(ball.vx) * .8; }
      if (ball.x > W - 6) { ball.x = W - 6; ball.vx = -Math.abs(ball.vx) * .8; }
      if (ball.y < ball.r + 6) { ball.y = ball.r + 6; ball.vy = Math.abs(ball.vy) * .8; }
      bumpers.forEach(function (b) {
        var dx = ball.x - b.x, dy = ball.y - b.y, d = Math.hypot(dx, dy);
        if (d < b.r + ball.r && d > 0) { var nx = dx / d, ny = dy / d; ball.x = b.x + nx * (b.r + ball.r); ball.y = b.y + ny * (b.r + ball.r); var dot = ball.vx * nx + ball.vy * ny; ball.vx -= 2 * dot * nx; ball.vy -= 2 * dot * ny; score += 50; YG.tone(620, .08, 'sine', .07); hud(); }
      });
      flippers.forEach(function (f) {
        var baseX = f.side < 0 ? W / 2 - 60 : W / 2 + 60, baseY = H - 100;
        var tipX = baseX + f.side * (58 * Math.cos(f.ang)), tipY = baseY + 58 * Math.sin(f.ang);
        var segX = tipX - baseX, segY = tipY - baseY, len2 = segX * segX + segY * segY;
        var t = Math.max(0, Math.min(1, ((ball.x - baseX) * segX + (ball.y - baseY) * segY) / len2));
        var px = baseX + t * segX, py = baseY + t * segY, d = Math.hypot(ball.x - px, ball.y - py);
        if (d < ball.r + 8 && ball.vy > 0) { ball.y = py - ball.r - 8; ball.vy = -Math.max(380, Math.abs(ball.vy) * .85); ball.vx += f.side * 60; YG.tone(200, .06, 'square', .05); }
      });
      if (ball.y > H + 20) loseBall();
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#08160f'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.3)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(6, 6); ctx.lineTo(W - 6, 6); ctx.lineTo(W - 6, H - 140); ctx.stroke();
    bumpers.forEach(function (b) { ctx.fillStyle = '#3b82f6'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(b.x - 6, b.y - 6, 7, 0, 7); ctx.fill(); });
    flippers.forEach(function (f) {
      var baseX = f.side < 0 ? W / 2 - 60 : W / 2 + 60, baseY = H - 100;
      var tipX = baseX + f.side * (58 * Math.cos(f.ang)), tipY = baseY + 58 * Math.sin(f.ang);
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(tipX, tipY); ctx.stroke();
    });
    ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 7); ctx.fill();
    if (!launched && running) { ctx.fillStyle = '#8fae9e'; ctx.font = '14px sans-serif'; ctx.fillText('按空格发射', W / 2 - 45, H - 140); }
  }
  cv.addEventListener('pointerdown', function (e) { var r = cv.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width * W; if (x < W / 2) leftDown = true; else { rightDown = true; if (!launched) launch(); } });
  cv.addEventListener('pointerup', function () { leftDown = false; rightDown = false; });
  cv.addEventListener('pointermove', function (e) { if (e.buttons) { var r = cv.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width * W; leftDown = x < W / 2; rightDown = !leftDown; } });
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === ' ') { launch(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { leftDown = true; e.preventDefault(); }
    else if (e.key === 'ArrowRight') { rightDown = true; e.preventDefault(); }
  });
  document.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft') leftDown = false; if (e.key === 'ArrowRight') rightDown = false; });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); init(); newBall(); raf = requestAnimationFrame(loop);
})();
