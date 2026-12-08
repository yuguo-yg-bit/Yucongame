(function () {
  'use strict';
  var ID = 'pipe-flow';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  // 位: 上1 右2 下4 左8
  var score, running, bestAtStart, level, cols, rows, cells, steps, cursor, solved;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = steps;
  }
  function rot(mask, r) { for (var i = 0; i < r; i++) mask = ((mask << 1) & 15) | ((mask >> 3) & 1); return mask; }
  function opposite(d) { return ({ 1: 4, 2: 8, 4: 1, 8: 2 })[d]; }
  function setup() {
    cols = [5, 6, 6][level]; rows = [4, 5, 6][level];
    var tpl = [];
    for (var y = 0; y < rows; y++) { tpl[y] = []; for (var x = 0; x < cols; x++) tpl[y][x] = { m: 0, fixed: false }; }
    // 铺一条从 (0,0) 到 (cols-1,rows-1) 的随机路径
    var path = [[0, 0]], x = 0, y = 0;
    while (x < cols - 1 || y < rows - 1) {
      if (x < cols - 1 && (y >= rows - 1 || Math.random() < .5)) x++;
      else y++;
      path.push([x, y]);
    }
    var key = {};
    path.forEach(function (p) { key[p[0] + ',' + p[1]] = true; });
    for (var yy = 0; yy < rows; yy++) for (var xx = 0; xx < cols; xx++) {
      if (!key[xx + ',' + yy]) continue;
      var m = 0;
      if (key[xx + ',' + (yy - 1)]) m |= 1;
      if (key[(xx + 1) + ',' + yy]) m |= 2;
      if (key[xx + ',' + (yy + 1)]) m |= 4;
      if (key[(xx - 1) + ',' + yy]) m |= 8;
      tpl[yy][xx] = { m: m, fixed: true };
    }
    cells = tpl;
    // 随机打乱非起点终点管道的朝向
    for (var ky = 0; ky < rows; ky++) for (var kx = 0; kx < cols; kx++) {
      var cell = cells[ky][kx];
      if (cell.fixed && !(kx === 0 && ky === 0) && !(kx === cols - 1 && ky === rows - 1)) {
        cell.m = rot(cell.m, YG.randInt(4));
      }
    }
    steps = 0; solved = false; cursor = [0, 0];
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 0; setup(); hud(); draw();
  }
  function finish(msg) {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '挑战结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再来一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function connected() {
    var seen = {}, stack = [[0, 0]];
    seen['0,0'] = true;
    var dirs = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]];
    while (stack.length) {
      var p = stack.pop(), x = p[0], y = p[1], m = cells[y][x].m;
      if (x === cols - 1 && y === rows - 1) return true;
      for (var i = 0; i < 4; i++) {
        var d = dirs[i], nx = x + d[0], ny = y + d[1], k = nx + ',' + ny;
        if (!(m & d[2]) || nx < 0 || nx >= cols || ny < 0 || ny >= rows || seen[k]) continue;
        if (!(cells[ny][nx].m & opposite(d[2]))) continue;
        seen[k] = true; stack.push([nx, ny]);
      }
    }
    return false;
  }
  function rotateAt(x, y) {
    if (!running || solved) return;
    cells[y][x].m = rot(cells[y][x].m, 1); steps++; YG.click(); hud();
    if (connected()) {
      solved = true; score += 60 + Math.max(0, 40 - steps * 2) + level * 30; YG.good(); hud();
      if (level >= 2) { setTimeout(function () { finish('三关水路全部接通！'); }, 500); }
      else { setTimeout(function () { if (running) { level++; setup(); hud(); draw(); } }, 700); }
    }
    draw();
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    var cs = Math.min(80, Math.floor((W - 60) / cols), Math.floor((H - 90) / rows));
    var x0 = (W - cols * cs) / 2, y0 = (H - rows * cs) / 2 + 10;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var px = x0 + x * cs, py = y0 + y * cs, m = cells[y][x].m;
      c.fillStyle = 'rgba(255,255,255,.03)'; c.fillRect(px + 2, py + 2, cs - 4, cs - 4);
      c.strokeStyle = 'rgba(74,222,128,.15)'; c.lineWidth = 1; c.strokeRect(px + 2, py + 2, cs - 4, cs - 4);
      if (!m) continue;
      var cx = px + cs / 2, cy = py + cs / 2;
      c.strokeStyle = 'rgba(163,230,53,.75)'; c.lineWidth = 9; c.lineCap = 'round';
      if (m & 1) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, py); c.stroke(); }
      if (m & 2) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(px + cs, cy); c.stroke(); }
      if (m & 4) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, py + cs); c.stroke(); }
      if (m & 8) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, cy); c.stroke(); }
      c.fillStyle = '#a3e635'; c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#38bdf8'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center';
    c.fillText('💧', x0 + cs / 2, y0 + cs / 2 + 6);
    c.fillStyle = '#facc15'; c.fillText('🎯', x0 + (cols - .5) * cs, y0 + (rows - .5) * cs + 6);
    c.strokeStyle = '#f4c95d'; c.lineWidth = 2; c.strokeRect(x0 + cursor[0] * cs, y0 + cursor[1] * cs, cs, cs);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('第 ' + (level + 1) + '/3 关 · 点击管道旋转接通水路', W / 2, H - 12);
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    var cs = Math.min(80, Math.floor((W - 60) / cols), Math.floor((H - 90) / rows));
    var x0 = (W - cols * cs) / 2, y0 = (H - rows * cs) / 2 + 10;
    var x = Math.floor((mx - x0) / cs), y = Math.floor((my - y0) / cs);
    if (x >= 0 && x < cols && y >= 0 && y < rows) { cursor = [x, y]; rotateAt(x, y); }
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft') { cursor[0] = Math.max(0, cursor[0] - 1); e.preventDefault(); }
    else if (k === 'arrowright') { cursor[0] = Math.min(cols - 1, cursor[0] + 1); e.preventDefault(); }
    else if (k === 'arrowup') { cursor[1] = Math.max(0, cursor[1] - 1); e.preventDefault(); }
    else if (k === 'arrowdown') { cursor[1] = Math.min(rows - 1, cursor[1] + 1); e.preventDefault(); }
    else if (k === ' ') { rotateAt(cursor[0], cursor[1]); e.preventDefault(); }
    draw();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 0; setup(); hud(); draw();
})();