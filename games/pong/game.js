(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('pongCanvas'), ctx = cv.getContext('2d');
  var W = 480, H = 320, paddleH = 64, pw = 10;
  var py = H / 2, cy = H / 2, ball = { x: W / 2, y: H / 2, vx: 0, vy: 0 }, my = 0, cpu = 0, running = false, raf = 0, last = 0, keys = {};

  function hud() {
    $('myScore').textContent = my; $('cpuScore').textContent = cpu;
    var diff = Math.max(0, my - cpu); $('best').textContent = YG.best('pong_best') || '--';
  }
  function serve(dir) {
    ball.x = W / 2; ball.y = H / 2;
    ball.vx = dir * (210 + Math.random() * 60);
    ball.vy = (Math.random() - .5) * 220;
  }
  function reset() {
    my = 0; cpu = 0; py = H / 2; cy = H / 2; running = true;
    $('overlay').classList.add('hidden'); hud(); serve(Math.random() < .5 ? -1 : 1); last = performance.now();
  }
  function end(win) {
    running = false; var diff = Math.max(0, my - cpu);
    if (diff) YG.best('pong_best', diff);
    $('ovTitle').textContent = win ? '你赢了！' : '电脑获胜';
    $('ovText').textContent = '比分 ' + my + ' : ' + cpu + '，再来一局？';
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud(); YG.tone(win ? 660 : 180, .3, win ? 'sine' : 'sawtooth', .08);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      if (keys.w) py -= 380 * dt; if (keys.s) py += 380 * dt;
      py = Math.max(0, Math.min(H - paddleH, py));
      // 电脑 AI：预测球落点并有轻微误差
      var target = ball.y - paddleH / 2 + (Math.random() - .5) * 14;
      cy += Math.max(-240, Math.min(240, (target - cy) * 4)) * dt;
      cy = Math.max(0, Math.min(H - paddleH, cy));
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.y < 8) { ball.y = 8; ball.vy *= -1; YG.tone(300, .05, 'square', .03); }
      if (ball.y > H - 8) { ball.y = H - 8; ball.vy *= -1; YG.tone(300, .05, 'square', .03); }
      if (ball.vx < 0 && ball.x < 22 && ball.x > 8 && ball.y > py && ball.y < py + paddleH) {
        ball.vx *= -1.04; ball.x = 22; ball.vy += (ball.y - (py + paddleH / 2)) * 1.6; YG.tone(500, .07, 'triangle', .05);
      }
      if (ball.vx > 0 && ball.x > W - 22 && ball.x < W - 8 && ball.y > cy && ball.y < cy + paddleH) {
        ball.vx *= -1.04; ball.x = W - 22; ball.vy += (ball.y - (cy + paddleH / 2)) * 1.6; YG.tone(460, .07, 'triangle', .05);
      }
      if (ball.x < -10) { cpu++; hud(); YG.bad(); serve(1); if (cpu >= 11) end(false); }
      if (ball.x > W + 10) { my++; hud(); YG.good(); serve(-1); if (my >= 11) end(true); }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.22)'; ctx.setLineDash([8, 10]);
    ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#a3e635'; ctx.fillRect(12, py, pw, paddleH);
    ctx.fillStyle = '#7dd3fc'; ctx.fillRect(W - 12 - pw, cy, pw, paddleH);
    ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(ball.x, ball.y, 7, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(233,247,239,.12)'; ctx.font = '800 60px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(my + '   ' + cpu, W / 2, 80);
  }
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(); py = (e.clientY - r.top) / r.height * H - paddleH / 2;
  });
  document.addEventListener('keydown', function (e) { var k = e.key.toLowerCase(); if (k === 'w' || k === 'arrowup') keys.w = true; if (k === 's' || k === 'arrowdown') keys.s = true; });
  document.addEventListener('keyup', function (e) { var k = e.key.toLowerCase(); if (k === 'w' || k === 'arrowup') keys.w = false; if (k === 's' || k === 'arrowdown') keys.s = false; });
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  hud(); raf = requestAnimationFrame(loop);
})();
