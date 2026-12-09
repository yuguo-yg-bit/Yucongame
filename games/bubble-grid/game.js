(function () {
  'use strict';
  var ID = 'bubble-grid';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 9, ROWS = 7, CELL = 52, OX = (W - COLS * CELL) / 2, OY = 46;
  var COLORS = ['#22c55e', '#a3e635', '#f4c95d', '#7dd3fc', '#f472b6', '#c4b5fd'];
  var board = [], score = 0, combo = 0, running = false, raf, last;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = combo; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; combo = 0; board = [];
    for (var y = 0; y < ROWS; y++) { board[y] = []; for (var x = 0; x < COLS; x++) board[y][x] = YG.randInt(COLORS.length); }
    running = true; $('overlay').classList.add('hidden'); hud();
  }
  function flood(x, y, col, seen, out) {
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return;
    if (board[y][x] !== col || seen[y][x]) return;
    seen[y][x] = 1; out.push([x, y]);
    flood(x + 1, y, col, seen, out); flood(x - 1, y, col, seen, out);
    flood(x, y + 1, col, seen, out); flood(x, y - 1, col, seen, out);
  }
  function collapse() {
    for (var x = 0; x < COLS; x++) {
      var writes = ROWS - 1;
      for (var y = ROWS - 1; y >= 0; y--) if (board[y][x] >= 0) board[writes--][x] = board[y][x];
      for (var y2 = writes; y2 >= 0; y2--) board[y2][x] = YG.randInt(COLORS.length);
    }
  }
  function hasMove() {
    var seen = [];
    for (var y = 0; y < ROWS; y++) { seen[y] = []; for (var x = 0; x < COLS; x++) seen[y][x] = 0; }
    for (var yy = 0; yy < ROWS; yy++) for (var xx = 0; xx < COLS; xx++) {
      if (seen[yy][xx]) continue;
      var out = []; flood(xx, yy, board[yy][xx], seen, out);
      if (out.length >= 2) return true;
    }
    return false;
  }
  function pop(x, y) {
    if (!running || x < 0 || y < 0 || x >= COLS || y >= ROWS) return;
    var col = board[y][x], seen = [];
    for (var yy = 0; yy < ROWS; yy++) { seen[yy] = []; for (var xx = 0; xx < COLS; xx++) seen[yy][xx] = 0; }
    var out = []; flood(x, y, col, seen, out);
    if (out.length < 2) { YG.bad(); combo = 0; hud(); return; }
    out.forEach(function (p) { board[p[1]][p[0]] = -1; });
    var gain = out.length * (out.length - 1) * 8 * (combo + 1);
    score += gain; combo++; YG.good();
    collapse();
    while (!hasMove()) collapse();
    hud();
    $('best').textContent = YG.best(ID) || '--';
    YG.best(ID, score);
  }
  function draw() {
    if (!board.length) { for (var yy = 0; yy < ROWS; yy++) { board[yy] = []; for (var xx = 0; xx < COLS; xx++) board[yy][xx] = YG.randInt(COLORS.length); } }
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#86efac'; c.font = '15px sans-serif'; c.textAlign = 'left';
    c.fillText('点击相连的同色泡泡成片消除（≥2）', 12, 26);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var xx = OX + x * CELL, yy = OY + y * CELL, col = board[y][x];
      c.fillStyle = '#0c1f14'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2);
      if (col >= 0) {
        c.fillStyle = COLORS[col]; c.beginPath(); c.arc(xx + CELL / 2, yy + CELL / 2, CELL / 2 - 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(xx + CELL / 2 - 6, yy + CELL / 2 - 6, 6, 0, Math.PI * 2); c.fill();
      }
    }
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    pop(Math.floor((mx - OX) / CELL), Math.floor((my - OY) / CELL));
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
