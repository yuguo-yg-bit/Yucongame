(function () {
  'use strict';
  var ID = 'stack-tower';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('stackCanvas'), ctx = cv.getContext('2d');
  var W = 420, H = 540, STEP = 36, BASE = 488;
  var COLORS = ['#16a34a', '#22c55e', '#4ade80', '#a3e635', '#2f9d5e', '#65a30d', '#15803d'];
  var tower = [], cur = null, debris = [], score = 0, combo = 0, running = false, raf = 0, last = 0, camY = 0;

  function hud() {
    $('score').textContent = score; $('floor').textContent = tower.length;
    $('combo').textContent = combo; $('best').textContent = YG.best(ID) || '--';
  }
  function makeCur() {
    var lastBlock = tower[tower.length - 1];
    cur = { x: lastBlock ? lastBlock.x : 120, w: lastBlock ? lastBlock.w : 180, dir: Math.random() < .5 ? -1 : 1, color: COLORS[tower.length % COLORS.length] };
  }
  function start() {
    tower = [{ x: 120, w: 180, color: '#16a34a' }];
    debris = []; score = 0; combo = 0; running = true; camY = 0;
    makeCur(); $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end() {
    running = false;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '塔倒了！';
    $('ovText').textContent = '共叠 ' + tower.length + ' 层 · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再叠一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function drop() {
    if (!running || !cur) return;
    var top = tower[tower.length - 1];
    var left = Math.max(cur.x, top.x), right = Math.min(cur.x + cur.w, top.x + top.w);
    var overlap = right - left;
    if (overlap <= 5) {
      debris.push({ x: cur.x, y: BASE - tower.length * STEP - camY - 70, w: cur.w, color: cur.color, vy: 0 });
      YG.bad(); cur = null; end(); return;
    }
    var perfect = Math.abs(cur.x - top.x) < 6 && Math.abs(cur.w - top.w) < 6;
    if (perfect) { combo++; score += 100 + combo * 20; YG.good(); }
    else { combo = 0; score += Math.round(overlap / top.w * 40); YG.tone(420, .07, 'triangle', .05); }
    if (cur.x < left - 1) debris.push({ x: cur.x, y: BASE - tower.length * STEP - camY - 70, w: left - cur.x, color: cur.color, vy: 0 });
    if (right < cur.x + cur.w - 1) debris.push({ x: right, y: BASE - tower.length * STEP - camY - 70, w: cur.x + cur.w - right, color: cur.color, vy: 0 });
    tower.push({ x: left, w: overlap, color: cur.color });
    camY = Math.max(0, tower.length * STEP - 280);
    makeCur(); hud();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running && cur) {
      cur.x += cur.dir * 150 * dt;
      if (cur.x <= 12) { cur.x = 12; cur.dir = 1; }
      if (cur.x + cur.w >= W - 12) { cur.x = W - 12 - cur.w; cur.dir = -1; }
    }
    for (var i = debris.length - 1; i >= 0; i--) {
      debris[i].vy += 900 * dt; debris[i].y += debris[i].vy * dt;
      if (debris[i].y > H + 80) debris.splice(i, 1);
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#0a1710'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(74,222,128,.045)';
    for (var y = 0; y < H; y += 36) ctx.fillRect(0, y, W, 1);
    for (var i = 0; i < tower.length; i++) {
      var b = tower[i], by = BASE - i * STEP - camY;
      if (by < -40 || by > H + 40) continue;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, by - STEP + 4, b.w, STEP - 7);
      ctx.fillStyle = 'rgba(255,255,255,.16)';
      ctx.fillRect(b.x, by - STEP + 4, b.w, 4);
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1;
      ctx.strokeRect(b.x, by - STEP + 4, b.w, STEP - 7);
    }
    for (var j = 0; j < debris.length; j++) {
      var d = debris[j];
      ctx.fillStyle = d.color; ctx.globalAlpha = .8;
      ctx.fillRect(d.x, d.y, d.w, STEP - 7); ctx.globalAlpha = 1;
    }
    if (cur && running) {
      var cy = BASE - tower.length * STEP - camY - 70;
      ctx.fillStyle = cur.color;
      ctx.fillRect(cur.x, cy, cur.w, STEP - 7);
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.fillRect(cur.x, cy, cur.w, 4);
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2;
      ctx.strokeRect(cur.x, cy, cur.w, STEP - 7);
    }
  }
  window.addEventListener('keydown', function (e) {
    if (!running || !cur) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { cur.x = Math.max(12, cur.x - 18); cur.dir = -1; e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { cur.x = Math.min(W - 12 - cur.w, cur.x + 18); cur.dir = 1; e.preventDefault(); }
    else if (e.key === ' ') { drop(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); drop(); });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  tower = [{ x: 120, w: 180, color: '#16a34a' }]; makeCur(); hud(); raf = requestAnimationFrame(loop);
})();
