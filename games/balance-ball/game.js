/* 平衡迷宫 · 倾斜迷宫引导小球避开陷阱 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'balance-ball';
  var COLS = 9, ROWS = 9, CELL = 48, OX = (W - COLS * CELL) / 2, OY = (H - ROWS * CELL) / 2;
  var grid = [], ball = { x: 1.5, y: 1.5 }, goal = { x: 7, y: 7 };
  var score = 0, level = 1, startTime = 0, running = false, raf = 0, last = 0, vx = 0, vy = 0, keys = {}, elapsed = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function build() {
    grid = [];
    for (var y = 0; y < ROWS; y++) {
      var row = [];
      for (var x = 0; x < COLS; x++) row.push(1);
      grid.push(row);
    }
    // 生成迷宫（奇数格通道）
    var sx = 1, sy = 1; grid[sy][sx] = 0;
    var stack = [[sx, sy]], dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
    while (stack.length) {
      var cur = stack[stack.length - 1], opts = [];
      for (var i = 0; i < 4; i++) {
        var nx = cur[0] + dirs[i][0], ny = cur[1] + dirs[i][1];
        if (nx > 0 && ny > 0 && nx < COLS - 1 && ny < ROWS - 1 && grid[ny][nx] === 1) opts.push([nx, ny, dirs[i]]);
      }
      if (!opts.length) { stack.pop(); continue; }
      var o = opts[YG.randInt(opts.length)];
      grid[cur[1] + o[2][1] / 2][cur[0] + o[2][0] / 2] = 0;
      grid[o[1]][o[0]] = 0; stack.push([o[0], o[1]]);
    }
    for (var y2 = 1; y2 < ROWS - 1; y2++) for (var x2 = 1; x2 < COLS - 1; x2++) {
      if (grid[y2][x2] === 1 && Math.random() < .2) {
        if ((grid[y2][x2 - 1] === 0 && grid[y2][x2 + 1] === 0) || (grid[y2 - 1][x2] === 0 && grid[y2 + 1][x2] === 0)) grid[y2][x2] = 0;
      }
    }
    ball = { x: 1.5, y: 1.5 }; goal = { x: COLS - 2, y: ROWS - 2 };
    grid[goal.y][goal.x] = 0;
    vx = vy = 0;
  }
  function start() {
    score = 0; level = 1; build(); running = true; elapsed = 0; startTime = performance.now();
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '方向键倾斜迷宫 · 让小球滚到绿色终点'; hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    if (win) score += Math.max(50, 300 - Math.floor(elapsed / 1000) * 8);
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '抵达终点！' : '时间到';
    $('ovText').textContent = '得分 ' + score + ' · 用时 ' + (elapsed / 1000).toFixed(1) + 's' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function wall(cx, cy) {
    var x = Math.floor(cx), y = Math.floor(cy);
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return true;
    return grid[y][x] === 1;
  }
  function update(dt) {
    elapsed = performance.now() - startTime;
    if (elapsed > 90000) { end(false); return; }
    var ax = 0, ay = 0;
    if (keys.ArrowLeft) ax -= 1; if (keys.ArrowRight) ax += 1;
    if (keys.ArrowUp) ay -= 1; if (keys.ArrowDown) ay += 1;
    vx = (vx + ax * 900 * dt) * .93; vy = (vy + ay * 900 * dt) * .93;
    vx = Math.max(-190, Math.min(190, vx)); vy = Math.max(-190, Math.min(190, vy));
    var nx = ball.x + vx * dt;
    if (!wall(nx, ball.y)) ball.x = nx; else vx = -vx * .3;
    var ny = ball.y + vy * dt;
    if (!wall(ball.x, ny)) ball.y = ny; else vy = -vy * .3;
    if (Math.hypot(ball.x - (goal.x + .5), ball.y - (goal.y + .5)) < .55) {
      score += 100; level++; YG.good(); hud(); build(); startTime = performance.now();
    }
  }
  function draw() {
    ctx.fillStyle = '#050d09'; ctx.fillRect(0, 0, W, H);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var px = OX + x * CELL, py = OY + y * CELL;
      if (grid[y][x] === 1) { ctx.fillStyle = '#123a26'; ctx.fillRect(px, py, CELL, CELL); ctx.strokeStyle = 'rgba(74,222,128,.3)'; ctx.strokeRect(px + .5, py + .5, CELL - 1, CELL - 1); }
      else { ctx.fillStyle = '#0a1c13'; ctx.fillRect(px, py, CELL, CELL); }
    }
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(OX + goal.x * CELL + 6, OY + goal.y * CELL + 6, CELL - 12, CELL - 12);
    ctx.fillStyle = '#eafff2'; ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('★', OX + goal.x * CELL + CELL / 2, OY + goal.y * CELL + CELL / 2 + 6);
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(OX + ball.x * CELL, OY + ball.y * CELL, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#a3e635'; ctx.font = '14px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('剩余 ' + Math.max(0, 90 - Math.floor(elapsed / 1000)) + 's', 14, 22);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  document.addEventListener('keydown', function (e) { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) >= 0) { keys[e.key] = true; e.preventDefault(); } });
  document.addEventListener('keyup', function (e) { keys[e.key] = false; });
  $('ctrl').addEventListener('click', function (e) {
    var b = e.target.closest('[data-key]'); if (!b) return;
    var k = b.getAttribute('data-key'); if (k === 'a') return;
    keys[k] = true; setTimeout(function () { keys[k] = false; }, 320);
  });
  // 鼠标/触摸按住画面方向倾斜
  cv.addEventListener('pointermove', function (e) {
    if (!running || e.buttons === 0 && e.pointerType === 'mouse') return;
    var r = cv.getBoundingClientRect();
    var dx = (e.clientX - r.left) / r.width * W - W / 2, dy = (e.clientY - r.top) / r.height * H - H / 2;
    keys.ArrowLeft = dx < -40; keys.ArrowRight = dx > 40; keys.ArrowUp = dy < -40; keys.ArrowDown = dy > 40;
  });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  build(); hud(); raf = requestAnimationFrame(loop);
})();
