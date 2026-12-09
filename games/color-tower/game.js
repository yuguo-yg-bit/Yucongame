(function () {
  'use strict';
  var ID = 'color-tower';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 6, ROWS = 8, CELL = 50, OX = (W - COLS * CELL) / 2, OY = 60;
  var COLORS = ['#22c55e', '#a3e635', '#f4c95d', '#7dd3fc', '#f472b6'];
  var grid = [], curCol = 2, curColor = 0, nextColor = 0, score = 0, layers = 0, running = false, raf, last, fallAnim = null;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = layers; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    grid = []; for (var y = 0; y < ROWS; y++) { grid[y] = []; for (var x = 0; x < COLS; x++) grid[y][x] = -1; }
    score = 0; layers = 0; curCol = 2; curColor = YG.randInt(COLORS.length); nextColor = YG.randInt(COLORS.length);
    fallAnim = null; running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '叠了 ' + layers + ' 层，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function drop() {
    if (!running || fallAnim) return;
    var row = -1;
    for (var y = ROWS - 1; y >= 0; y--) if (grid[y][curCol] === -1) { row = y; break; }
    if (row < 0) { end('塔顶满了！'); return; }
    fallAnim = { col: curCol, row: row, color: curColor, t: 0 };
  }
  function settle() {
    var col = fallAnim.col, row = fallAnim.row, color = fallAnim.color;
    grid[row][col] = color; layers++; fallAnim = null;
    var toClear = [];
    function scanRow(y) {
      var first = -1, run = 1;
      for (var x = 0; x < COLS; x++) {
        var v = grid[y][x];
        if (v >= 0 && v === first) { run++; }
        else { if (first >= 0 && run >= 3) markRow(y, x - run, run); first = v; run = 1; }
      }
      if (first >= 0 && run >= 3) markRow(y, COLS - run, run);
    }
    function scanCol(x) {
      var first = -1, run = 1;
      for (var y = 0; y < ROWS; y++) {
        var v = grid[y][x];
        if (v >= 0 && v === first) { run++; }
        else { if (first >= 0 && run >= 3) markCol(x, y - run, run); first = v; run = 1; }
      }
      if (first >= 0 && run >= 3) markCol(x, ROWS - run, run);
    }
    function markRow(y, start, len) { for (var k = 0; k < len; k++) toClear.push([y, start + k]); }
    function markCol(x, start, len) { for (var k = 0; k < len; k++) toClear.push([start + k, x]); }
    for (var y = 0; y < ROWS; y++) scanRow(y);
    for (var x = 0; x < COLS; x++) scanCol(x);
    var cleared = {};
    toClear.forEach(function (p) { var yy = p[0], xx = p[1]; cleared[yy + ',' + xx] = 1; });
    var n = Object.keys(cleared).length;
    if (n > 0) {
      Object.keys(cleared).forEach(function (k) { var p = k.split(','); grid[Number(p[0])][Number(p[1])] = -1; });
      score += n * 25; YG.good();
      for (var x2 = 0; x2 < COLS; x2++) {
        var w = ROWS - 1;
        for (var y3 = ROWS - 1; y3 >= 0; y3--) if (grid[y3][x2] >= 0) grid[w--][x2] = grid[y3][x2];
        for (var y4 = w; y4 >= 0; y4--) grid[y4][x2] = -1;
      }
    }
    curColor = nextColor; nextColor = YG.randInt(COLORS.length);
    var topFull = false; for (var x3 = 0; x3 < COLS; x3++) if (grid[0][x3] >= 0) topFull = true;
    if (topFull) end('塔顶满了！');
    hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (fallAnim) { fallAnim.t += dt * 7; if (fallAnim.t >= 1) settle(); draw(); }
    raf = requestAnimationFrame(tick);
  }
  function draw() {
    if (!grid.length) { for (var yy = 0; yy < ROWS; yy++) { grid[yy] = []; for (var xx = 0; xx < COLS; xx++) grid[yy][xx] = -1; } }
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#12301f'; c.fillRect(OX, OY - 4, COLS * CELL, ROWS * CELL + 8);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var xx = OX + x * CELL, yy = OY + y * CELL;
      c.fillStyle = 'rgba(255,255,255,.03)'; c.fillRect(xx + 2, yy + 2, CELL - 4, CELL - 4);
      var col = grid[y][x];
      if (col >= 0) drawBlock(xx, yy, col);
    }
    if (fallAnim && running) {
      var fx = OX + fallAnim.col * CELL, fy = OY + fallAnim.row * CELL;
      var ty = OY - CELL, py = ty + (fy - ty) * Math.min(1, fallAnim.t);
      drawBlock(fx, py, fallAnim.color);
    } else if (running) {
      drawBlock(OX + curCol * CELL, 8, curColor);
    }
    c.fillStyle = '#a3e635'; c.fillRect(OX + curCol * CELL, OY - 6, CELL, 3);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('← → 移动落点 · 空格/点击落下 · 三个同色相连消除', 12, 30);
    c.fillStyle = '#f4c95d'; c.textAlign = 'right'; c.fillText('下一个：', W / 2 + 120, 30);
    c.fillStyle = COLORS[nextColor]; c.fillRect(W / 2 + 195, 17, 16, 16);
  }
  function drawBlock(x, y, col) {
    c.fillStyle = COLORS[col]; c.fillRect(x + 3, y + 3, CELL - 6, CELL - 6);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 6, y + 6, CELL - 12, 8);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { curCol = Math.max(0, curCol - 1); e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { curCol = Math.min(COLS - 1, curCol + 1); e.preventDefault(); }
    if (k === ' ' || k === 'arrowdown' || k === 's') { drop(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    var c2 = Math.floor((mx - OX) / CELL);
    if (c2 >= 0 && c2 < COLS) { curCol = c2; drop(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
