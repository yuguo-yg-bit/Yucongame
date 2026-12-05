(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('mergeCanvas'), ctx = cv.getContext('2d');
  var COLS = 5, ROWS = 6, W = 400, H = 500, cw = W / COLS, ch = 70, top = 80;
  var grid = [], score = 0, cur = 2, next = 2, over = false, busy = false;

  function reset() {
    grid = Array.from({ length: ROWS }, function () { return Array(COLS).fill(0); });
    score = 0; cur = 2; next = Math.random() < .7 ? 2 : 4; over = false; busy = false;
    $('overlay').classList.add('hidden'); hud(); draw();
  }
  function hud() {
    $('score').textContent = score;
    var mx = 0; grid.forEach(function (r) { r.forEach(function (v) { mx = Math.max(mx, v); }); });
    $('maxTile').textContent = mx || 2;
    $('best').textContent = YG.best('mergedrop_best') || '--';
  }
  function color(v) {
    var map = { 2: '#1e5f3c', 4: '#2f9d5e', 8: '#49bd73', 16: '#6ed691', 32: '#93e8a9', 64: '#a3e635', 128: '#f4c95d', 256: '#fbbf24', 512: '#f97316', 1024: '#ec4899', 2048: '#a855f7' };
    return map[v] || '#f0abfc';
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.06)'; ctx.fillRect(0, top - 8, W, 2);
    for (var c = 0; c < COLS; c++) {
      ctx.strokeStyle = 'rgba(74,222,128,.1)'; ctx.beginPath(); ctx.moveTo(c * cw, top); ctx.lineTo(c * cw, H); ctx.stroke();
    }
    ctx.font = '600 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#8fae9e';
    ctx.fillText('点击某一列落下数字', W / 2, 28);
    ctx.fillStyle = '#a3e635'; ctx.font = '800 22px sans-serif';
    ctx.fillText('下一个：' + next, W / 2, 58);
    for (var r = 0; r < ROWS; r++) for (c = 0; c < COLS; c++) {
      var v = grid[r][c]; if (!v) continue;
      var x = c * cw + 6, y = top + r * ch + 6;
      ctx.fillStyle = color(v); ctx.beginPath(); ctx.roundRect(x, y, cw - 12, ch - 12, 10); ctx.fill();
      ctx.fillStyle = v >= 64 ? '#0b2a19' : '#eafff2'; ctx.font = '800 ' + (v >= 1000 ? 20 : 25) + 'px sans-serif';
      ctx.textBaseline = 'middle'; ctx.fillText(v, x + (cw - 12) / 2, y + (ch - 12) / 2);
    }
    ctx.textBaseline = 'alphabetic';
  }
  function gravity() {
    for (var c = 0; c < COLS; c++) {
      var write = ROWS - 1;
      for (var r = ROWS - 1; r >= 0; r--) if (grid[r][c]) grid[write--][c] = grid[r][c];
      for (r = write; r >= 0; r--) grid[r][c] = 0;
    }
  }
  function drop(c) {
    if (over || busy) return;
    var r = -1;
    for (var i = ROWS - 1; i >= 0; i--) if (!grid[i][c]) { r = i; break; }
    if (r < 0) { YG.bad(); return; }
    grid[r][c] = cur; cur = next; next = Math.random() < .7 ? 2 : 4;
    YG.click(); score += 2; resolve(r, c);
  }
  function resolve(r, c) {
    busy = true;
    var merged = false;
    if (r > 0 && grid[r - 1][c] === grid[r][c]) {
      grid[r][c] *= 2; grid[r - 1][c] = 0; score += grid[r][c];
      YG.tone(400 + Math.log2(grid[r][c]) * 45, .14, 'triangle', .07);
      merged = true; gravity(); draw(); hud();
    }
    if (merged) { setTimeout(function () { resolve(Math.min(ROWS - 1, r + 1), c); }, 130); return; }
    busy = false; draw(); hud();
    if (grid[0].some(function (v) { return v > 0; })) gameOver();
  }
  function gameOver() {
    over = true; var isNew = YG.best('mergedrop_best', score);
    $('ovTitle').textContent = '堆到顶了'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    drop(Math.max(0, Math.min(COLS - 1, Math.floor(x / cw))));
  });
  document.addEventListener('keydown', function (e) {
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= COLS) drop(n - 1);
  });
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  reset();
})();
