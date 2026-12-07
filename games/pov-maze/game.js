(function () {
  'use strict';
  var ID = 'pov-maze';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, raf = 0, timer = 0, bestAtStart = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function extra(v) { $('extra').textContent = v; }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function begin() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; hud();
  }

  var MAZE = [
    '11111111111',
    '10000000001',
    '10000000001',
    '10011110001',
    '10010010001',
    '10010010001',
    '10010010001',
    '10000000001',
    '10000000001',
    '10000000001',
    '11111111111'
  ];
  var cv = $('cv'), c = cv.getContext('2d');
  var px = 1.5, py = 1.5, ang = 0, elapsed = 0, iv = 0, done = false;
  var RAYS = 120, FOV = Math.PI / 3;
  function wall(x, y) { return x < 0 || y < 0 || x >= 11 || y >= 11 || MAZE[y][x] === '1'; }
  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0;
    for (var s = 0; s < 90; s++) {
      d += 0.05;
      if (wall(Math.floor(px + dx * d), Math.floor(py + dy * d))) return d;
    }
    return 4.5;
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 240);
    c.fillStyle = '#122a1c'; c.fillRect(0, 240, 640, 240);
    for (var i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV;
      var d = cast(a);
      var h = Math.min(480, (240 / Math.max(d, .2)) * 1.15);
      var sh = Math.max(.28, 1 - d / 7);
      c.fillStyle = 'rgb(' + Math.round(30 * sh + 8) + ',' + Math.round(197 * sh + 18) + ',' + Math.round(94 * sh + 18) + ')';
      c.fillRect(i * (640 / RAYS), 240 - h / 2, 640 / RAYS + 1, h);
    }
    c.save(); c.globalAlpha = .9;
    for (var y = 0; y < 11; y++) for (var x = 0; x < 11; x++) {
      if (MAZE[y][x] === '1') { c.fillStyle = '#1e6b3f'; c.fillRect(12 + x * 13, 12 + y * 13, 12, 12); }
    }
    c.fillStyle = '#f4c95d'; c.fillRect(12 + 9 * 13, 12 + 9 * 13, 12, 12);
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(12 + px * 13, 12 + py * 13, 4.5, 0, Math.PI * 2); c.fill();
    c.restore();
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'right';
    c.fillText('找到金色出口', 626, 28);
  }
  function checkExit() {
    if (Math.floor(px) === 9 && Math.floor(py) === 9 && !done) {
      done = true; clearInterval(iv);
      score = Math.max(10, 1200 - elapsed * 12); hud();
      finish('找到出口！用时 ' + elapsed + ' 秒。');
    }
  }
  function move(f) {
    if (!running || done) return;
    var nx = px + Math.cos(ang) * f * .22, ny = py + Math.sin(ang) * f * .22;
    if (!wall(Math.floor(nx), Math.floor(py))) px = nx;
    if (!wall(Math.floor(px), Math.floor(ny))) py = ny;
    checkExit(); draw();
  }
  function turn(d) { if (!running || done) return; ang += d * .18; draw(); }
  function start() {
    begin(); px = 1.5; py = 1.5; ang = 0; elapsed = 0; done = false;
    extra(0); score = 0; hud(); draw();
    clearInterval(iv);
    iv = setInterval(function () {
      if (!running || done) return;
      elapsed++; extra(elapsed);
      score = Math.max(10, 1200 - elapsed * 12); hud();
    }, 1000);
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); move(-1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
  });
  $('mFwd').addEventListener('click', function () { move(1); });
  $('mBack').addEventListener('click', function () { move(-1); });
  $('mLeft').addEventListener('click', function () { turn(-1); });
  $('mRight').addEventListener('click', function () { turn(1); });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
