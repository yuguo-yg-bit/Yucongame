(function () {
  'use strict';
  var ID = 'cannon-blast';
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
  var angle = 45, power = 620, shells = 10, targets = [], ball = null, last = 0;
  function makeTargets() {
    targets = [];
    for (var i = 0; i < 6; i++) {
      targets.push({x: 180 + Math.random() * 420, y: 110 + Math.random() * 250, r: 22});
    }
  }
  function fire() {
    if (!running || shells <= 0 || ball) return;
    shells--; extra(shells); YG.tone(160, .18, 'sawtooth', .06);
    var a = angle * Math.PI / 180;
    ball = {x: 66, y: 424, vx: Math.cos(a) * power / 60, vy: -Math.sin(a) * power / 60};
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.fillStyle = '#1e6b3f'; c.fillRect(0, 458, 640, 22);
    targets.forEach(function (t) {
      c.beginPath(); c.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      c.fillStyle = '#ef4444'; c.fill();
      c.beginPath(); c.arc(t.x, t.y, t.r * .45, 0, Math.PI * 2);
      c.fillStyle = '#fff'; c.fill();
    });
    var a = angle * Math.PI / 180;
    c.save(); c.translate(60, 440); c.rotate(-a);
    c.fillStyle = '#86efac'; c.fillRect(0, -7, 54, 14); c.restore();
    c.beginPath(); c.arc(60, 440, 20, 0, Math.PI * 2); c.fillStyle = '#22c55e'; c.fill();
    if (ball) { c.beginPath(); c.arc(ball.x, ball.y, 7, 0, Math.PI * 2); c.fillStyle = '#f4c95d'; c.fill(); }
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('角度 ' + angle + '°　火力 ' + power + '　炮弹 ' + shells, 14, 26);
  }
  function loop(t) {
    if (!running) return;
    var dt = Math.min(50, t - last); last = t;
    if (ball) {
      var steps = Math.max(1, Math.round(dt / 16));
      for (var s = 0; s < steps; s++) {
        ball.x += ball.vx; ball.y += ball.vy; ball.vy += .18;
        for (var i = targets.length - 1; i >= 0; i--) {
          var tg = targets[i];
          if (Math.sqrt((ball.x - tg.x) * (ball.x - tg.x) + (ball.y - tg.y) * (ball.y - tg.y)) < tg.r + 7) {
            targets.splice(i, 1); score += 20; hud(); YG.good(); ball = null; break;
          }
        }
        if (!ball || ball.y > 460 || ball.x > 660) { ball = null; break; }
      }
      if (ball && targets.length === 0) { ball = null; }
    }
    if (shells <= 0 && !ball) {
      if (targets.length === 0) score += 40;
      hud(); draw(); finish('炮弹用尽，击中 ' + (6 - targets.length) + ' / 6 个靶子。'); return;
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() {
    begin(); angle = 45; power = 620; shells = 10; extra(10); ball = null;
    makeTargets(); hud(); last = performance.now(); draw(); loop(last);
  }
  function adj(a, p) {
    angle = Math.max(5, Math.min(85, angle + a));
    power = Math.max(300, Math.min(900, power + p));
    draw();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') adj(-2, 0);
    else if (e.key === 'ArrowRight') adj(2, 0);
    else if (e.key === 'ArrowUp') adj(0, 20);
    else if (e.key === 'ArrowDown') adj(0, -20);
    else if (e.code === 'Space') { e.preventDefault(); fire(); return; }
    else return;
    e.preventDefault();
  });
  $('cLeft').addEventListener('click', function () { adj(-2, 0); });
  $('cRight').addEventListener('click', function () { adj(2, 0); });
  $('cUp').addEventListener('click', function () { adj(0, 20); });
  $('cDown').addEventListener('click', function () { adj(0, -20); });
  $('cFire').addEventListener('click', fire);
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * 640, y = (e.clientY - r.top) / r.height * 480;
    angle = Math.max(5, Math.min(85, Math.round(Math.atan2(440 - y, Math.max(10, x - 60)) * 180 / Math.PI)));
    draw(); fire();
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
