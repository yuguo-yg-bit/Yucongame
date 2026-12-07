(function () {
  'use strict';
  var ID = 'meteor-defender';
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
  var gx = 320, meteors = [], shots = [], leak = 0, spawnT = 0, last = 0, speed = 1;
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.strokeStyle = 'rgba(34,197,94,.09)'; c.lineWidth = 1;
    for (var i = 0; i < 640; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 480); c.stroke(); }
    meteors.forEach(function (m) {
      c.beginPath(); c.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      c.fillStyle = '#b45309'; c.fill();
      c.beginPath(); c.arc(m.x - m.r * .3, m.y - m.r * .3, m.r * .35, 0, Math.PI * 2);
      c.fillStyle = '#f4c95d'; c.fill();
    });
    shots.forEach(function (s) { c.fillStyle = '#a3e635'; c.fillRect(s.x - 2, s.y - 10, 4, 14); });
    c.fillStyle = '#22c55e';
    c.beginPath(); c.moveTo(gx - 18, 470); c.lineTo(gx, 436); c.lineTo(gx + 18, 470); c.closePath(); c.fill();
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('漏掉 ' + leak + ' / 5　·　击毁 ' + score / 10 + ' 颗', 14, 26);
  }
  function fire() {
    if (!running) return;
    shots.push({x: gx, y: 430}); YG.tone(680, .06, 'square', .04);
  }
  function loop(t) {
    if (!running) return;
    var dt = Math.min(50, t - last); last = t;
    spawnT += dt;
    if (spawnT > Math.max(420, 1100 - score * 2)) {
      spawnT = 0;
      meteors.push({x: 40 + Math.random() * 560, y: -20, r: 12 + Math.random() * 10, v: (1.4 + Math.random() * 1.6) * speed});
    }
    var i;
    for (i = shots.length - 1; i >= 0; i--) {
      shots[i].y -= 11 * dt / 16;
      if (shots[i].y < -10) shots.splice(i, 1);
    }
    for (i = meteors.length - 1; i >= 0; i--) {
      var m = meteors[i]; m.y += m.v * dt / 16;
      var hit = false;
      for (var j = shots.length - 1; j >= 0; j--) {
        var s = shots[j];
        if (Math.abs(s.x - m.x) < m.r && Math.abs(s.y - m.y) < m.r + 10) {
          shots.splice(j, 1); hit = true; break;
        }
      }
      if (hit) { meteors.splice(i, 1); score += 10; hud(); YG.good(); continue; }
      if (m.y > 480) {
        meteors.splice(i, 1); leak++; extra(leak + '/5'); YG.bad();
        if (leak >= 5) { draw(); finish('漏掉 5 颗陨石，防线失守。'); return; }
      }
    }
    speed = 1 + score / 900;
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() {
    begin(); gx = 320; meteors = []; shots = []; leak = 0;
    spawnT = 0; speed = 1; last = performance.now(); extra('0/5'); hud(); loop(last);
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') gx = Math.max(20, gx - 22);
    else if (e.key === 'ArrowRight') gx = Math.min(620, gx + 22);
    else if (e.code === 'Space') { e.preventDefault(); fire(); return; }
    else return;
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var y = (e.clientY - r.top) / r.height * 480;
    gx = (e.clientX - r.left) / r.width * 640;
    if (y < 380) fire();
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
