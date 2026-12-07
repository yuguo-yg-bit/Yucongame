/* 金字塔跳跃 · 踩遍所有方块 / 躲避怪物 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'qbert';
  var LEVELS = 6, CW = 58, CH = 30, CX = W / 2, CY = 62;
  var cubes = [], pos = { r: 0, c: 0 }, foes = [], score = 0, level = 1, lives = 3;
  var running = false, raf = 0, last = 0, jump = 0, foeT = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function build() {
    cubes = [];
    for (var r = 0; r < LEVELS; r++) for (var c = 0; c <= r; c++) cubes.push({ r: r, c: c, done: false });
    pos = { r: 0, c: 0 }; jump = 0;
    foes = [{ r: LEVELS - 1, c: 0, color: '#f87171' }, { r: LEVELS - 1, c: LEVELS - 1, color: '#60a5fa' }];
    foeT = 0;
  }
  function start() {
    score = 0; level = 1; lives = 3; build(); running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '方向键沿菱形四角跳 · 踩绿所有方块过关'; hud(); last = performance.now();
  }
  function end(win) {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '金字塔征服者！' : '游戏结束';
    $('ovText').textContent = '得分 ' + score + ' · 通过 ' + (level - 1) + ' 层' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function cubeAt(r, c) { return cubes.find(function (x) { return x.r === r && x.c === c; }); }
  function center(r, c) { return { x: CX + (c - r / 2) * CW, y: CY + r * CH }; }
  function move(key) {
    if (!running || jump > 0) return;
    var r = pos.r, c = pos.c, nr, nc;
    if (key === 'ArrowUp') { nr = r - 1; nc = c - 1; }
    else if (key === 'ArrowRight') { nr = r - 1; nc = c; }
    else if (key === 'ArrowLeft') { nr = r + 1; nc = c; }
    else if (key === 'ArrowDown') { nr = r + 1; nc = c + 1; }
    else return;
    if (nr < 0 || nr >= LEVELS || nc < 0 || nc > nr) { YG.bad(); return; }
    pos = { r: nr, c: nc }; jump = 130;
    var cb = cubeAt(nr, nc);
    if (cb && !cb.done) { cb.done = true; score += 10; YG.click(); hud(); }
    if (cubes.every(function (x) { return x.done; })) {
      score += 300; level++; build(); YG.good(); hud();
    }
  }
  function foesStep() {
    for (var i = 0; i < foes.length; i++) {
      var f = foes[i], opts = [{ r: f.r - 1, c: f.c - 1 }, { r: f.r - 1, c: f.c }, { r: f.r + 1, c: f.c }, { r: f.r + 1, c: f.c + 1 }]
        .filter(function (p) { return p.r >= 0 && p.r < LEVELS && p.c >= 0 && p.c <= p.r; });
      if (!opts.length) continue;
      var target;
      if (Math.random() < .65) {
        var bestD = 1e9;
        for (var k = 0; k < opts.length; k++) {
          var d = Math.abs(opts[k].r - pos.r) + Math.abs(opts[k].c - pos.c);
          if (d < bestD) { bestD = d; target = opts[k]; }
        }
      } else target = opts[YG.randInt(opts.length)];
      f.r = target.r; f.c = target.c;
      if (f.r === pos.r && f.c === pos.c) {
        lives--; YG.bad(); hud();
        if (lives <= 0) { end(false); return; }
        pos = { r: 0, c: 0 }; jump = 200;
      }
    }
  }
  function diamond(x, y, w, h) {
    ctx.beginPath(); ctx.moveTo(x, y - h / 2); ctx.lineTo(x + w / 2, y); ctx.lineTo(x, y + h / 2); ctx.lineTo(x - w / 2, y); ctx.closePath();
  }
  function draw() {
    ctx.fillStyle = '#050d09'; ctx.fillRect(0, 0, W, H);
    cubes.forEach(function (cb) {
      var p = center(cb.r, cb.c);
      ctx.fillStyle = '#0e5a34'; diamond(p.x, p.y + 10, CW, CH); ctx.fill();
      ctx.fillStyle = cb.done ? '#3fbf6b' : '#1c6e45';
      diamond(p.x, p.y, CW, CH); ctx.fill();
      ctx.strokeStyle = 'rgba(163,230,53,.28)'; ctx.lineWidth = 1; ctx.stroke();
    });
    foes.forEach(function (f) {
      var p = center(f.r, f.c);
      ctx.fillStyle = f.color; ctx.beginPath(); ctx.arc(p.x, p.y - 8, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#04150d'; ctx.fillRect(p.x - 6, p.y - 10, 4, 4); ctx.fillRect(p.x + 2, p.y - 10, 4, 4);
    });
    var pc = center(pos.r, pos.c);
    var lift = jump > 0 ? Math.sin((1 - jump / 130) * Math.PI) * 26 : 0;
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(pc.x, pc.y - 10 - lift, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#04150d'; ctx.fillRect(pc.x - 6, pc.y - 13 - lift, 4, 4); ctx.fillRect(pc.x + 3, pc.y - 13 - lift, 4, 4);
    ctx.fillStyle = '#86efac'; ctx.font = '14px sans-serif'; ctx.textAlign = 'right'; ctx.fillText('♥'.repeat(Math.max(0, lives)), W - 12, 24);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      if (jump > 0) jump -= dt * 1000;
      foeT += dt * 1000;
      if (foeT > 620) { foeT = 0; foesStep(); }
    }
    draw();
  }
  document.addEventListener('keydown', function (e) { if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) >= 0) { move(e.key); e.preventDefault(); } });
  $('ctrl').addEventListener('click', function (e) { var b = e.target.closest('[data-key]'); if (b) move(b.getAttribute('data-key')); });
  var tx = 0, ty = 0;
  cv.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
    else move(dy > 0 ? 'ArrowDown' : 'ArrowUp');
  }, { passive: true });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
