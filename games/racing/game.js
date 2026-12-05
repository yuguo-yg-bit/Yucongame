(function () {
  'use strict';
  var ID = 'racing';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('raceCanvas'), ctx = cv.getContext('2d');
  var W = 360, H = 560, laneW = W / 3, playerY = H - 96;
  var player = { lane: 1 };
  var cars = [], dist = 0, speed = 160, running = false, raf = 0, last = 0, spawnT = 0, dash = 0;
  var CAR_COLORS = ['#f43f5e', '#3b82f6', '#a855f7', '#eab308', '#06b6d4'];

  function hud() {
    $('score').textContent = Math.floor(dist / 10);
    $('speed').textContent = Math.floor(speed);
    $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    cars = []; dist = 0; speed = 160; player.lane = 1; running = true; spawnT = 800;
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function end() {
    running = false;
    var s = Math.floor(dist / 10), isNew = YG.best(ID, s);
    $('ovTitle').textContent = '撞车了！';
    $('ovText').textContent = '行驶 ' + s + ' 米' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再跑一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function move(d) {
    var n = Math.max(0, Math.min(2, player.lane + d));
    if (n !== player.lane) { player.lane = n; YG.click(); }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      dist += speed * dt;
      speed = 160 + dist * .055;
      spawnT -= dt * 1000;
      if (spawnT <= 0) {
        var lane = YG.randInt(3);
        cars.push({ lane: lane, y: -95, color: CAR_COLORS[YG.randInt(CAR_COLORS.length)] });
        spawnT = Math.max(280, 900 - dist * .025);
      }
      for (var i = cars.length - 1; i >= 0; i--) {
        cars[i].y += speed * dt;
        if (cars[i].y > H + 100) { cars.splice(i, 1); continue; }
        if (cars[i].lane === player.lane && cars[i].y + 44 > playerY - 40 && cars[i].y - 44 < playerY + 40) { end(); return; }
      }
      dash = (dash + speed * dt * 2) % 60;
      hud();
    }
    draw();
  }
  function drawCar(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(x - w / 2 + 5, y - h / 2 + 12, w - 10, 12);
    ctx.fillStyle = 'rgba(0,0,0,.45)';
    ctx.fillRect(x - w / 2 + 2, y - h / 2 + 4, 7, 8);
    ctx.fillRect(x + w / 2 - 9, y - h / 2 + 4, 7, 8);
  }
  function draw() {
    ctx.fillStyle = '#0a1510'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#101e17';
    ctx.fillRect(laneW * .35, 0, laneW * 2.3, H);
    ctx.strokeStyle = 'rgba(163,230,53,.22)'; ctx.lineWidth = 2;
    for (var x = laneW; x < W; x += laneW) {
      ctx.beginPath();
      for (var y = -60 + dash; y < H; y += 60) { ctx.moveTo(x, y); ctx.lineTo(x, y + 26); }
      ctx.stroke();
    }
    for (var i = 0; i < cars.length; i++) drawCar((cars[i].lane + .5) * laneW, cars[i].y, 52, 88, cars[i].color);
    drawCar((player.lane + .5) * laneW, playerY, 46, 80, '#22c55e');
    ctx.fillStyle = 'rgba(163,230,53,.8)';
    ctx.fillRect((player.lane + .5) * laneW - 8, playerY + 36, 16, 6);
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { move(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { move(1); e.preventDefault(); }
  });
  var touchX = null;
  cv.addEventListener('pointerdown', function (e) { touchX = e.clientX; });
  cv.addEventListener('pointerup', function (e) {
    if (touchX === null) return;
    var dx = e.clientX - touchX; touchX = null;
    var r = cv.getBoundingClientRect();
    if (Math.abs(dx) < 12) dx = e.clientX - r.left - r.width / 2;
    move(dx < 0 ? -1 : 1);
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
