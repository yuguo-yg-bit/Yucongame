(function () {
  'use strict';
  var ID = 'golf';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('golfCanvas'), ctx = cv.getContext('2d'), W = 480, H = 420;
  var ball, hole, walls, strokes, holeNo, score, running = false, dragging = false, aimA = 0, aimP = 0, raf = 0;

  function setupHole(n) {
    var layouts = [
      { b: [60, 340], h: [410, 70], w: [[200, 120, 22, 160]] },
      { b: [60, 90], h: [410, 350], w: [[180, 180, 22, 180], [300, 40, 22, 150]] },
      { b: [240, 360], h: [240, 60], w: [[120, 140, 180, 20], [300, 200, 140, 20]] },
      { b: [60, 210], h: [420, 210], w: [[160, 60, 20, 120], [160, 240, 20, 120], [280, 150, 20, 120]] },
      { b: [240, 360], h: [240, 80], w: [[100, 160, 220, 20], [200, 220, 20, 160]] },
      { b: [60, 350], h: [420, 60], w: [[150, 120, 20, 200], [260, 180, 20, 200], [340, 60, 20, 160]] }
    ];
    var L = layouts[(n - 1) % layouts.length];
    ball = { x: L.b[0], y: L.b[1], vx: 0, vy: 0 };
    hole = { x: L.h[0], y: L.h[1] };
    walls = L.w.map(function (a) { return { x: a[0], y: a[1], w: a[2], h: a[3] }; });
  }
  function hud() { $('score').textContent = score; $('strokes').textContent = strokes; $('best').textContent = YG.best(ID) || '--'; }
  function start() { score = 0; strokes = 0; holeNo = 1; setupHole(1); running = true; $('overlay').classList.add('hidden'); hud(); }
  function end() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '打完 6 洞！'; $('ovText').textContent = '总杆数 ' + strokes + '，得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function hit(angle, power) {
    if (!running || Math.hypot(ball.vx, ball.vy) > 6) return;
    ball.vx = Math.cos(angle) * power; ball.vy = Math.sin(angle) * power; strokes++; YG.tone(300, .08, 'triangle', .06); hud();
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    if (running && Math.hypot(ball.vx, ball.vy) > 3) {
      var steps = 3;
      for (var s = 0; s < steps; s++) {
        ball.x += ball.vx / steps; ball.y += ball.vy / steps;
        ball.vx *= .988; ball.vy *= .988;
        if (ball.x < 12) { ball.x = 12; ball.vx *= -.7; }
        if (ball.x > W - 12) { ball.x = W - 12; ball.vx *= -.7; }
        if (ball.y < 12) { ball.y = 12; ball.vy *= -.7; }
        if (ball.y > H - 12) { ball.y = H - 12; ball.vy *= -.7; }
        walls.forEach(function (w) {
          if (ball.x > w.x - 9 && ball.x < w.x + w.w + 9 && ball.y > w.y - 9 && ball.y < w.y + w.h + 9) {
            var cx = w.x + w.w / 2, cy = w.y + w.h / 2;
            if (Math.abs(ball.x - cx) / (w.w / 2 + 9) > Math.abs(ball.y - cy) / (w.h / 2 + 9)) ball.vx *= -.8; else ball.vy *= -.8;
            ball.x += ball.vx * .3; ball.y += ball.vy * .3;
          }
        });
        if (Math.hypot(ball.x - hole.x, ball.y - hole.y) < 15) {
          ball.vx = ball.vy = 0; score += Math.max(30, 200 - strokes * 15); YG.good(); holeNo++;
          if (holeNo > 6) { end(); return; }
          strokes = 0; setupHole(holeNo); hud(); break;
        }
      }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#0c2a1a'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(120,220,160,.04)'; for (var y = 0; y < H; y += 26) ctx.fillRect(0, y, W, 1);
    walls.forEach(function (w) { ctx.fillStyle = '#1e5f3c'; ctx.fillRect(w.x, w.y, w.w, w.h); ctx.strokeStyle = 'rgba(163,230,53,.3)'; ctx.strokeRect(w.x, w.y, w.w, w.h); });
    ctx.fillStyle = '#010703'; ctx.beginPath(); ctx.arc(hole.x, hole.y, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hole.x, hole.y - 20); ctx.lineTo(hole.x, hole.y - 34); ctx.stroke();
    if (dragging) {
      ctx.strokeStyle = 'rgba(244,201,93,.8)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(ball.x, ball.y); ctx.lineTo(ball.x - Math.cos(aimA) * aimP, ball.y - Math.sin(aimA) * aimP); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ball.x, ball.y, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(ball.x - 3, ball.y - 3, 3, 0, 7); ctx.fill();
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif'; ctx.fillText('第 ' + Math.min(6, holeNo) + ' / 6 洞', 12, 22);
  }
  function pos(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return; var p = pos(e);
    if (Math.hypot(p.x - ball.x, p.y - ball.y) < 40) { dragging = true; updateAim(p); }
    else if (dragging) { hit(aimA, aimP); dragging = false; }
  });
  cv.addEventListener('pointermove', function (e) { if (dragging) updateAim(pos(e)); });
  cv.addEventListener('pointerup', function () { if (dragging) { hit(aimA, aimP); dragging = false; } });
  function updateAim(p) { var dx = ball.x - p.x, dy = ball.y - p.y; aimA = Math.atan2(dy, dx); aimP = Math.min(15, Math.hypot(dx, dy) * .12); }
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowUp') { aimA -= .12; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { aimA += .12; e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { hit(aimA, 12); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); setupHole(1); loop();
})();
