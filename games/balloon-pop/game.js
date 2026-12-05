(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('balloonCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520, balls = [], pops = [], score = 0, left = 60, running = false, raf = 0, last = 0, spawnT = 0, tick = 0;
  var COLORS = ['#f43f5e', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#06b6d4'];

  function hud() { $('score').textContent = score; $('time').textContent = left; $('best').textContent = YG.best('balloon_best') || '--'; }
  function spawn() {
    var black = Math.random() < .12;
    balls.push({ x: 40 + Math.random() * (W - 80), y: H + 30, r: 20 + Math.random() * 10, v: 55 + Math.random() * 70, color: black ? '#1f2937' : COLORS[YG.randInt(COLORS.length)], black: black, sway: Math.random() * 6 });
    spawnT = 260 + Math.random() * 300;
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      spawnT -= dt * 1000; if (spawnT <= 0) spawn();
      for (var i = balls.length - 1; i >= 0; i--) {
        balls[i].y -= balls[i].v * dt; balls[i].sway += dt * 2;
        if (balls[i].y < -50) balls.splice(i, 1);
      }
      for (i = pops.length - 1; i >= 0; i--) { pops[i].life -= dt; if (pops[i].life <= 0) pops.splice(i, 1); }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#0a1a12'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(74,222,128,.05)';
    for (var y = 0; y < H; y += 34) ctx.fillRect(0, y, W, 1);
    for (var i = 0; i < balls.length; i++) {
      var b = balls[i];
      ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(b.x, b.y + b.r); ctx.quadraticCurveTo(b.x + Math.sin(b.sway) * 8, b.y + b.r + 24, b.x, b.y + b.r + 44); ctx.stroke();
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * .86, b.r, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(b.x - b.r * .3, b.y - b.r * .35, b.r * .18, b.r * .28, -.5, 0, 7); ctx.fill();
    }
    for (i = 0; i < pops.length; i++) {
      var p = pops[i]; ctx.globalAlpha = Math.max(0, p.life / .4); ctx.strokeStyle = p.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 8 + (1 - p.life / .4) * 22, 0, 7); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function end() {
    running = false; clearInterval(tick);
    var isNew = YG.best('balloon_best', score);
    $('ovTitle').textContent = '时间到！'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function start() {
    score = 0; left = 60; balls = []; pops = []; spawnT = 200; running = true;
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
    clearInterval(tick); tick = setInterval(function () { left--; hud(); if (left <= 0) end(); }, 1000);
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    for (var i = balls.length - 1; i >= 0; i--) {
      var b = balls[i];
      if (Math.abs(x - b.x) < b.r + 8 && Math.abs(y - b.y) < b.r + 8) {
        balls.splice(i, 1); pops.push({ x: b.x, y: b.y, color: b.color, life: .4 });
        if (b.black) { score = Math.max(0, score - 20); YG.bad(); }
        else { score += 10; YG.tone(600 + Math.random() * 300, .08, 'sine', .06); }
        hud(); return;
      }
    }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
