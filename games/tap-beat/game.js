(function () {
  'use strict';
  var ID = 'tap-beat';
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
  var x = 60, dir = 1, speed = 2.6, beats = 20, combo = 0, flashed = 0, flashT = 0;
  function draw(t) {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.fillStyle = 'rgba(163,230,53,.13)'; c.fillRect(282, 190, 76, 100);
    c.strokeStyle = '#a3e635'; c.lineWidth = 2; c.strokeRect(282, 190, 76, 100);
    c.fillStyle = '#1e6b3f'; c.fillRect(50, 232, 540, 16);
    c.fillStyle = '#a3e635';
    c.beginPath(); c.arc(x, 240, 18, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#eafff2'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center';
    if (t - flashT < 600) {
      c.fillStyle = flashed === 2 ? '#a3e635' : (flashed === 1 ? '#86efac' : '#ff7b7b');
      c.fillText(['MISS', 'GOOD', 'PERFECT !'][flashed], 320, 150);
    }
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif';
    c.fillText('剩余 ' + beats + ' 拍　·　连击 ' + combo, 320, 420);
  }
  function hit() {
    if (!running || beats <= 0) return;
    var d = Math.abs(x - 320), g;
    if (d < 15) { g = 2; score += 15 + Math.min(combo, 8); combo++; YG.good(); }
    else if (d < 40) { g = 1; score += 8; combo++; YG.click(); }
    else { g = 0; combo = 0; score = Math.max(0, score - 2); YG.bad(); }
    flashed = g; flashT = performance.now(); extra(combo); hud(); beats--;
    if (beats <= 0) setTimeout(function () { finish('20 拍完成。'); }, 650);
  }
  function loop(t) {
    if (!running) return;
    x += dir * speed;
    if (x < 60) { x = 60; dir = 1; }
    if (x > 580) { x = 580; dir = -1; }
    speed += .0045;
    draw(t); raf = requestAnimationFrame(loop);
  }
  function start() {
    begin(); x = 60; dir = 1; speed = 2.6; beats = 20; combo = 0;
    flashed = 0; flashT = -1000; extra(0); hud(); loop(performance.now());
  }
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); hit(); } });
  cv.addEventListener('pointerdown', hit);

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
