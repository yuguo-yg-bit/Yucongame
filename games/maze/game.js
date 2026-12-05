(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('mazeCanvas'), ctx = cv.getContext('2d');
  var N = 21, cell = 400 / N, grid = [], px = 1, py = 1, startAt = 0, running = false, tick = 0;

  function gen() {
    grid = Array.from({ length: N }, function () { return Array(N).fill(1); });
    var stack = [[1, 1]]; grid[1][1] = 0;
    while (stack.length) {
      var cur = stack[stack.length - 1], x = cur[0], y = cur[1];
      var dirs = [[2,0],[-2,0],[0,2],[0,-2]].filter(function (d) {
        var nx = x + d[0], ny = y + d[1];
        return nx > 0 && ny > 0 && nx < N - 1 && ny < N - 1 && grid[ny][nx] === 1;
      });
      if (!dirs.length) { stack.pop(); continue; }
      var d = dirs[YG.randInt(dirs.length)];
      grid[y + d[1]/2][x + d[0]/2] = 0; grid[y + d[1]][x + d[0]] = 0;
      stack.push([x + d[0], y + d[1]]);
    }
    // 额外开几条环路，降低死胡同挫败感
    for (var k = 0; k < 14; k++) {
      var rx = 1 + 2 * YG.randInt((N - 2) / 2), ry = 1 + 2 * YG.randInt((N - 2) / 2);
      var dr = Math.random() < .5 ? [2, 0] : [0, 2];
      var mx = rx + dr[0] / 2, my = ry + dr[1] / 2;
      if (rx + dr[0] < N - 1 && ry + dr[1] < N - 1) grid[my][mx] = 0;
    }
    px = 1; py = 1;
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, 400, 400);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (grid[y][x] === 1) {
        ctx.fillStyle = '#1c5c39';
        ctx.fillRect(x * cell, y * cell, cell + .5, cell + .5);
      }
    }
    ctx.fillStyle = '#a3e635'; ctx.fillRect((N - 2) * cell + 2, (N - 2) * cell + 2, cell - 4, cell - 4);
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath(); ctx.arc(px * cell + cell / 2, py * cell + cell / 2, cell * .34, 0, 7); ctx.fill();
  }
  function move(dx, dy) {
    if (!running) return;
    var nx = px + dx, ny = py + dy;
    if (nx < 0 || ny < 0 || nx >= N || ny >= N || grid[ny][nx] === 1) { YG.tone(150, .05, 'square', .03); return; }
    px = nx; py = ny; YG.click(); draw();
    if (px === N - 2 && py === N - 2) win();
  }
  function win() {
    running = false; clearInterval(tick);
    var sec = Math.round((Date.now() - startAt) / 1000);
    var isNew = YG.best('maze_best', 10000 - sec);
    $('ovIcon').textContent = '🎉'; $('ovTitle').textContent = '逃出迷宫！';
    $('ovText').textContent = '用时 ' + sec + ' 秒' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '新迷宫';
    $('overlay').classList.remove('hidden');
    $('best').textContent = YG.best('maze_best') ? YG.fmtTime(10000 - YG.best('maze_best')) : '--';
    YG.good();
  }
  function start() {
    gen(); draw(); running = true; startAt = Date.now();
    $('overlay').classList.add('hidden');
    $('best').textContent = YG.best('maze_best') ? YG.fmtTime(10000 - YG.best('maze_best')) : '--';
    clearInterval(tick);
    tick = setInterval(function () {
      var sec = Math.floor((Date.now() - startAt) / 1000);
      $('time').textContent = YG.fmtTime(sec);
      if (sec >= 90) { running = false; clearInterval(tick); $('ovTitle').textContent = '时间到'; $('ovText').textContent = '再试一次，路线已经记住了吧？'; $('ovAgain').textContent = '新迷宫'; $('overlay').classList.remove('hidden'); YG.bad(); }
    }, 500);
  }
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    var d = { arrowup: [0,-1], w: [0,-1], arrowdown: [0,1], s: [0,1], arrowleft: [-1,0], a: [-1,0], arrowright: [1,0], d: [1,0] }[k];
    if (d) { e.preventDefault(); move(d[0], d[1]); }
  });
  document.querySelectorAll('.dpad').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] }[b.dataset.dir];
      move(d[0], d[1]);
    });
  });
  var sx = 0, sy = 0;
  cv.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
  cv.addEventListener('pointerup', function (e) {
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0); else move(0, dy > 0 ? 1 : -1);
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  start();
})();
