(function () {
  'use strict';
  var ID = 'ice-slide';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 10, ROWS = 7, CELL = 56, OX = (W - COLS * CELL) / 2, OY = 38;
  var map = [], px, py, goalX, goalY, score = 0, steps = 0, running = false, raf, last, slide = null;

  function gen() {
    map = [];
    for (var y = 0; y < ROWS; y++) { map[y] = []; for (var x = 0; x < COLS; x++) map[y][x] = 0; }
    for (var x2 = 0; x2 < COLS; x2++) { map[0][x2] = 1; map[ROWS - 1][x2] = 1; }
    for (var y2 = 0; y2 < ROWS; y2++) { map[y2][0] = 1; map[y2][COLS - 1] = 1; }
    var walls = 12;
    for (var i = 0; i < walls; i++) {
      var wx = 1 + YG.randInt(COLS - 2), wy = 1 + YG.randInt(ROWS - 2);
      map[wy][wx] = 1;
    }
    px = 1; py = 1; map[py][px] = 0;
    goalX = COLS - 2; goalY = ROWS - 2; map[goalY][goalX] = 2;
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = steps; $('best').textContent = YG.best(ID) || '--'; }
  function start() { score = 0; steps = 0; gen(); running = true; slide = null; $('overlay').classList.add('hidden'); hud(); draw(); }
  function slideTo(dx, dy) {
    if (!running || slide) return;
    var nx = px, ny = py;
    while (true) {
      var tx = nx + dx, ty = ny + dy;
      if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS || map[ty][tx] === 1) break;
      nx = tx; ny = ty;
      if (map[ny][nx] === 2) break;
    }
    if (nx === px && ny === py) { YG.bad(); return; }
    slide = { fx: px, fy: py, tx: nx, ty: ny, t: 0 };
    px = nx; py = ny; steps++;
    score += 5; hud(); YG.click();
  }
  function finish() {
    if (map[py][px] === 2) {
      score += Math.max(50, 500 - steps * 10); YG.good();
      $('ovTitle').textContent = '🎉 到达终点！';
      $('ovText').textContent = '用了 ' + steps + ' 次滑行，得分 ' + score + '。';
      $('ovAgain').textContent = '再玩一次'; running = false;
      var isNew = score > YG.best(ID); YG.best(ID, score);
      $('overlay').classList.remove('hidden'); hud();
    }
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (slide) {
      slide.t += dt * 6;
      if (slide.t >= 1) { slide = null; finish(); }
      draw();
    }
    raf = requestAnimationFrame(tick);
  }
  function cxp(x) { return OX + x * CELL + CELL / 2; }
  function cyp(y) { return OY + y * CELL + CELL / 2; }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var xx = OX + x * CELL, yy = OY + y * CELL;
      if (map[y][x] === 1) { c.fillStyle = '#1c4a30'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2); }
      else if (map[y][x] === 2) { c.fillStyle = '#5a4a12'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2); c.fillStyle = '#f4c95d'; c.font = '26px sans-serif'; c.textAlign = 'center'; c.fillText('🏁', cxp(x), cyp(y) + 8); }
      else { c.fillStyle = '#123c2a'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2); c.strokeStyle = 'rgba(125,211,252,.2)'; c.strokeRect(xx + 4, yy + 4, CELL - 8, CELL - 8); }
    }
    var drawX = px, drawY = py;
    if (slide) { var t = Math.min(1, slide.t); drawX = slide.fx + (slide.tx - slide.fx) * t; drawY = slide.fy + (slide.ty - slide.fy) * t; }
    c.fillStyle = '#a3e635'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText('⛸️', cxp(drawX), cyp(drawY) + 9);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('撞到障碍才会停 · 用最少滑行次数到终点', 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { slideTo(0, -1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { slideTo(0, 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { slideTo(-1, 0); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { slideTo(1, 0); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    var cx = Math.floor((mx - OX) / CELL), cy = Math.floor((my - OY) / CELL);
    var dx = cx - px, dy = cy - py;
    if (Math.abs(dx) > Math.abs(dy)) slideTo(dx > 0 ? 1 : -1, 0);
    else if (dy !== 0) slideTo(0, dy > 0 ? 1 : -1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  gen(); hud(); draw();
  last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
})();
