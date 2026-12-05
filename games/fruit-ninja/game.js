(function () {
  'use strict';
  var ID = 'fruit-ninja';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('ninjaCanvas'), ctx = cv.getContext('2d');
  var W = 480, H = 560, G = 620;
  var FRUITS = [
    { c: '#ef4444', n: '🍎' }, { c: '#eab308', n: '🍌' }, { c: '#a855f7', n: '🍇' },
    { c: '#22c55e', n: '🍉' }, { c: '#f43f5e', n: '🍓' }, { c: '#f97316', n: '🍊' },
    { c: '#84cc16', n: '🥝' }, { c: '#3b82f6', n: '🫐' }
  ];
  var fruits = [], slices = [], score = 0, combo = 0, comboT = 0, left = 60;
  var running = false, raf = 0, last = 0, spawnT = 0, cutting = false, prev = null;

  function hud() {
    $('score').textContent = score; $('combo').textContent = combo;
    $('time').textContent = left; $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    fruits = []; slices = []; score = 0; combo = 0; comboT = 0; left = 60; running = true; spawnT = 400;
    cutting = false; prev = null;
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end(bomb) {
    running = false;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = bomb ? '切到炸弹！' : '时间到！';
    $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function spawn() {
    var bomb = Math.random() < .16;
    var x = 70 + Math.random() * (W - 140);
    var count = 1 + (Math.random() < .35 ? 1 : 0);
    for (var i = 0; i < count; i++) {
      var f = {
        x: x + i * 34, y: H + 30,
        vx: (W / 2 - x) * .65 + (Math.random() - .5) * 130,
        vy: -(440 + Math.random() * 190),
        r: bomb ? 22 : 20 + Math.random() * 6,
        bomb: bomb, rot: Math.random() * 6, spin: (Math.random() - .5) * 8,
        type: FRUITS[YG.randInt(FRUITS.length)]
      };
      fruits.push(f);
    }
    spawnT = 520 + Math.random() * 420;
  }
  function segCircle(x1, y1, x2, y2, cx, cy, r) {
    var dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
    var t = l2 ? Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / l2)) : 0;
    var px = x1 + t * dx, py = y1 + t * dy;
    return (px - cx) * (px - cx) + (py - cy) * (py - cy) <= r * r;
  }
  function cut(f) {
    if (f.bomb) { YG.bad(); end(true); return; }
    comboT = .85; combo++;
    var gain = 10 * (1 + Math.min(combo, 12));
    score += gain;
    slices.push({ x: f.x, y: f.y, c: f.type.c, life: .4 });
    YG.tone(520 + combo * 35, .08, 'sine', .05);
    hud();
  }
  function slice(x1, y1, x2, y2) {
    if (!running) return;
    for (var i = fruits.length - 1; i >= 0; i--) {
      var f = fruits[i];
      if (segCircle(x1, y1, x2, y2, f.x, f.y, f.r + 6)) { fruits.splice(i, 1); cut(f); if (!running) return; }
    }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      spawnT -= dt * 1000; if (spawnT <= 0) spawn();
      if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
      for (var i = fruits.length - 1; i >= 0; i--) {
        var f = fruits[i];
        f.vy += G * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.spin * dt;
        if (f.y > H + 60) { fruits.splice(i, 1); combo = 0; }
      }
      for (i = slices.length - 1; i >= 0; i--) { slices[i].life -= dt; if (slices[i].life <= 0) slices.splice(i, 1); }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#081710'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(34,197,94,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < fruits.length; i++) {
      var f = fruits[i];
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
      if (f.bomb) {
        ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.arc(0, 0, f.r, 0, 7); ctx.fill();
        ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -f.r); ctx.quadraticCurveTo(10, -f.r - 14, 4, -f.r - 22); ctx.stroke();
        ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(4, -f.r - 23, 4, 0, 7); ctx.fill();
      } else {
        ctx.fillStyle = f.type.c; ctx.beginPath(); ctx.arc(0, 0, f.r, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.beginPath(); ctx.arc(-f.r * .3, -f.r * .3, f.r * .22, 0, 7); ctx.fill();
        ctx.fillStyle = '#166534'; ctx.fillRect(-2, -f.r - 5, 4, 7);
      }
      ctx.restore();
    }
    for (i = 0; i < slices.length; i++) {
      var s = slices[i];
      ctx.globalAlpha = Math.max(0, s.life / .4);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(s.x - 34, s.y - 12); ctx.lineTo(s.x + 34, s.y + 12); ctx.stroke();
      ctx.strokeStyle = s.c; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(s.x - 24, s.y + 14); ctx.lineTo(s.x + 24, s.y - 14); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    if (cutting && prev) {
      ctx.strokeStyle = 'rgba(163,230,53,.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(prev.x, prev.y); ctx.stroke();
    }
  }
  function point(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); cutting = true; prev = point(e); try { cv.setPointerCapture(e.pointerId); } catch (err) {} });
  cv.addEventListener('pointermove', function (e) {
    if (!cutting || !prev) return;
    var p = point(e); slice(prev.x, prev.y, p.x, p.y); prev = p;
  });
  cv.addEventListener('pointerup', function () { cutting = false; prev = null; });
  cv.addEventListener('pointercancel', function () { cutting = false; prev = null; });
  window.addEventListener('keydown', function (e) {
    if (e.key === ' ' && running) { e.preventDefault(); slice(-20, H / 2, W + 20, H / 2); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
