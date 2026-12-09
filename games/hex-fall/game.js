(function () {
  'use strict';
  var ID = 'hex-fall';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 460, H = 520;
  var score = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var COLORS = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc','#22d3ee'];
  var R = 20, COLS = 10, ROWS = 11, DX = R * 2, DY = R * 1.74, OX = 46, OY = 34;
  var grid, cur, curRow, combo, dropT;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = combo;
  }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '游戏结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function cellPos(col, row) { return { x: OX + col * DX + (row % 2 ? R : 0), y: OY + row * DY }; }
  function reset() {
    grid = [];
    for (var r = 0; r < ROWS; r++) { grid[r] = []; for (var q = 0; q < COLS - (r % 2); q++) grid[r][q] = -1; }
    newPiece(); combo = 0; dropT = 0;
  }
  function newPiece() {
    cur = YG.randInt(COLORS.length); curRow = 0; dropT = 0;
  }
  function place(col) {
    if (!running) return;
    var maxRow = ROWS - 1, target = -1, limit = COLS - (maxRow % 2);
    if (col >= limit) { col = limit - 1; }
    for (var r = 0; r < ROWS; r++) {
      var n = COLS - (r % 2);
      if (col >= n) continue;
      if (grid[r][col] === -1) { target = r; break; }
    }
    if (target === -1) { YG.bad(); finish('棋盘堆满', '没有落脚点了'); return; }
    grid[target][col] = cur;
    var group = flood(target, col);
    if (group.length >= 3) {
      combo += group.length;
      group.forEach(function (p) { grid[p[0]][p[1]] = -1; });
      score += group.length * group.length * 5;
      YG.good();
      settle();
      if (isEmpty()) { score += 200; finish('完美清盘', '棋盘清空额外奖励！'); }
    } else { combo = 0; YG.click(); }
    newPiece(); hud();
  }
  function flood(r0, c0) {
    var color = grid[r0][c0], seen = {}, out = [], stack = [[r0, c0]];
    function neighbors(r, cc) {
      var res = [], odd = r % 2;
      var d = odd ? [[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]] : [[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]];
      d.forEach(function (p) { res.push([r + p[0], cc + p[1]]); });
      return res;
    }
    while (stack.length) {
      var p = stack.pop(), r = p[0], cc = p[1], key = r + ',' + cc;
      if (r < 0 || r >= ROWS || cc < 0 || cc >= COLS - (r % 2) || seen[key]) continue;
      if (grid[r][cc] !== color) continue;
      seen[key] = 1; out.push([r, cc]);
      neighbors(r, cc).forEach(function (n) { stack.push(n); });
    }
    return out;
  }
  function settle() {
    for (var r = ROWS - 1; r >= 0; r--) {
      for (var cc = 0; cc < COLS - (r % 2); cc++) {
        if (grid[r][cc] !== -1) continue;
        var above = r - 1;
        if (above < 0) continue;
        var srcC = cc;
        if (grid[above][srcC] === undefined) srcC = cc - 1;
        if (srcC >= 0 && srcC < COLS - (above % 2) && grid[above][srcC] !== -1) {
          grid[r][cc] = grid[above][srcC]; grid[above][srcC] = -1;
        }
      }
    }
  }
  function isEmpty() {
    for (var r = 0; r < ROWS; r++) for (var cc = 0; cc < COLS - (r % 2); cc++) if (grid[r][cc] !== -1) return false;
    return true;
  }
  function onDown(p) {
    if (!running) return;
    var col = Math.round((p.x - OX - (curRow % 2 ? R : 0)) / DX);
    if (col < 0) col = 0; if (col >= COLS) col = COLS - 1;
    place(col);
  }
  function onKey(e) {
    if (!running) return;
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') { aimCol = Math.max(0, aimCol - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') { aimCol = Math.min(COLS - 1, aimCol + 1); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { place(aimCol); e.preventDefault(); }
  }
  var aimCol = 4;
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(74,222,128,.05)';
    for (var r = 0; r < ROWS; r++) for (var cc = 0; cc < COLS - (r % 2); cc++) {
      var pp = cellPos(cc, r);
      c.beginPath(); c.arc(pp.x, pp.y, R - 2, 0, Math.PI * 2); c.fill();
    }
    for (var r = 0; r < ROWS; r++) for (var cc = 0; cc < COLS - (r % 2); cc++) {
      var v = grid[r][cc]; if (v < 0) continue;
      var pp = cellPos(cc, r);
      c.fillStyle = COLORS[v]; c.beginPath(); c.arc(pp.x, pp.y, R - 2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.stroke();
    }
    var hp = cellPos(aimCol, 0);
    c.fillStyle = COLORS[cur]; c.globalAlpha = .85;
    c.beginPath(); c.arc(hp.x, hp.y, R - 2, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
    c.fillStyle = 'rgba(163,230,53,.85)';
    c.beginPath(); c.moveTo(hp.x, hp.y + R + 4); c.lineTo(hp.x - 6, hp.y + R + 14); c.lineTo(hp.x + 6, hp.y + R + 14); c.fill();
    c.fillStyle = '#86efac'; c.font = '12px sans-serif'; c.textAlign = 'left';
    c.fillText('移动瞄准 · 空格/点击投放 · 三同色消除', 10, H - 10);
  }
  function frame(now) { if (!running) return; last = now; draw(); raf = requestAnimationFrame(frame); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; aimCol = 4;
    reset(); hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', onKey);
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    onDown({ x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height });
    e.preventDefault();
  });
  reset(); hud(); draw();
})();
