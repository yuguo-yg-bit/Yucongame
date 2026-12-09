(function () {
  'use strict';
  var ID = 'star-ladder';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var PW = 46, playerX = W / 2, playerY, vy, score = 0, stars = 0, running = false, raf, last, camY = 0, keys = {};
  var plats = [], particles = [], scrollY = 0, highest = 0;

  function makePlat(x, y) { return { x: x, y: y, w: 70 + Math.random() * 40, star: Math.random() < .45 }; }
  function init() {
    plats = []; for (var i = 0; i < 14; i++) plats.push(makePlat(Math.random() * (W - 120), H - 40 - i * 62));
    playerX = W / 2; playerY = H - 90; vy = -12; camY = 0; scrollY = 0; highest = 0; score = 0; stars = 0;
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = stars; $('best').textContent = YG.best(ID) || '--'; }
  function start() { init(); running = true; $('overlay').classList.add('hidden'); hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '摘星 ' + stars + ' 颗，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    var move = 0; if (keys.left) move = -1; if (keys.right) move = 1;
    playerX += move * 320 * dt;
    if (playerX < PW / 2) playerX = W - PW / 2; if (playerX > W - PW / 2) playerX = PW / 2;
    vy += 26 * dt; playerY += vy * dt * 60;
    var sy = playerY + camY;
    if (vy > 0) {
      for (var i = 0; i < plats.length; i++) {
        var p = plats[i], pyScreen = p.y + camY;
        if (playerX + PW / 2 > p.x && playerX - PW / 2 < p.x + p.w && sy >= pyScreen && sy <= pyScreen + 16) {
          vy = -12.5; playerY = pyScreen - 4 - camY; YG.click();
          if (p.star) { p.star = false; stars++; score += 50; YG.good(); hud(); }
          break;
        }
      }
    }
    var targetCam = H * .45 - playerY;
    if (targetCam > camY) camY += (targetCam - camY) * Math.min(1, dt * 8);
    var climbed = Math.max(0, Math.floor((H - playerY - camY) / 30));
    if (climbed > highest) { score += (climbed - highest) * 2; highest = climbed; hud(); }
    if (plats.length < 30) {
      var minY = Infinity; plats.forEach(function (p) { minY = Math.min(minY, p.y); });
      while (plats.length < 30) plats.push(makePlat(Math.random() * (W - 120), minY - 62));
    }
    for (var j = plats.length - 1; j >= 0; j--) if (plats[j].y + camY > H + 60) plats.splice(j, 1);
    if (playerY > H + 60) end('掉下去了！');
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(74,222,128,.05)';
    for (var g = 0; g < 12; g++) { var gy = ((g * 60 + camY * .3) % H + H) % H; c.fillRect(0, gy, W, 2); }
    plats.forEach(function (p) {
      var pyS = p.y + camY;
      if (pyS < -30 || pyS > H + 30) return;
      c.fillStyle = '#1e6b42'; c.fillRect(p.x, pyS, p.w, 14);
      c.fillStyle = '#a3e635'; c.fillRect(p.x, pyS, p.w, 4);
      if (p.star) { c.fillStyle = '#f4c95d'; c.font = '22px sans-serif'; c.textAlign = 'center'; c.fillText('⭐', p.x + p.w / 2, pyS - 4); }
    });
    var sy = playerY + camY;
    c.fillStyle = '#a3e635'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText('🦘', playerX, sy + 6);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('摘星 ' + stars + ' · 高度 ' + highest, 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    keys.left = mx < W / 2; keys.right = mx > W / 2;
  });
  cv.addEventListener('pointerup', function () { keys.left = false; keys.right = false; });
  cv.addEventListener('pointerleave', function () { keys.left = false; keys.right = false; });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  init(); hud(); draw();
})();
