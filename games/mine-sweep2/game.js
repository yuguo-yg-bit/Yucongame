(function () {
  'use strict';
  var ID = 'mine-sweep2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var R = 8, C = 10, CS = 42, OX = 70, OY = 40;
  var grid = [], gems = 0, flagged = 0, revealed = 0, level = 1;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = flagged + '/' + gems;
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() {
    grid = []; gems = 0; flagged = 0; revealed = 0;
    var total = 10 + level * 3;
    for (var i = 0; i < R; i++) { grid[i] = []; for (var j = 0; j < C; j++) grid[i][j] = { gem: false, open: false, flag: false, n: 0 }; }
    var placed = 0;
    while (placed < total) {
      var i = YG.randInt(R), j = YG.randInt(C);
      if (!grid[i][j].gem) { grid[i][j].gem = true; placed++; gems++; }
    }
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      if (grid[i][j].gem) continue;
      var n = 0;
      for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) {
        var ni = i + di, nj = j + dj;
        if (ni >= 0 && ni < R && nj >= 0 && nj < C && grid[ni][nj].gem) n++;
      }
      grid[i][j].n = n;
    }
  }
  function open(i, j) {
    if (!running) return;
    var cell = grid[i][j];
    if (cell.open || cell.flag) return;
    if (cell.gem) { cell.open = true; YG.bad(); finish('挖到空坑', '踩中陷阱，本局结束'); draw(); return; }
    floodOpen(i, j); YG.click();
    if (revealed === R * C - gems) {
      addScore(120 + level * 60); YG.good();
      if (level >= 3) finish('全部通关', '三关宝石矿洞全清！');
      else { level++; reset(); hud(); }
    }
  }
  function floodOpen(i, j) {
    if (i < 0 || i >= R || j < 0 || j >= C) return;
    var cell = grid[i][j];
    if (cell.open || cell.flag || cell.gem) return;
    cell.open = true; revealed++;
    if (cell.n === 0) {
      for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) floodOpen(i + di, j + dj);
    }
  }
  function toggleFlag(i, j) {
    if (!running) return;
    var cell = grid[i][j];
    if (cell.open) return;
    cell.flag = !cell.flag;
    flagged += cell.flag ? 1 : -1;
    YG.click(); hud();
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    var nc = { 1:'#7dd3fc',2:'#86efac',3:'#fca5a5',4:'#c4b5fd',5:'#fcd34d',6:'#67e8f9',7:'#f9a8d4',8:'#d1d5db' };
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var cell = grid[i][j], x = OX + j * CS, y = OY + i * CS;
      if (cell.open) {
        c.fillStyle = cell.gem ? '#5b1d1d' : '#0a1c13'; c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
        if (cell.gem) { c.font = '18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('💥', x + CS / 2, y + CS / 2); }
        else if (cell.n) { c.fillStyle = nc[cell.n]; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(cell.n), x + CS / 2, y + CS / 2); }
      } else {
        c.fillStyle = '#16482f'; c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
        c.strokeStyle = 'rgba(74,222,128,.2)'; c.strokeRect(x + 1, y + 1, CS - 2, CS - 2);
        if (cell.flag) { c.font = '16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🚩', x + CS / 2, y + CS / 2); }
      }
    }
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('点击挖开 · 右键/长按插旗 · 数字=周围宝石数', OX, 22);
  }
  function frame(now) { if (!running) return; last = now; draw(); raf = requestAnimationFrame(frame); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; level = 1; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  function cellAt(e) { var r = cv.getBoundingClientRect(); var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; return { i: Math.floor((y - OY) / CS), j: Math.floor((x - OX) / CS) }; }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var p = cellAt(e);
    if (p.i >= 0 && p.i < R && p.j >= 0 && p.j < C) {
      if (e.button === 2 || e.pointerType === 'touch' && e.ctrlKey) toggleFlag(p.i, p.j);
      else { open(p.i, p.j); draw(); }
    }
  });
  cv.addEventListener('contextmenu', function (e) { e.preventDefault(); if (!running) return; var p = cellAt(e); if (p.i >= 0 && p.i < R && p.j >= 0 && p.j < C) toggleFlag(p.i, p.j); });
  // 长按插旗
  var pressTimer = null;
  cv.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch') return;
    var p = cellAt(e);
    pressTimer = setTimeout(function () { if (running && p.i >= 0 && p.i < R && p.j >= 0 && p.j < C) toggleFlag(p.i, p.j); }, 550);
  });
  ['pointerup','pointercancel','pointerleave'].forEach(function (ev) { cv.addEventListener(ev, function () { clearTimeout(pressTimer); }); });
  reset(); hud(); draw();
})();
