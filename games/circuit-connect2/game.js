(function () {
  'use strict';
  var ID = 'circuit-connect2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var R = 6, C = 7, CS = 56, OX = 84, OY = 30;
  var cells = [], level = 1, moves = 0, solution = [];

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '第' + level + '关';
  }
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '完成');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  // 每格是连线片段：位掩码 上1右2下4左8
  function makeLevel(lv) {
    cells = [];
    for (var ci = 0; ci < R; ci++) { cells[ci] = []; for (var cj = 0; cj < C; cj++) cells[ci][cj] = null; }
    moves = 0;
    // 用随机生成树/path 构造解：从(0,0)开始随机DFS铺满可达格
    var mask = [];
    for (var i = 0; i < R; i++) { mask[i] = []; for (var j = 0; j < C; j++) mask[i][j] = 0; }
    var visited = {};
    var stack = [[0, 0]]; visited['0,0'] = 1;
    var dirs = [[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]];
    while (stack.length) {
      var cur = stack[stack.length - 1], opts = [];
      for (var d = 0; d < 4; d++) {
        var ni = cur[0] + dirs[d][0], nj = cur[1] + dirs[d][1];
        if (ni >= 0 && ni < R && nj >= 0 && nj < C && !visited[ni + ',' + nj]) opts.push([ni, nj, d]);
      }
      if (!opts.length) { stack.pop(); continue; }
      var pick = opts[YG.randInt(opts.length)];
      mask[cur[0]][cur[1]] |= dirs[pick[2]][2];
      mask[pick[0]][pick[1]] |= dirs[pick[2]][3];
      visited[pick[0] + ',' + pick[1]] = 1; stack.push([pick[0], pick[1]]);
    }
    solution = mask;
    // 打乱：每格随机旋转
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var rot = YG.randInt(4), m = mask[i][j];
      for (var k = 0; k < rot; k++) m = ((m << 1) | (m >> 3)) & 15;
      cells[i][j] = { mask: m, fixed: false, rot: 0 };
    }
    // 电源与终点固定
    cells[0][0].fixed = true; cells[0][0].mask = mask[0][0];
  }
  function rotate(i, j) {
    if (!running || cells[i][j].fixed) return;
    var m = cells[i][j].mask;
    cells[i][j].mask = ((m << 1) | (m >> 3)) & 15;
    moves++; YG.click();
    if (checkWin()) {
      addScore(100 + level * 50 + Math.max(0, 100 - moves * 4)); YG.good();
      if (level >= 3) finish('全部通关', '三关电路全接通！');
      else { level++; makeLevel(level); hud(); }
    }
  }
  function checkWin() {
    // 从电源(0,0)出发，沿所有连接做BFS，必须覆盖所有格子
    var seen = {}, q = [[0, 0]]; seen['0,0'] = 1;
    var dirs = [[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]];
    while (q.length) {
      var cur = q.shift(), m = cells[cur[0]][cur[1]].mask;
      for (var d = 0; d < 4; d++) {
        if (!(m & dirs[d][2])) continue;
        var ni = cur[0] + dirs[d][0], nj = cur[1] + dirs[d][1];
        if (ni < 0 || ni >= R || nj < 0 || nj >= C) continue;
        if (!(cells[ni][nj].mask & dirs[d][3])) continue;
        if (!seen[ni + ',' + nj]) { seen[ni + ',' + nj] = 1; q.push([ni, nj]); }
      }
    }
    return Object.keys(seen).length === R * C;
  }
  function drawWire(x, y, m) {
    c.strokeStyle = '#a3e635'; c.lineWidth = 4; c.lineCap = 'round';
    var cx = x + CS / 2, cy = y + CS / 2;
    if (m & 1) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, y); c.stroke(); }
    if (m & 2) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(x + CS, cy); c.stroke(); }
    if (m & 4) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, y + CS); c.stroke(); }
    if (m & 8) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, cy); c.stroke(); }
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(cx, cy, 4, 0, Math.PI * 2); c.fill();
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var x = OX + j * CS, y = OY + i * CS;
      c.fillStyle = cells[i][j].fixed ? 'rgba(163,230,53,.1)' : 'rgba(255,255,255,.03)';
      c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
      c.strokeStyle = 'rgba(74,222,128,.12)'; c.strokeRect(x + 1, y + 1, CS - 2, CS - 2);
      drawWire(x, y, cells[i][j].mask);
    }
    // 电源标记
    c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('⚡', OX + CS / 2, OY + CS / 2);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'left';
    c.fillText('点击方块旋转线路，让电源 ⚡ 连通所有格子 · 步数越少分越高', OX, 20);
  }
  function frame(now) { if (!running) return; last = now; draw(); raf = requestAnimationFrame(frame); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; level = 1; running = true;
    cells = []; for (var i = 0; i < R; i++) { cells[i] = []; }
    makeLevel(level); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C) rotate(i, j);
  });
  // 初始静态预览
  cells = []; for (var i = 0; i < R; i++) { cells[i] = []; }
  makeLevel(1); hud(); draw();
})();
