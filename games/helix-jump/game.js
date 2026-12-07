(function () {
  'use strict';
  var ID = 'helix-jump';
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

  var cv = $('cv'), c = cv.getContext('2d');
  var N = 14, gaps = [], rot = 0, ballY = 40, vy = 0, level = 0, camY = 0;
  var COLW = 100, LEFT = 120, RAD = 14;
  function eff() { return gaps.map(function (g) { return (g + rot + 4) % 4; }); }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    var gs = eff();
    for (var i = 0; i < N; i++) {
      var y = i * 70 - camY + 60;
      if (y < -30 || y > 510) continue;
      for (var k = 0; k < 4; k++) {
        if (k === gs[i]) continue;
        c.fillStyle = i % 2 ? '#1e6b3f' : '#238a4d';
        c.fillRect(LEFT + k * COLW + 2, y, COLW - 4, 16);
        c.strokeStyle = 'rgba(163,230,53,.4)'; c.lineWidth = 1;
        c.strokeRect(LEFT + k * COLW + 2, y, COLW - 4, 16);
      }
    }
    var by = ballY - camY + 60;
    c.beginPath(); c.arc(320, by, RAD, 0, Math.PI * 2);
    c.fillStyle = '#a3e635'; c.fill(); c.strokeStyle = '#eafff2'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#8fae9e'; c.font = '15px sans-serif'; c.textAlign = 'left';
    c.fillText('旋转 ← →', 16, 28);
    c.fillText('已过 ' + level + ' / ' + N, 16, 52);
  }
  function step() {
    if (!running) return;
    vy += 0.32; ballY += vy;
    var gs = eff();
    if (level < N) {
      var by = level * 70 + 60;
      if (ballY + RAD >= by && ballY < by + 40) {
        if (gs[level] === 2) {
          if (ballY > by + 20) { level++; score += 10; hud(); extra(level + '/' + N); YG.good(); }
        } else { ballY = by - RAD; vy = -7; YG.bad(); }
      }
    }
    camY = Math.max(0, ballY - 300);
    if (level >= N) { draw(); finish('全部 ' + N + ' 层通过！'); return; }
    draw(); raf = requestAnimationFrame(step);
  }
  function rotate(d) { rot = (rot + d + 4) % 4; }
  function start() {
    begin(); gaps = [];
    for (var i = 0; i < N; i++) gaps.push(YG.randInt(4));
    gaps[0] = 2; rot = 0; ballY = 40; vy = 0; level = 0; camY = 0;
    extra('0/' + N); hud(); step();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); rotate(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); rotate(1); }
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    rotate(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
