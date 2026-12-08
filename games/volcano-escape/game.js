(function () {
  'use strict';
  var ID = 'volcano-escape';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, raf, last, bestAtStart, px, py, vy, onGround, platforms, lava, lavaV, maxHeight, keys = {}, jumpQueued;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = maxHeight;
  }
  function makePlatforms() {
    platforms = [];
    for (var i = 0; i < 14; i++) {
      var w = 90 + Math.random() * 70;
      platforms.push({ x: 30 + Math.random() * (W - w - 60), y: H - 40 - i * 52, w: w, used: false });
    }
    platforms[0].x = W / 2 - 70; platforms[0].w = 140;
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; keys = {}; jumpQueued = false;
    makePlatforms(); px = W / 2; py = H - 52; vy = 0; onGround = true;
    lava = H + 20; lavaV = 20; maxHeight = 0; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '被岩浆吞没';
    $('ovText').textContent = msg + '　得分 ' + score + '　最高 ' + maxHeight + ' 层' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function jump() { if (running) jumpQueued = true; }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.033, (now - last) / 1000); last = now;
    if (keys.left) px -= 260 * dt; if (keys.right) px += 260 * dt;
    px = Math.max(12, Math.min(W - 12, px));
    if (jumpQueued && onGround) { vy = -10.2; onGround = false; YG.click(); }
    jumpQueued = false;
    vy += 26 * dt; py += vy * dt;
    var oldY = py - vy * dt;
    if (vy > 0) {
      for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        if (py <= p.y && oldY >= p.y - 2 && px > p.x && px < p.x + p.w) {
          py = p.y; vy = 0; onGround = true;
          var h = Math.floor((H - 40 - p.y) / 52);
          if (h > maxHeight) { maxHeight = h; score += 25 + h * 5; YG.good(); hud(); }
          break;
        }
      }
    }
    lava -= lavaV * dt; lavaV += dt * 2.2;
    if (py > lava - 6) { finish('岩浆追上了你。'); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1a0d0a'); g.addColorStop(1, '#2a1208');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.03)';
    for (var i = 0; i < 20; i++) c.fillRect((i * 71) % W, 40 + (i * 37) % 300, 3, 3);
    platforms.forEach(function (p) {
      c.fillStyle = '#4a3b32'; c.fillRect(p.x, p.y, p.w, 14);
      c.fillStyle = '#6b5546'; c.fillRect(p.x, p.y, p.w, 4);
    });
    var lg = c.createLinearGradient(0, lava, 0, H);
    lg.addColorStop(0, '#fbbf24'); lg.addColorStop(.3, '#f97316'); lg.addColorStop(1, '#7f1d1d');
    c.fillStyle = lg; c.fillRect(0, lava, W, H - lava + 10);
    c.fillStyle = 'rgba(253,224,71,.9)'; c.fillRect(0, lava, W, 4);
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(px, py - 12, 10, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#86efac'; c.fillRect(px - 5, py - 2, 10, 4);
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('岩浆正在上涨，快往上跳！', 12, 24);
  }
  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right');
  $('mJump').addEventListener('click', function () { YG.click(); jump(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === ' ' || k === 'arrowup' || k === 'w') { jump(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; makePlatforms(); px = W / 2; py = H - 52; lava = H + 20; hud(); draw();
})();