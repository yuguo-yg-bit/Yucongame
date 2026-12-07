
(function () {
  'use strict';
  var ID = 'laser-reflect';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var W = 10, H = 8, level = 1, mirrors = [], grid = [], src = {}, goal = {}, cur = 0, firing = false;
  var LEVELS = [
    { s: [0, 3], g: [9, 4], walls: [], buds: 1 },
    { s: [0, 1], g: [9, 6], walls: [[5, 1], [5, 2], [5, 3], [5, 5], [5, 6]], buds: 2 },
    { s: [1, 6], g: [8, 1], walls: [[4, 0], [4, 1], [4, 2], [4, 3], [4, 5], [4, 6]], buds: 2 },
    { s: [0, 4], g: [9, 2], walls: [[3, 3], [3, 4], [6, 5], [6, 6]], buds: 3 },
    { s: [1, 1], g: [8, 6], walls: [[4, 2], [4, 3], [4, 4], [7, 1], [7, 2]], buds: 3 },
    { s: [0, 6], g: [9, 1], walls: [[3, 2], [3, 3], [3, 4], [6, 4], [6, 5], [6, 6]], buds: 4 }
  ];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = level + '/6';
  }
  function finish(win) {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 全部通关！' : (isNew ? '🎉 新纪录！' : '挑战结束');
    $('ovText').textContent = '通过 ' + (level - (win ? 0 : 1)) + ' 关，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function loadLevel() {
    var L = LEVELS[level - 1];
    src = { x: L.s[0], y: L.s[1] }; goal = { x: L.g[0], y: L.g[1] };
    grid = [];
    for (var y = 0; y < H; y++) { var row = []; for (var x = 0; x < W; x++) row.push(0); grid.push(row); }
    L.walls.forEach(function (w) { grid[w[1]][w[0]] = 1; });
    mirrors = []; cur = 0; firing = false;
    $('lrMsg').textContent = '第 ' + level + ' 关 · 可用镜面 ' + L.buds + ' 面 · 点空格放镜，Q/E 旋转';
    paint();
  }
  function paint(beamCells) {
    beamCells = beamCells || {};
    var g = $('lrGrid'); g.innerHTML = '';
    g.style.gridTemplateColumns = 'repeat(' + W + ',1fr)';
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var d = document.createElement('div');
      d.className = 'lr-cell' + (grid[y][x] === 1 ? ' wall' : '') + ((y * W + x) === cur ? ' cur' : '') + (beamCells[x + ',' + y] ? ' beam' : '');
      var m = mirrors.find(function (mm) { return mm.x === x && mm.y === y; });
      if (x === src.x && y === src.y) d.textContent = '🔦';
      else if (x === goal.x && y === goal.y) d.textContent = '🎯';
      else if (m) d.textContent = m.o % 2 === 0 ? '╱' : '╲';
      else if (grid[y][x] === 0) d.textContent = (beamCells[x + ',' + y] ? '·' : '');
      (function (xx, yy) { d.addEventListener('click', function () { cur = yy * W + xx; paint(); }); })(x, y);
      g.appendChild(d);
    }
    hud();
  }
  function rotate() {
    var m = mirrors.find(function (mm) { return mm.x === cur % W && mm.y === Math.floor(cur / W); });
    if (m) { m.o = (m.o + 1) % 2; YG.click(); paint(); }
  }
  function place() {
    if (!running) return;
    var x = cur % W, y = Math.floor(cur / W);
    var idx = mirrors.findIndex(function (mm) { return mm.x === x && mm.y === y; });
    if (idx >= 0) { mirrors.splice(idx, 1); YG.click(); paint(); return; }
    if (mirrors.length >= LEVELS[level - 1].buds) { $('lrMsg').textContent = '镜面用完了，点已有镜面可回收'; YG.bad(); return; }
    if (grid[y][x] === 1 || (x === src.x && y === src.y) || (x === goal.x && y === goal.y)) { YG.bad(); return; }
    mirrors.push({ x: x, y: y, o: 0 }); YG.click(); paint();
  }
  function fire() {
    if (!running || firing) return;
    firing = true;
    var dx = 1, dy = 0, x = src.x, y = src.y, seen = {}, beam = {}, steps = 0;
    while (steps++ < 120) {
      x += dx; y += dy;
      if (x < 0 || y < 0 || x >= W || y >= H) break;
      beam[x + ',' + y] = true;
      if (x === goal.x && y === goal.y) {
        score += 100 + (LEVELS[level - 1].buds - mirrors.length) * 20;
        YG.good(); paint(beam);
        $('lrMsg').textContent = '命中目标！+' + (100 + (LEVELS[level - 1].buds - mirrors.length) * 20);
        hud();
        setTimeout(function () {
          firing = false;
          if (level >= 6) finish(true); else { level++; loadLevel(); }
        }, 900);
        return;
      }
      if (grid[y][x] === 1) break;
      var m = mirrors.find(function (mm) { return mm.x === x && mm.y === y; });
      if (m) {
        var key = x + ',' + y + ',' + dx + ',' + dy;
        if (seen[key]) break; seen[key] = true;
        if (m.o === 0) { var t = dx; dx = -dy; dy = -t; }
        else { var t2 = dx; dx = dy; dy = t2; }
      }
    }
    YG.bad(); paint(beam);
    $('lrMsg').textContent = '没打中，调整镜面再试';
    firing = false;
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; level = 1; running = true;
    loadLevel();
  }
  $('lrGrid').addEventListener('keydown', function () {});
  $('lrRot').addEventListener('click', rotate);
  $('lrFire').addEventListener('click', fire);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowRight') { cur = Math.min(W * H - 1, cur + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cur = Math.max(0, cur - 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { cur = Math.min(W * H - 1, cur + W); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { cur = Math.max(0, cur - W); paint(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter' || e.key.toLowerCase() === 'e') { place(); e.preventDefault(); }
    else if (e.key.toLowerCase() === 'q') { rotate(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  level = 1; running = false; loadLevel();
})();
