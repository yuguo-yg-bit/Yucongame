(function () {
  'use strict';
  var ID = 'bubble-shooter';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('bubbleCanvas'), ctx = cv.getContext('2d');
  var W = 420, H = 560;
  var COLS = 8, ROWS = 9, CW = 50, CH = 44, OX = 10, OY = 20, R = 22;
  var PALETTE = ['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#06b6d4'];
  var grid = [], cur = 1, sel = 3, score = 0, round = 0, combo = 0, running = false, raf = 0, last = 0, fly = null, shake = 0;

  function newGrid() {
    grid = [];
    for (var r = 0; r < ROWS; r++) {
      grid[r] = [];
      for (var c = 0; c < COLS; c++) grid[r][c] = r < 4 ? 1 + YG.randInt(5) : 0;
    }
  }
  function colorsOnBoard() {
    var set = {};
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) if (grid[r][c]) set[grid[r][c]] = 1;
    return Object.keys(set).map(Number);
  }
  function nextColor() {
    var cs = colorsOnBoard();
    cur = cs.length ? cs[YG.randInt(cs.length)] : 1 + YG.randInt(5);
  }
  function hud() {
    $('score').textContent = score; $('round').textContent = round;
    $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    newGrid(); nextColor();
    score = 0; round = 0; combo = 0; running = true; fly = null; sel = 3;
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '清台成功！' : '底线失守';
    $('ovText').textContent = '得分 ' + score + ' · 发射 ' + round + ' 次' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function pos(c, r) { return { x: OX + c * CW + CW / 2, y: OY + r * CH + R }; }
  function shoot(col) {
    if (!running || fly) return;
    sel = Math.max(0, Math.min(COLS - 1, col));
    fly = { c: sel, y: H - 46, color: cur, target: -1 };
    YG.tone(520, .06, 'sine', .04);
  }
  function land() {
    var c = fly.c, color = fly.color;
    var lowest = -1;
    for (var r = ROWS - 1; r >= 0; r--) { if (grid[r][c]) { lowest = r; break; } }
    var target = lowest >= 0 ? lowest + 1 : ROWS - 1;
    fly = null;
    if (target >= ROWS) { end(false); return; }
    grid[target][c] = color;
    var group = [], stack = [[target, c]], seen = {};
    while (stack.length) {
      var p = stack.pop(), key = p[0] + ',' + p[1];
      if (seen[key]) continue; seen[key] = 1;
      if (p[0] < 0 || p[0] >= ROWS || p[1] < 0 || p[1] >= COLS) continue;
      if (grid[p[0]][p[1]] !== color) continue;
      group.push(p);
      stack.push([p[0] - 1, p[1]], [p[0] + 1, p[1]], [p[0], p[1] - 1], [p[0], p[1] + 1]);
    }
    if (group.length >= 3) {
      for (var i = 0; i < group.length; i++) grid[group[i][0]][group[i][1]] = 0;
      var gain = group.length * 10 * (1 + Math.min(combo, 5));
      score += gain; combo++; shake = .18;
      YG.tone(660 + group.length * 30, .12, 'sine', .06);
    } else { combo = 0; YG.tone(240, .07, 'triangle', .04); }
    round++;
    if (round % 5 === 0) {
      for (var rr = ROWS - 1; rr >= 1; rr--) grid[rr] = grid[rr - 1].slice();
      grid[0] = [];
      for (var cc = 0; cc < COLS; cc++) grid[0][cc] = 1 + YG.randInt(5);
      for (cc = 0; cc < COLS; cc++) if (grid[ROWS - 1][cc]) { end(false); return; }
    }
    nextColor(); hud();
    var empty = true;
    for (rr = 0; rr < ROWS && empty; rr++) for (cc = 0; cc < COLS; cc++) if (grid[rr][cc]) { empty = false; break; }
    if (empty) end(true);
  }
  function draw() {
    ctx.fillStyle = '#0a1710'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.12)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(8, OY + (ROWS - .5) * CH + 8); ctx.lineTo(W - 8, OY + (ROWS - .5) * CH + 8); ctx.stroke();
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        if (!grid[r][c]) continue;
        var p = pos(c, r);
        ctx.fillStyle = PALETTE[grid[r][c] - 1];
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.beginPath(); ctx.arc(p.x - 6, p.y - 7, 5, 0, 7); ctx.fill();
      }
    }
    if (fly) {
      ctx.fillStyle = PALETTE[fly.color - 1];
      ctx.beginPath(); ctx.arc(pos(fly.c, 0).x, fly.y, R, 0, 7); ctx.fill();
    } else {
      var px = pos(sel, 0).x;
      ctx.strokeStyle = 'rgba(163,230,53,.35)'; ctx.setLineDash([5, 7]);
      ctx.beginPath(); ctx.moveTo(px, OY + 30); ctx.lineTo(px, H - 70); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = PALETTE[cur - 1];
      ctx.beginPath(); ctx.arc(px, H - 46, R, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)';
      ctx.beginPath(); ctx.arc(px - 6, H - 53, 5, 0, 7); ctx.fill();
    }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running && fly) {
      fly.y -= 620 * dt;
      var targetY = OY + ROWS * CH;
      if (fly.y <= targetY) land();
    }
    if (shake > 0) shake -= dt;
    draw();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { sel = Math.max(0, sel - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { sel = Math.min(COLS - 1, sel + 1); e.preventDefault(); }
    else if (e.key === ' ') { shoot(sel); e.preventDefault(); }
    else {
      var k = parseInt(e.key, 10);
      if (k >= 1 && k <= COLS) shoot(k - 1);
    }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    shoot(Math.floor((x - OX) / CW));
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  newGrid(); nextColor(); hud(); raf = requestAnimationFrame(loop);
})();
