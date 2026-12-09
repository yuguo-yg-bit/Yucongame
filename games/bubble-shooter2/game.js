(function () {
  'use strict';
  var ID = 'bubble-shooter2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var COLORS = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc'];
  var CELL = 30, COLS = 16, TOP = 30, grid = [], shooter = { x: W / 2, y: H - 34, color: 0, next: 0 };
  var cur = null, aimX = W / 2, shots = 0, combo = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = shots + '发';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '游戏结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() {
    grid = [];
    for (var r = 0; r < 6; r++) { grid[r] = []; for (var col = 0; col < COLS; col++) grid[r][col] = YG.randInt(COLORS.length); }
    cur = null; shots = 0; combo = 0;
    shooter.color = YG.randInt(COLORS.length); shooter.next = YG.randInt(COLORS.length);
    aimX = W / 2;
  }
  function floodFill(r, col, target, newColor, seen) {
    if (r < 0 || r >= grid.length || col < 0 || col >= COLS) return 0;
    if (seen[r + ',' + col]) return 0;
    if (grid[r][col] !== target) return 0;
    seen[r + ',' + col] = 1; grid[r][col] = newColor;
    var n = 1;
    n += floodFill(r - 1, col, target, newColor, seen);
    n += floodFill(r + 1, col, target, newColor, seen);
    n += floodFill(r, col - 1, target, newColor, seen);
    n += floodFill(r, col + 1, target, newColor, seen);
    return n;
  }
  function drop() {
    if (!running || cur) return;
    var dx = aimX - shooter.x, dy = -200;
    var len = Math.hypot(dx, dy) || 1;
    cur = { x: shooter.x, y: shooter.y - 16, vx: dx / len * 420, vy: dy / len * 420, color: shooter.color };
    shooter.color = shooter.next; shooter.next = YG.randInt(COLORS.length); shots++; hud();
  }
  function land(x, y) {
    var r = Math.max(0, Math.round((y - TOP) / CELL)), col = Math.max(0, Math.min(COLS - 1, Math.round((x - CELL / 2) / CELL)));
    while (r < grid.length && grid[r][col] !== undefined) r++;
    if (r >= 12) { finish('压到底线', '泡泡堆到底了'); return; }
    if (!grid[r]) grid[r] = [];
    for (var j = 0; j < COLS; j++) if (grid[r][j] === undefined) grid[r][j] = -1;
    grid[r][col] = cur.color; cur = null;
    var seen = {}, n = floodFill(r, col, cur === null ? grid[r][col] : grid[r][col], grid[r][col], seen);
    if (n >= 3) {
      // 移除同色连通块
      var toDel = Object.keys(seen).map(function (k) { return k.split(',').map(Number); });
      toDel.forEach(function (p) { grid[p[0]][p[1]] = -1; });
      // 清除空行并下落悬空块（简化：压缩所有 -1 到顶）
      var compact = [];
      for (var rr = 0; rr < grid.length; rr++) {
        var row = grid[rr].filter(function (v) { return v !== -1; });
        if (row.length) compact.push(row);
      }
      grid = compact;
      addScore(n * 12 * (1 + Math.floor(combo / 3))); combo++; YG.good();
      if (!grid.length) { addScore(200); finish('清屏！', '全部泡泡清空'); }
    } else { combo = 0; YG.tone(200, .1, 'sine', .04); }
  }
  function update(dt) {
    if (!cur) return;
    cur.x += cur.vx * dt; cur.y += cur.vy * dt;
    if (cur.x < CELL / 2) { cur.x = CELL / 2; cur.vx *= -1; }
    if (cur.x > W - CELL / 2) { cur.x = W - CELL / 2; cur.vx *= -1; }
    var hit = false;
    for (var r = 0; r < grid.length && !hit; r++) for (var col = 0; col < COLS; col++) {
      if (grid[r][col] === undefined || grid[r][col] < 0) continue;
      var bx = CELL / 2 + col * CELL, by = TOP + r * CELL;
      if (Math.hypot(cur.x - bx, cur.y - by) < CELL * .9) { hit = true; break; }
    }
    if (hit || cur.y < TOP) land(cur.x, Math.max(TOP, cur.y));
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var r = 0; r < grid.length; r++) for (var col = 0; col < COLS; col++) {
      var v = grid[r][col];
      if (v === undefined || v < 0) continue;
      var x = CELL / 2 + col * CELL, y = TOP + r * CELL;
      c.fillStyle = COLORS[v]; c.beginPath(); c.arc(x, y, CELL * .44, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.stroke();
    }
    if (cur) { c.fillStyle = COLORS[cur.color]; c.beginPath(); c.arc(cur.x, cur.y, CELL * .44, 0, Math.PI * 2); c.fill(); }
    // 瞄准线
    c.strokeStyle = 'rgba(163,230,53,.5)'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(shooter.x, shooter.y - 16); c.lineTo(aimX, TOP); c.stroke(); c.setLineDash([]);
    // 发射器
    c.fillStyle = COLORS[shooter.color]; c.beginPath(); c.arc(shooter.x, shooter.y, 16, 0, Math.PI * 2); c.fill();
    c.fillStyle = COLORS[shooter.next]; c.beginPath(); c.arc(shooter.x + 44, shooter.y, 11, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 26);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('移动鼠标/手指瞄准，点击发射 · 三个同色相连消除', 12, 13);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function setAim(e) { var r = cv.getBoundingClientRect(); aimX = Math.max(20, Math.min(W - 20, (e.clientX - r.left) * W / r.width)); }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') { aimX = Math.max(20, aimX - 24); e.preventDefault(); }
    if (e.key === 'ArrowRight') { aimX = Math.min(W - 20, aimX + 24); e.preventDefault(); }
    if (e.code === 'Space') { drop(); e.preventDefault(); }
  });
  cv.addEventListener('pointermove', setAim);
  cv.addEventListener('pointerdown', function (e) { setAim(e); drop(); e.preventDefault(); });
  reset(); hud(); draw();
})();
