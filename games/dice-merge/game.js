
(function () {
  'use strict';
  var ID = 'dice-merge';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, timer = 0;
  var grid = [], sel = -1, highest = 1, nextV = 1;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = highest;
  }
  function finish(msg) {
    running = false; clearInterval(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '棋盘满了';
    $('ovText').textContent = msg + '　最高骰子 ' + highest + ' 点，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var g = $('dmGrid'); g.innerHTML = '';
    grid.forEach(function (v, i) {
      var d = document.createElement('div');
      d.className = 'dm-cell' + (i === sel ? ' sel' : '');
      d.innerHTML = v ? ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][v] : '';
      d.addEventListener('click', function () { sel = i; YG.click(); paint(); });
      g.appendChild(d);
    });
    hud();
  }
  function drop() {
    if (!running) return;
    var empty = [];
    grid.forEach(function (v, i) { if (!v) empty.push(i); });
    if (!empty.length) { finish('棋盘满了，没有空位'); return; }
    var idx = empty[YG.randInt(empty.length)];
    grid[idx] = nextV;
    nextV = 1 + YG.randInt(Math.min(3, highest));
    YG.click(); sel = idx; paint();
  }
  function merge() {
    if (!running || sel < 0 || !grid[sel]) { $('dmMsg').textContent = '先选中一个骰子'; YG.bad(); return; }
    var v = grid[sel], other = -1;
    grid.forEach(function (x, i) { if (i !== sel && x === v) other = i; });
    if (other < 0) { $('dmMsg').textContent = '没有相同点数可以合并'; YG.bad(); return; }
    grid[sel] = v + 1; grid[other] = 0; sel = -1;
    score += v * 10;
    if (grid[sel + 1] === undefined) {}
    highest = Math.max(highest, v + 1);
    YG.good(); $('dmMsg').textContent = '合成 ' + (v + 1) + ' 点！+' + (v * 10); paint();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    grid = []; for (var i = 0; i < 16; i++) grid.push(0);
    sel = -1; highest = 1; nextV = 1;
    $('dmMsg').textContent = '合并相同点数的骰子'; paint();
    for (var k = 0; k < 4; k++) drop();
    clearInterval(timer);
    timer = setInterval(function () { if (running) { drop(); if (grid.every(function (x) { return x; })) finish('棋盘满了'); } }, 5000);
  }
  $('dmDrop').addEventListener('click', drop);
  $('dmMerge').addEventListener('click', merge);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowRight') { sel = Math.min(15, sel + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { sel = Math.min(15, sel + 4); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 4); paint(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { merge(); e.preventDefault(); }
    else if (e.key === '1') { drop(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  grid = []; for (var j = 0; j < 16; j++) grid.push(0); hud(); paint();
})();
