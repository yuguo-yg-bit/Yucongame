(function () {
  'use strict';
  var ID = 'color-graph';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var COLORS = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc','#22d3ee'];
  var R = 8, C = 8, PADX = 46, PADY = 20, CS = 46;
  var grid = [], region = [], inReg = {}, steps = 24, cur = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = steps + '步';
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
    for (var i = 0; i < R; i++) { grid[i] = []; for (var j = 0; j < C; j++) grid[i][j] = YG.randInt(6); }
    cur = grid[0][0]; region = [[0, 0]]; inReg = { '0,0': 1 }; steps = 24;
    var uniform = true;
    for (var a = 0; a < R; a++) for (var b = 0; b < C; b++) if (grid[a][b] !== grid[0][0]) uniform = false;
    if (uniform) grid[1][1] = (grid[0][0] + 1) % 6;
  }
  function pick(col) {
    if (!running || col === cur || steps <= 0) return;
    steps--; cur = col;
    region.forEach(function (p) { grid[p[0]][p[1]] = col; });
    var changed = true;
    while (changed) {
      changed = false;
      for (var k = 0; k < region.length; k++) {
        var x = region[k][0], y = region[k][1], dirs = [[1,0],[-1,0],[0,1],[0,-1]];
        for (var d = 0; d < 4; d++) {
          var nx = x + dirs[d][0], ny = y + dirs[d][1];
          if (nx >= 0 && ny >= 0 && nx < R && ny < C && !inReg[nx + ',' + ny] && grid[nx][ny] === col) {
            inReg[nx + ',' + ny] = 1; region.push([nx, ny]); changed = true;
          }
        }
      }
    }
    addScore(region.length * 2);
    if (region.length === R * C) { YG.good(); finish('完美统一', '整盘一色！剩余 ' + steps + ' 步'); }
    else if (steps <= 0) { YG.bad(); finish('步数用尽', '领地 ' + region.length + '/' + R * C + ' 格'); }
    else YG.tone(480 + col * 60, .07, 'sine', .05);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var x = PADX + j * CS, y = PADY + i * CS;
      c.fillStyle = COLORS[grid[i][j]]; c.fillRect(x + 1, y + 1, CS - 3, CS - 3);
      if (inReg[i + ',' + j]) { c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 2.5; c.strokeRect(x + 3, y + 3, CS - 7, CS - 7); }
    }
    var py = PADY + R * CS + 8;
    c.fillStyle = '#8fae9e'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('选颜色:', PADX, py + 14);
    COLORS.forEach(function (col, idx) {
      var bx = PADX + 62 + idx * 34;
      c.fillStyle = col; c.fillRect(bx, py, 28, 28);
      if (idx === cur) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(bx - 1, py - 1, 30, 30); }
      c.fillStyle = '#8fae9e'; c.font = '10px sans-serif'; c.textAlign = 'center'; c.fillText(String(idx + 1), bx + 14, py + 38);
    });
  }
  function frame(now) {
    if (!running) return;
    last = now; draw(); raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 6) { pick(n - 1); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var py = PADY + R * CS + 8;
    if (y >= py - 4 && y <= py + 32) {
      var idx = Math.floor((x - PADX - 62) / 34);
      if (idx >= 0 && idx < 6) pick(idx);
      return;
    }
    var j = Math.floor((x - PADX) / CS), i = Math.floor((y - PADY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C) pick(grid[i][j]);
  });
  reset(); hud(); draw();
})();
