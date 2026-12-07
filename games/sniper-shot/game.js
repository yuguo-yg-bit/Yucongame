(function () {
  'use strict';
  var ID = 'sniper-shot';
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
  var cx = 320, cy = 240, shots = 10, targets = [], spawnT = 0, wind = 0, last = 0;
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.strokeStyle = 'rgba(74,222,128,.14)'; c.lineWidth = 1;
    for (var i = 0; i < 640; i += 40) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 480); c.stroke(); }
    for (var j = 0; j < 480; j += 40) { c.beginPath(); c.moveTo(0, j); c.lineTo(640, j); c.stroke(); }
    targets.forEach(function (t) {
      c.beginPath(); c.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      c.fillStyle = '#ef4444'; c.fill();
      c.beginPath(); c.arc(t.x, t.y, t.r * .55, 0, Math.PI * 2);
      c.fillStyle = '#f4c95d'; c.fill();
      c.beginPath(); c.arc(t.x, t.y, t.r * .22, 0, Math.PI * 2);
      c.fillStyle = '#fff'; c.fill();
    });
    c.strokeStyle = '#a3e635'; c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cy, 22, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(cx - 34, cy); c.lineTo(cx - 8, cy); c.moveTo(cx + 8, cy); c.lineTo(cx + 34, cy);
    c.moveTo(cx, cy - 34); c.lineTo(cx, cy - 8); c.moveTo(cx, cy + 8); c.lineTo(cx, cy + 34); c.stroke();
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('风向：' + (wind >= 0 ? '→' : '←') + ' ' + Math.abs(wind).toFixed(1), 14, 26);
    c.textAlign = 'right'; c.fillText('子弹 ' + shots, 626, 26);
  }
  function shoot() {
    if (!running || shots <= 0) return;
    shots--; extra(shots);
    var best = null, bd = 1e9;
    targets.forEach(function (t) {
      var d = Math.sqrt((t.x - cx) * (t.x - cx) + (t.y - cy) * (t.y - cy));
      if (d < t.r && d < bd) { bd = d; best = t; }
    });
    if (best) {
      var gain = Math.max(20, Math.round(100 - bd));
      score += gain; YG.good(); targets.splice(targets.indexOf(best), 1);
    } else { score = Math.max(0, score - 5); YG.bad(); }
    hud();
    if (shots <= 0) finish('十发打完。');
  }
  function loop(t) {
    if (!running) return;
    var dt = Math.min(50, t - last); last = t;
    wind = Math.sin(t / 1600) * 1.1;
    cx = Math.max(20, Math.min(620, cx + wind * dt / 16));
    spawnT += dt;
    if (spawnT > 1300 && targets.length < 3) {
      spawnT = 0;
      targets.push({x: 60 + Math.random() * 520, y: 70 + Math.random() * 340, r: 26 + Math.random() * 10});
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() {
    begin(); cx = 320; cy = 240; shots = 10; extra(10);
    targets = []; for (var i = 0; i < 2; i++) targets.push({x: 100 + Math.random() * 440, y: 80 + Math.random() * 320, r: 26 + Math.random() * 10}); spawnT = 0; last = performance.now(); hud(); loop(last);
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var step = 18;
    if (e.key === 'ArrowLeft') cx -= step;
    else if (e.key === 'ArrowRight') cx += step;
    else if (e.key === 'ArrowUp') cy -= step;
    else if (e.key === 'ArrowDown') cy += step;
    else if (e.code === 'Space') { e.preventDefault(); shoot(); return; }
    else return;
    e.preventDefault(); cx = Math.max(20, Math.min(620, cx)); cy = Math.max(20, Math.min(460, cy));
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    cx = (e.clientX - r.left) / r.width * 640;
    cy = (e.clientY - r.top) / r.height * 480;
    shoot();
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
