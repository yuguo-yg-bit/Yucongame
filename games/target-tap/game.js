(function () {
  'use strict';
  var ID = 'target-tap';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var score = 0, combo = 0, timeLeft = 30, running = false, raf, last, targets = [], spawnT = 0;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = combo; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; combo = 0; timeLeft = 30; targets = []; spawnT = 0;
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '，最高连击 ' + combo + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function spawn() {
    var R = 34 + Math.random() * 12;
    targets.push({ x: 60 + Math.random() * (W - 120), y: 70 + Math.random() * (H - 140), r: R, life: Math.max(.8, 1.7 - timeLeft / 60) });
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    timeLeft -= dt; if (timeLeft <= 0) { end('时间到！'); return; }
    spawnT -= dt;
    if (spawnT <= 0) { spawnT = .4 + Math.random() * .3; spawn(); }
    for (var i = targets.length - 1; i >= 0; i--) {
      targets[i].life -= dt;
      if (targets[i].life <= 0) { targets.splice(i, 1); combo = 0; YG.bad(); }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    targets.forEach(function (t) {
      var shrink = Math.max(.2, Math.min(1, t.life));
      var r = t.r * shrink;
      c.fillStyle = '#1c4a30'; c.beginPath(); c.arc(t.x, t.y, r, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#22c55e'; c.beginPath(); c.arc(t.x, t.y, r * .72, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#a3e635'; c.beginPath(); c.arc(t.x, t.y, r * .45, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f4c95d'; c.beginPath(); c.arc(t.x, t.y, r * .2, 0, Math.PI * 2); c.fill();
    });
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('连击 ×' + combo + ' · 得分 ' + score, 12, 26);
    c.fillStyle = '#f4c95d'; c.textAlign = 'right'; c.fillText('剩余 ' + Math.max(0, Math.ceil(timeLeft)) + 's', W - 12, 26);
  }
  function tap(mx, my) {
    if (!running) return;
    for (var i = targets.length - 1; i >= 0; i--) {
      var t = targets[i], d = Math.hypot(mx - t.x, my - t.y);
      if (d <= t.r) {
        var acc = 1 - d / t.r;
        var gain = Math.round(20 + acc * 60) * (combo + 1);
        score += gain; combo++; YG.good(); targets.splice(i, 1); hud(); return;
      }
    }
    combo = 0;
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    tap(mx, my);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
