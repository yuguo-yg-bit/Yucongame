(function () {
  'use strict';
  var ID = 'diamond-dash';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var LANES = 3, laneX = [220, 400, 580], lane = 1, score = 0, lives = 3, running = false, raf, last, spawnT = 0, elapsed = 0, speed = 320;
  var objects = [];

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; lane = 1; objects = []; spawnT = 0; elapsed = 0; speed = 320;
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '跑出 ' + Math.floor(elapsed) + ' 秒，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function move(d) { lane = Math.max(0, Math.min(LANES - 1, lane + d)); YG.click(); }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt; speed = 320 + elapsed * 3;
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(.35, .8 - elapsed * .004);
      var l = YG.randInt(LANES), gem = Math.random() < .55;
      objects.push({ lane: l, y: -30, gem: gem });
    }
    for (var i = objects.length - 1; i >= 0; i--) {
      var o = objects[i]; o.y += speed * dt;
      if (o.y > 410 && o.y < 470 && o.lane === lane) {
        if (o.gem) { score += 25; YG.good(); }
        else { lives--; YG.bad(); if (lives <= 0) { objects.splice(i, 1); end('撞上障碍！'); return; } }
        objects.splice(i, 1); hud(); continue;
      }
      if (o.y > H + 30) objects.splice(i, 1);
    }
    score += dt * 8; hud();
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    for (var l = 0; l < LANES; l++) {
      c.fillStyle = l === lane ? '#163a26' : '#10291a';
      c.fillRect(laneX[l] - 80, 0, 160, H);
    }
    c.strokeStyle = 'rgba(74,222,128,.25)'; c.lineWidth = 2;
    for (var s = 0; s < 20; s++) { var yy = (s * 40 + elapsed * speed * .5) % H; c.beginPath(); c.moveTo(140, yy); c.lineTo(660, yy); c.stroke(); }
    objects.forEach(function (o) {
      c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText(o.gem ? '💎' : '🪨', laneX[o.lane], o.y + 8);
    });
    c.fillStyle = '#a3e635'; c.font = '40px sans-serif'; c.textAlign = 'center'; c.fillText('🏃', laneX[lane], 430);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 得分 ' + Math.floor(score), 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { move(-1); e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { move(1); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    if (mx < W / 2) move(-1); else move(1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
