(function () {
  'use strict';
  var ID = 'grid-runner';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 9, ROWS = 7, CELL = 60, OX = (W - COLS * CELL) / 2, OY = 42;
  var px, py, enemies = [], energy = [], score = 0, lives = 3, running = false, raf, last, moveT = 0, spawnT = 0, elapsed = 0;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    px = 4; py = 3; enemies = []; energy = []; score = 0; lives = 3; moveT = 0; spawnT = 1; elapsed = 0;
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '存活 ' + Math.floor(elapsed) + ' 秒，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tryMove(dx, dy) {
    if (!running) return;
    var nx = Math.max(0, Math.min(COLS - 1, px + dx)), ny = Math.max(0, Math.min(ROWS - 1, py + dy));
    px = nx; py = ny;
    for (var i = energy.length - 1; i >= 0; i--) if (energy[i].x === px && energy[i].y === py) { score += 30; energy.splice(i, 1); YG.good(); hud(); }
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    moveT -= dt; spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(.6, 1.4 - elapsed * .01);
      if (Math.random() < .7) {
        var ex = YG.randInt(COLS), ey = YG.randInt(ROWS);
        if (Math.abs(ex - px) + Math.abs(ey - py) > 2) enemies.push({ x: ex, y: ey });
      } else {
        var fx = YG.randInt(COLS), fy = YG.randInt(ROWS);
        if (!(fx === px && fy === py)) energy.push({ x: fx, y: fy });
      }
    }
    if (moveT <= 0) {
      moveT = Math.max(.45, .95 - elapsed * .008);
      enemies.forEach(function (en) {
        var dx = px - en.x, dy = py - en.y;
        if (Math.abs(dx) > Math.abs(dy)) en.x += dx > 0 ? 1 : -1;
        else if (dy !== 0) en.y += dy > 0 ? 1 : -1;
        en.x = Math.max(0, Math.min(COLS - 1, en.x)); en.y = Math.max(0, Math.min(ROWS - 1, en.y));
      });
      var hit = enemies.some(function (en) { return en.x === px && en.y === py; });
      if (hit) { lives--; YG.bad(); hud(); if (lives <= 0) { end('被追上了！'); return; } px = 4; py = 3; }
    }
    score += dt * 4; hud();
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      c.fillStyle = (x + y) % 2 ? '#112a1b' : '#0e2416'; c.fillRect(OX + x * CELL + 1, OY + y * CELL + 1, CELL - 2, CELL - 2);
    }
    energy.forEach(function (e) { c.font = '22px sans-serif'; c.textAlign = 'center'; c.fillText('⚡', OX + e.x * CELL + CELL / 2, OY + e.y * CELL + CELL / 2 + 8); });
    enemies.forEach(function (en) { c.font = '24px sans-serif'; c.textAlign = 'center'; c.fillText('👾', OX + en.x * CELL + CELL / 2, OY + en.y * CELL + CELL / 2 + 8); });
    c.fillStyle = '#a3e635'; c.font = '26px sans-serif'; c.textAlign = 'center'; c.fillText('🏃', OX + px * CELL + CELL / 2, OY + py * CELL + CELL / 2 + 9);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('生命 ' + lives + ' · 得分 ' + Math.floor(score), 12, 26);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { tryMove(0, -1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { tryMove(0, 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { tryMove(-1, 0); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { tryMove(1, 0); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    var cx = Math.floor((mx - OX) / CELL), cy = Math.floor((my - OY) / CELL);
    var dx = cx - px, dy = cy - py;
    if (Math.abs(dx) > Math.abs(dy)) tryMove(dx > 0 ? 1 : -1, 0);
    else if (dy !== 0) tryMove(0, dy > 0 ? 1 : -1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
