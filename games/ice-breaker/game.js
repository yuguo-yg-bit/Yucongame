
(function () {
  'use strict';
  var ID = 'ice-breaker';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var W = 8, H = 8, grid = [], px, py, steps = 0, cur = 0, solved = false;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = steps;
  }
  function finish(win) {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 企鹅得救！' : (isNew ? '🎉 新纪录！' : '挑战结束');
    $('ovText').textContent = '用了 ' + steps + ' 步，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var g = $('ibGrid'); g.innerHTML = '';
    grid.forEach(function (v, i) {
      var d = document.createElement('div');
      d.className = 'ib-cell' + (v === 1 ? ' water' : '') + ((i === py * W + px) ? ' penguin' : '') + (i === cur ? ' cur' : '');
      d.textContent = (i === py * W + px) ? '🐧' : (v === 1 ? '💧' : '🧊');
      d.addEventListener('click', function () { cur = i; tap(i); });
      g.appendChild(d);
    });
    hud();
  }
  function tap(i) {
    if (!running || solved) return;
    var x = i % W, y = Math.floor(i / W);
    if (grid[i] === 1) { $('ibMsg').textContent = '这里已经敲开了'; return; }
    grid[i] = 1; steps++; YG.tone(300 + Math.random() * 200, .08, 'triangle', .05);
    // 企鹅自动向相邻的水格移动一步（优先向下/向边缘）
    var opts = [[1,0],[-1,0],[0,1],[0,-1]].filter(function (d) {
      var nx = px + d[0], ny = py + d[1];
      return nx >= 0 && nx < W && ny >= 0 && ny < H && grid[ny * W + nx] === 1;
    });
    if (opts.length) {
      opts.sort(function (a, b) { return (b[1] - a[1]) || (Math.abs(a[0]) - Math.abs(b[0])); });
      px += opts[0][0]; py += opts[0][1];
      YG.tone(600, .08, 'sine', .04);
    }
    if (px === 0 || px === W - 1 || py === 0 || py === H - 1) {
      solved = true; score += Math.max(30, 260 - steps * 10);
      YG.good(); $('ibMsg').textContent = '企鹅逃生成功！'; paint(); finish(true); return;
    }
    if (steps >= 50) { $('ibMsg').textContent = '步数用尽'; finish(false); return; }
    $('ibMsg').textContent = '敲开冰块，引导企鹅到边缘'; paint();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; solved = false; steps = 0;
    px = 3 + YG.randInt(2); py = 3 + YG.randInt(2); cur = py * W + px;
    grid = []; for (var i = 0; i < W * H; i++) grid.push(0);
    $('ibMsg').textContent = '敲碎冰块，帮企鹅逃生'; paint();
  }
  $('ibNew').addEventListener('click', function () {
    if (!running || solved) return;
    grid = []; for (var i = 0; i < W * H; i++) grid.push(0);
    steps = 0; paint();
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowRight') { cur = Math.min(W * H - 1, cur + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cur = Math.max(0, cur - 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { cur = Math.min(W * H - 1, cur + W); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { cur = Math.max(0, cur - W); paint(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { tap(cur); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  px = 3; py = 3; grid = []; for (var j = 0; j < W * H; j++) grid.push(0); hud(); paint();
})();
