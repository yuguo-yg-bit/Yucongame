
(function () {
  'use strict';
  var ID = 'chain-react';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var W = 7, H = 7, grid = [], cur = 0, chainBest = 0, moves = 0;
  var COLORS = ['#ef4444', '#3b82f6', '#eab308', '#a855f7', '#22c55e'];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = chainBest;
  }
  function finish() {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = '20 步用完，最高连锁 ' + chainBest + '，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var g = $('crGrid'); g.innerHTML = '';
    grid.forEach(function (v, i) {
      var d = document.createElement('div');
      d.className = 'cr-cell' + (v < 0 ? ' empty' : '') + (i === cur ? ' cur' : '');
      if (v >= 0) d.style.background = COLORS[v];
      d.textContent = v >= 0 && Math.random() < .18 ? '✦' : '';
      d.addEventListener('click', function () { cur = i; boom(i); });
      g.appendChild(d);
    });
    hud();
  }
  function boom(i) {
    if (!running || grid[i] < 0) return;
    var color = grid[i], count = 0, stack = [i], visited = {};
    while (stack.length) {
      var p = stack.pop();
      if (visited[p] || grid[p] !== color) continue;
      visited[p] = true; grid[p] = -1; count++;
      var x = p % W, y = Math.floor(p / W);
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (dd) {
        var nx = x + dd[0], ny = y + dd[1];
        if (nx >= 0 && nx < W && ny >= 0 && ny < H) stack.push(ny * W + nx);
      });
    }
    chainBest = Math.max(chainBest, count);
    score += count * count * 3;
    YG.good(); $('crMsg').textContent = '连锁 ' + count + ' 个！+' + (count * count * 3);
    moves++;
    // 重力下落 + 补新
    for (var x2 = 0; x2 < W; x2++) {
      var write = H - 1;
      for (var y2 = H - 1; y2 >= 0; y2--) {
        var v = grid[y2 * W + x2];
        if (v >= 0) grid[write * W + x2] = v, write--;
      }
      for (; write >= 0; write--) grid[write * W + x2] = YG.randInt(COLORS.length);
    }
    paint();
    if (moves >= 20) setTimeout(finish, 400);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    chainBest = 0; moves = 0; cur = 0;
    grid = []; for (var i = 0; i < W * H; i++) grid.push(YG.randInt(COLORS.length));
    $('crMsg').textContent = '点方块引发连锁爆炸，20 步冲高分'; paint();
  }
  $('crNew').addEventListener('click', function () {
    if (!running) return;
    grid = []; for (var i = 0; i < W * H; i++) grid.push(YG.randInt(COLORS.length));
    paint();
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowRight') { cur = Math.min(W * H - 1, cur + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cur = Math.max(0, cur - 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { cur = Math.min(W * H - 1, cur + W); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { cur = Math.max(0, cur - W); paint(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { boom(cur); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  grid = []; for (var j = 0; j < W * H; j++) grid.push(YG.randInt(COLORS.length)); hud(); paint();
})();
