/* 吃豆人 · 迷宫吃豆 / 能量豆反杀 / 幽灵追击 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d');
  var COLS = 15, ROWS = 15, CELL = 32, OX = 0, OY = (cv.height - ROWS * CELL) / 2;
  var KEY = 'pacman';
  var grid = [], dots = [], pellets = [], player = { x: 1, y: 1, dir: null }, ghosts = [], score = 0, level = 1;
  var running = false, raf = 0, pmove = 0, gmove = 0, powered = 0, flash = 0, last = 0;

  function idx(x, y) { return y * COLS + x; }
  function isWall(x, y) { return x < 0 || y < 0 || x >= COLS || y >= ROWS || grid[idx(x, y)] === 1; }
  function carve() {
    grid = new Array(COLS * ROWS).fill(1);
    var stack = [[1, 1]]; grid[idx(1, 1)] = 0;
    var dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
    while (stack.length) {
      var cur = stack[stack.length - 1], opts = [];
      for (var i = 0; i < 4; i++) {
        var nx = cur[0] + dirs[i][0], ny = cur[1] + dirs[i][1];
        if (nx > 0 && ny > 0 && nx < COLS - 1 && ny < ROWS - 1 && grid[idx(nx, ny)] === 1) opts.push([nx, ny, dirs[i]]);
      }
      if (!opts.length) { stack.pop(); continue; }
      var o = opts[YG.randInt(opts.length)];
      grid[idx(cur[0] + o[2][0] / 2, cur[1] + o[2][1] / 2)] = 0;
      grid[idx(o[0], o[1])] = 0; stack.push([o[0], o[1]]);
    }
    // 打通部分死胡同，形成环路
    for (var y = 1; y < ROWS - 1; y++) for (var x = 1; x < COLS - 1; x++) {
      if (grid[idx(x, y)] === 1 && Math.random() < .16) {
        var openH = grid[idx(x - 1, y)] === 0 && grid[idx(x + 1, y)] === 0;
        var openV = grid[idx(x, y - 1)] === 0 && grid[idx(x, y + 1)] === 0;
        if (openH || openV) grid[idx(x, y)] = 0;
      }
    }
  }
  function setup() {
    carve();
    dots = []; pellets = [];
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      if (grid[idx(x, y)] === 0) {
        var corner = (x === 1 || x === COLS - 2) && (y === 1 || y === ROWS - 2);
        if (corner) pellets.push({ x: x, y: y }); else dots.push({ x: x, y: y });
      }
    }
    player = { x: 1, y: 1, dir: null }; powered = 0;
    ghosts = [
      { x: COLS - 2, y: ROWS - 2, c: '#f87171' },
      { x: 1, y: ROWS - 2, c: '#60a5fa' },
      { x: COLS - 2, y: 1, c: '#fbbf24' }
    ];
    pmove = gmove = 0;
  }
  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; level = 1; setup(); running = true; flash = 0;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '吃光所有豆子过关 · 能量豆可反杀幽灵'; hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '全部通关！' : '被幽灵抓住了';
    $('ovText').textContent = '得分 ' + score + '，通过 ' + (level - 1) + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function stepPlayer() {
    if (!player.dir) return;
    var nx = player.x + player.dir[0], ny = player.y + player.dir[1];
    if (isWall(nx, ny)) return;
    player.x = nx; player.y = ny;
    for (var i = dots.length - 1; i >= 0; i--) if (dots[i].x === nx && dots[i].y === ny) {
      dots.splice(i, 1); score += 10; YG.click(); hud(); break;
    }
    for (var j = pellets.length - 1; j >= 0; j--) if (pellets[j].x === nx && pellets[j].y === ny) {
      pellets.splice(j, 1); score += 50; powered = 7000; YG.good(); hud(); break;
    }
    if (!dots.length && !pellets.length) {
      score += 500; level++; setup(); YG.good(); hud();
    }
  }
  function stepGhosts() {
    for (var g = 0; g < ghosts.length; g++) {
      var gh = ghosts[g];
      var opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (d) { return !isWall(gh.x + d[0], gh.y + d[1]); });
      if (!opts.length) continue;
      var target;
      if (powered > 0) {
        target = opts[YG.randInt(opts.length)];
      } else {
        var bestD = 1e9;
        for (var i = 0; i < opts.length; i++) {
          var d = Math.abs(opts[i][0] + gh.x - player.x) + Math.abs(opts[i][1] + gh.y - player.y);
          if (d < bestD) { bestD = d; target = opts[i]; }
        }
      }
      gh.x += target[0]; gh.y += target[1];
      if (gh.x === player.x && gh.y === player.y) {
        if (powered > 0) { score += 200; YG.good(); hud(); ghosts[g] = { x: COLS - 2, y: ROWS - 2, c: gh.c }; }
        else { end(false); return; }
      }
    }
  }
  function draw() {
    ctx.fillStyle = '#050d09'; ctx.fillRect(0, 0, cv.width, cv.height);
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var px = OX + x * CELL, py = OY + y * CELL;
      if (grid[idx(x, y)] === 1) {
        ctx.fillStyle = '#123a26'; ctx.fillRect(px, py, CELL, CELL);
        ctx.strokeStyle = 'rgba(74,222,128,.35)'; ctx.strokeRect(px + .5, py + .5, CELL - 1, CELL - 1);
      }
    }
    ctx.fillStyle = '#a3e635';
    dots.forEach(function (d) { ctx.beginPath(); ctx.arc(OX + d.x * CELL + CELL / 2, OY + d.y * CELL + CELL / 2, 3, 0, 7); ctx.fill(); });
    var pulse = 6 + Math.sin(flash / 180) * 2;
    pellets.forEach(function (p) { ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(OX + p.x * CELL + CELL / 2, OY + p.y * CELL + CELL / 2, pulse, 0, 7); ctx.fill(); });
    ghosts.forEach(function (gh) {
      var gx = OX + gh.x * CELL + CELL / 2, gy = OY + gh.y * CELL + CELL / 2;
      ctx.fillStyle = powered > 0 ? '#818cf8' : gh.c;
      ctx.beginPath(); ctx.arc(gx, gy - 2, 11, Math.PI, 0); ctx.lineTo(gx + 11, gy + 9); ctx.lineTo(gx + 5, gy + 4); ctx.lineTo(gx, gy + 9); ctx.lineTo(gx - 5, gy + 4); ctx.lineTo(gx - 11, gy + 9); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#04150d'; ctx.fillRect(gx - 6, gy - 3, 4, 4); ctx.fillRect(gx + 2, gy - 3, 4, 4);
    });
    var px = OX + player.x * CELL + CELL / 2, py = OY + player.y * CELL + CELL / 2;
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(px, py, 12, 0, 7); ctx.fill();
    ctx.fillStyle = '#050d09';
    if (powered > 0) { ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 12 + Math.sin(flash / 100) * 2, 0, 7); ctx.stroke(); }
    ctx.fillStyle = '#04150d'; ctx.fillRect(px + (player.dir && player.dir[0] > 0 ? 2 : -8), py - 4, 4, 4);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; flash += dt * 1000;
    if (running) {
      if (powered > 0) powered -= dt * 1000;
      pmove += dt * 1000; gmove += dt * 1000;
      if (pmove >= 130) { pmove = 0; stepPlayer(); }
      if (gmove >= (powered > 0 ? 320 : 220)) { gmove = 0; stepGhosts(); }
    }
    draw();
  }
  var DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function setDir(k) { var d = DIRS[k]; if (d && running) { player.dir = d; YG.click(); } }
  document.addEventListener('keydown', function (e) { if (DIRS[e.key]) { setDir(e.key); e.preventDefault(); } });
  $('ctrl').addEventListener('click', function (e) { var b = e.target.closest('[data-key]'); if (b) setDir(b.getAttribute('data-key')); });
  // 触屏：在画布上滑动决定方向
  var sx = 0, sy = 0;
  cv.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
    else setDir(dy > 0 ? 'ArrowDown' : 'ArrowUp');
  }, { passive: true });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
