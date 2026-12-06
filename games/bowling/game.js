(function () {
  'use strict';
  var ID = 'bowling';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('bowlingCanvas'), ctx = cv.getContext('2d'), W = 420, H = 520;
  var ballX = W / 2, pins = [], rolling = false, by = 0, bv = 0, aimV = 0;
  var frame = 1, rolls = 0, frameScore = 0, score = 0, running = false, anim = 0;

  function resetPins() { pins = []; for (var r = 0; r < 4; r++) for (var c = 0; c <= r; c++) pins.push({ x: W / 2 + (c - r / 2) * 34, y: 110 - r * 30, up: true }); }
  function hud() { $('score').textContent = score; $('frame').textContent = Math.min(10, frame) + '/10'; $('best').textContent = YG.best(ID) || '--'; }
  function start() { score = 0; frame = 1; rolls = 0; frameScore = 0; ballX = W / 2; resetPins(); rolling = false; running = true; $('overlay').classList.add('hidden'); hud(); }
  function end() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '十局结束！'; $('ovText').textContent = '总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function throwBall() {
    if (!running || rolling) return;
    rolling = true; by = H - 40; aimV = (ballX - W / 2) * .35; bv = 760 + (frame * 12); anim = 0;
  }
  function resolveRoll() {
    var down = pins.filter(function (p) { return p.up; }).length;
    var knocked = pins.length - down;
    frameScore += knocked;
    score += knocked * 10 + (knocked === 10 ? 50 : 0);
    YG.tone(300 + knocked * 40, .16, 'triangle', .08);
    rolls++; hud();
    if (frameScore === 10 || rolls >= 2) {
      frame++; rolls = 0; frameScore = 0; resetPins();
      if (frame > 10) end();
    } else {
      pins.forEach(function (p) { p.up = false; });
    }
    rolling = false;
  }
  function loop(ts) {
    requestAnimationFrame(loop);
    var dt = Math.min(.04, ((ts || 0) - (loop.last || ts || 0)) / 1000 || 0); loop.last = ts;
    if (running && rolling) {
      by -= bv * dt; ballX += aimV * dt; anim += dt;
      var hitY = 200;
      if (by <= hitY) {
        pins.forEach(function (p) {
          if (p.up && Math.abs(p.x - ballX) < 26 && Math.abs(p.y - by) < 60) p.up = false;
        });
      }
      if (by < 60) { by = 60; resolveRoll(); }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#0a1a12'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#14502f'; ctx.fillRect(40, 40, W - 80, H - 60);
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.strokeRect(40, 40, W - 80, H - 60);
    ctx.strokeStyle = 'rgba(163,230,53,.15)'; ctx.lineWidth = 1;
    for (var i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(40 + i * (W - 80) / 4, 40); ctx.lineTo(40 + i * (W - 80) / 4, H - 20); ctx.stroke(); }
    pins.forEach(function (p) {
      if (!p.up) return;
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 9, 13, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x - 7, p.y - 3); ctx.lineTo(p.x + 7, p.y - 3); ctx.stroke();
    });
    if (running) {
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.arc(ballX, rolling ? by : H - 40, 16, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(ballX - 5, (rolling ? by : H - 40) - 5, 5, 0, 7); ctx.fill();
    }
  }
  cv.addEventListener('pointermove', function (e) { if (!running || rolling) return; var r = cv.getBoundingClientRect(); ballX = Math.max(70, Math.min(W - 70, (e.clientX - r.left) / r.width * W)); });
  cv.addEventListener('pointerdown', function (e) { var r = cv.getBoundingClientRect(); ballX = Math.max(70, Math.min(W - 70, (e.clientX - r.left) / r.width * W)); throwBall(); });
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') { ballX = Math.max(70, ballX - 18); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { ballX = Math.min(W - 70, ballX + 18); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { throwBall(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); loop(performance.now());
})();
