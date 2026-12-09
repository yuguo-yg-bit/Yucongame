(function () {
  'use strict';
  var ID = 'ring-toss';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var aimX = W / 2, rings = 10, score = 0, combo = 0, running = false, raf, last;
  var bottles = [], flying = null, spawnT = 0;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = rings; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; rings = 10; combo = 0; aimX = W / 2; flying = null; spawnT = 0; bottles = [];
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function toss() {
    if (!running || rings <= 0 || flying) return;
    flying = { x: aimX, y: 70 }; rings--; YG.tone(520, .08, 'triangle', .05); hud();
  }
  function end() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '套圈结束';
    $('ovText').textContent = '10 个圈，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = 1.1;
      var n = 1 + Math.floor((10 - rings) / 4); if (n > 3) n = 3;
      var bx = 90 + Math.random() * (W - 180);
      bottles.push({ x: bx, dir: Math.random() < .5 ? -1 : 1, sp: 70 + Math.random() * 80 });
    }
    bottles.forEach(function (b) {
      b.x += b.dir * b.sp * dt;
      if (b.x < 60) { b.x = 60; b.dir = 1; }
      if (b.x > W - 60) { b.x = W - 60; b.dir = -1; }
    });
    if (flying) {
      flying.y += 460 * dt;
      if (flying.y >= 400) {
        var hit = null, best = 34;
        for (var i = 0; i < bottles.length; i++) { var d = Math.abs(flying.x - bottles[i].x); if (d < best) { best = d; hit = i; } }
        if (hit !== null) {
          score += 100 * (combo + 1); combo++; YG.good();
          bottles.splice(hit, 1);
        } else { combo = 0; YG.bad(); }
        flying = null; hud();
        if (rings <= 0) { setTimeout(end, 350); }
      }
    }
    if (rings <= 0 && !flying && bottles.length >= 0) {
      // 结束由上面的 setTimeout 处理
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#12301f'; c.fillRect(0, 60, W, H - 60);
    c.strokeStyle = 'rgba(74,222,128,.25)'; c.lineWidth = 1;
    for (var i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 90 + i * 48); c.lineTo(W, 90 + i * 48); c.stroke(); }
    bottles.forEach(function (b) {
      c.fillStyle = '#a3e635'; c.fillRect(b.x - 13, 360, 26, 58);
      c.fillStyle = '#22c55e'; c.fillRect(b.x - 7, 344, 14, 18);
      c.fillStyle = '#eafff2'; c.globalAlpha = .5; c.fillRect(b.x - 10, 370, 5, 36); c.globalAlpha = 1;
    });
    c.strokeStyle = '#a3e635'; c.setLineDash([6, 5]); c.lineWidth = 2;
    c.beginPath(); c.moveTo(aimX, 60); c.lineTo(aimX, 400); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f4c95d'; c.beginPath(); c.moveTo(aimX - 12, 54); c.lineTo(aimX + 12, 54); c.lineTo(aimX, 70); c.fill();
    if (flying) { c.strokeStyle = '#f4c95d'; c.lineWidth = 5; c.beginPath(); c.arc(flying.x, flying.y, 15, 0, Math.PI * 2); c.stroke(); }
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('连击 ×' + combo + ' · 剩余 ' + rings + ' 圈', 12, 28);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { aimX = Math.max(40, aimX - 26); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { aimX = Math.min(W - 40, aimX + 26); e.preventDefault(); }
    else if (k === ' ') { toss(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    aimX = Math.max(40, Math.min(W - 40, mx)); toss();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
