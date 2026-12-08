(function () {
  'use strict';
  var ID = 'samegame';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var COLS = 10, ROWS = 8, CELL = 52, OX = 60, OY = 32;
  var COL = ['#f87171', '#fb923c', '#facc15', '#a3e635', '#38bdf8'];
  var grid = [], score, running, bestAtStart, cx, cy, hover, flash;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    var left = 0; for (var x = 0; x < COLS; x++) for (var y = 0; y < ROWS; y++) if (grid[x][y] >= 0) left++;
    $('extra').textContent = left;
    return left;
  }
  function init() {
    grid = [];
    for (var x = 0; x < COLS; x++) { grid[x] = []; for (var y = 0; y < ROWS; y++) grid[x][y] = YG.randInt(COL.length); }
  }
  function flood(sx, sy) {
    var col = grid[sx][sy]; if (col < 0) return [];
    var seen = {}, q = [[sx, sy]], out = [], dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    seen[sx + ',' + sy] = 1;
    while (q.length) {
      var p = q.shift(); out.push(p);
      for (var d = 0; d < 4; d++) {
        var nx = p[0] + dirs[d][0], ny = p[1] + dirs[d][1], key = nx + ',' + ny;
        if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && !seen[key] && grid[nx][ny] === col) { seen[key] = 1; q.push([nx, ny]); }
      }
    }
    return out;
  }
  function collapse() {
    for (var x = 0; x < COLS; x++) {
      var vals = [];
      for (var y = ROWS - 1; y >= 0; y--) if (grid[x][y] >= 0) vals.push(grid[x][y]);
      for (var k = 0, y2 = ROWS - 1; y2 >= 0; y2--, k++) grid[x][y2] = k < vals.length ? vals[k] : -1;
    }
  }
  function hasMove() {
    for (var x = 0; x < COLS; x++) for (var y = 0; y < ROWS; y++) if (grid[x][y] >= 0 && flood(x, y).length >= 2) return true;
    return false;
  }
  function removeAt(x, y) {
    if (!running) return;
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS || grid[x][y] < 0) return;
    var group = flood(x, y);
    if (group.length < 2) { YG.bad(); return; }
    var n = group.length;
    group.forEach(function (p) { grid[p[0]][p[1]] = -1; });
    score += n * (n - 1); YG.good();
    collapse(); flash = .2;
    var left = hud();
    if (left === 0) { finish('棋盘清空，完美！'); return; }
    if (!hasMove()) finish('已无可消除的方块。');
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; init(); cx = 0; cy = 0; hover = null; flash = 0;
    var left = hud(); if (left === 0 || !hasMove()) { init(); hud(); }
    draw();
  }
  function finish(msg) {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '结算';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    var group = hover ? flood(hover[0], hover[1]) : [];
    var inGroup = {}; group.forEach(function (p) { inGroup[p[0] + ',' + p[1]] = 1; });
    for (var x = 0; x < COLS; x++) for (var y = 0; y < ROWS; y++) {
      var v = grid[x][y], px = OX + x * CELL, py = OY + y * CELL;
      c.fillStyle = 'rgba(255,255,255,.03)'; c.fillRect(px + 2, py + 2, CELL - 4, CELL - 4);
      if (v < 0) continue;
      c.fillStyle = COL[v];
      c.fillRect(px + 3, py + 3, CELL - 6, CELL - 6);
      if (inGroup[x + ',' + y] && group.length >= 2) {
        c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(px + 2, py + 2, CELL - 4, CELL - 4);
      }
    }
    c.strokeStyle = '#a3e635'; c.lineWidth = 2; c.strokeRect(OX + cx * CELL, OY + cy * CELL, CELL, CELL);
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left';
    c.fillText('提示：一次消掉越多，得分越高（n×(n−1)）', 60, H - 12);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { cx = Math.max(0, cx - 1); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { cx = Math.min(COLS - 1, cx + 1); e.preventDefault(); }
    else if (k === 'arrowup' || k === 'w') { cy = Math.max(0, cy - 1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { cy = Math.min(ROWS - 1, cy + 1); e.preventDefault(); }
    else if (k === ' ') { removeAt(cx, cy); e.preventDefault(); }
    hover = [cx, cy]; draw();
  });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect();
    var x = Math.floor(((e.clientX - r.left) / r.width * W - OX) / CELL);
    var y = Math.floor(((e.clientY - r.top) / r.height * H - OY) / CELL);
    hover = (x >= 0 && x < COLS && y >= 0 && y < ROWS) ? [x, y] : null; draw();
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = Math.floor(((e.clientX - r.left) / r.width * W - OX) / CELL);
    var y = Math.floor(((e.clientY - r.top) / r.height * H - OY) / CELL);
    removeAt(x, y); e.preventDefault();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; init(); hud(); draw();
})();