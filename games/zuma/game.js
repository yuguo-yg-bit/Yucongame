(function () {
  'use strict';
  var ID = 'zuma';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('zumaCanvas'), ctx = cv.getContext('2d'), W = 620, H = 400;
  var R = 15, SP = 0.03, COL = ['#f43f5e', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#06b6d4'];
  var balls = [], cur = 0, aim = 0.5, score = 0, combo = 0, headT = 0, running = false, raf = 0, last = 0;

  function path(t) { return { x: 575 - t * 520, y: 200 + Math.sin(t * Math.PI * 3) * 70 }; }
  function pick() { return YG.randInt(COL.length); }
  function hud() { $('score').textContent = score; $('combo').textContent = combo; $('best').textContent = YG.best(ID) || '--'; }
  function ballPos(i) { return path(headT - i * SP); }

  function start() {
    score = 0; combo = 0; balls = []; headT = 0.05; cur = pick(); aim = 0.55; running = true;
    for (var i = 0; i < 6; i++) balls.push(pick());
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '清空啦！' : '球进洞了！';
    $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function resolve(idx) {
    var c = balls[idx], a = idx, b = idx;
    while (a - 1 >= 0 && balls[a - 1] === c) a--;
    while (b + 1 < balls.length && balls[b + 1] === c) b++;
    if (b - a + 1 >= 3) {
      var n = b - a + 1;
      balls.splice(a, n);
      score += n * 10 * (combo + 1); combo++; YG.good(); hud();
      if (balls.length === 0) { headT = 0.03; var m = 5 + YG.randInt(3); for (var k = 0; k < m; k++) balls.push(pick()); }
    } else { combo = 0; hud(); }
  }
  function shoot() {
    if (!running) return;
    var bestI = 0, bestD = 1e9, i, p, d;
    for (i = 0; i < balls.length; i++) { p = ballPos(i); d = Math.abs(pathT(p) - aim); if (d < bestD) { bestD = d; bestI = i; } }
    var pt = pathT(ballPos(bestI));
    var insert = aim < pt ? bestI : bestI + 1;
    balls.splice(insert, 0, cur); cur = pick(); resolve(insert); YG.tone(520, .06, 'square', .05);
  }
  function pathT(p) { return (575 - p.x) / 520; }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      headT += dt * 0.021;
      if (headT >= 0.99) end(false);
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#08160f'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.14)'; ctx.lineWidth = R * 2 + 10; ctx.beginPath();
    for (var t = 0; t <= 1.001; t += .01) { var p = path(t); if (t === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); } ctx.stroke();
    ctx.strokeStyle = 'rgba(74,222,128,.35)'; ctx.lineWidth = 2; ctx.stroke();
    var hole = path(1); ctx.fillStyle = '#010703'; ctx.beginPath(); ctx.arc(hole.x, hole.y, R + 7, 0, 7); ctx.fill();
    for (var i = balls.length - 1; i >= 0; i--) {
      var q = ballPos(i); if (q.x < -20 || q.x > W + 20) continue;
      ctx.fillStyle = COL[balls[i]]; ctx.beginPath(); ctx.arc(q.x, q.y, R, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(q.x - 4, q.y - 4, 4, 0, 7); ctx.fill();
    }
    var ap = path(Math.max(0, Math.min(1, aim)));
    ctx.strokeStyle = 'rgba(163,230,53,.6)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(ap.x, 380); ctx.lineTo(ap.x, ap.y - 26); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = COL[cur]; ctx.beginPath(); ctx.arc(ap.x, 380, R + 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif'; ctx.fillText('当前球 · 点击轨道发射', 12, 22);
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    aim = Math.max(0, Math.min(1, (575 - x) / 520)); shoot();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { aim = Math.max(0, aim - .04); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { aim = Math.min(1, aim + .04); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { shoot(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
