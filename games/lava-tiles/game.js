(function () {
  'use strict';
  var ID = 'lava-tiles';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 6, ROWS = 5, CELL = 76, OX = (W - COLS * CELL) / 2, OY = (H - ROWS * CELL) / 2 + 14;
  var tiles = [], px = 2, py = 2, score = 0, steps = 0, crack = 1.4, running = false, raf, last;

  function initTiles() {
    tiles = [];
    for (var y = 0; y < ROWS; y++) { tiles[y] = []; for (var x = 0; x < COLS; x++) tiles[y][x] = { st: 0, t: 0 }; }
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = steps; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    initTiles(); score = 0; steps = 0; crack = 1.4;
    px = 2; py = 2; tiles[py][px] = { st: 1, t: crack };
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function move(dx, dy) {
    if (!running) return;
    var nx = px + dx, ny = py + dy;
    if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) { YG.bad(); return; }
    if (tiles[ny][nx].st === 2) { YG.bad(); end('踩到岩浆了！'); return; }
    px = nx; py = ny; steps++; score += 10;
    if (tiles[py][px].st === 0) tiles[py][px] = { st: 1, t: crack };
    if (steps % 5 === 0 && crack > 0.62) crack -= 0.1;
    YG.good(); hud();
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '本局踩了 ' + steps + ' 步，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var t = tiles[y][x];
      if (t.st === 1) { t.t -= dt; if (t.t <= 0) { t.st = 2; if (x === px && y === py) { end('脚下的砖塌陷了！'); return; } } }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var t = tiles[y][x], xx = OX + x * CELL, yy = OY + y * CELL;
      if (t.st === 2) {
        c.fillStyle = '#7a2410'; c.fillRect(xx + 2, yy + 2, CELL - 4, CELL - 4);
        c.fillStyle = '#ff7b3d'; c.font = '26px sans-serif'; c.textAlign = 'center'; c.fillText('🔥', xx + CELL / 2, yy + CELL / 2 + 9);
      } else if (t.st === 1) {
        var p = Math.max(0, t.t / crack);
        c.fillStyle = 'rgba(180,90,40,' + (0.28 + 0.5 * (1 - p)) + ')'; c.fillRect(xx + 2, yy + 2, CELL - 4, CELL - 4);
        c.strokeStyle = '#ff9d5c'; c.lineWidth = 2; c.strokeRect(xx + 3, yy + 3, CELL - 6, CELL - 6);
      } else {
        c.fillStyle = '#1c4a30'; c.fillRect(xx + 2, yy + 2, CELL - 4, CELL - 4);
        c.strokeStyle = 'rgba(74,222,128,.3)'; c.lineWidth = 1; c.strokeRect(xx + 3, yy + 3, CELL - 6, CELL - 6);
      }
      if (x === px && y === py) { c.fillStyle = '#a3e635'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText('🧍', xx + CELL / 2, yy + CELL / 2 + 10); }
    }
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('塌陷倒计时随步数缩短，别停下！', 12, 26);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { move(0, -1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { move(0, 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { move(-1, 0); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { move(1, 0); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    var cx = Math.floor((mx - OX) / CELL), cy = Math.floor((my - OY) / CELL);
    if (cx >= 0 && cy >= 0 && cx < COLS && cy < ROWS) { var dx = cx - px, dy = cy - py; if (Math.abs(dx) + Math.abs(dy) === 1) move(dx, dy); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  initTiles(); hud(); draw();
})();
