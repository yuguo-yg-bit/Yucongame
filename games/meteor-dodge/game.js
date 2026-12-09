(function () {
  'use strict';
  var ID = 'meteor-dodge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var sx = W / 2, sy = H / 2, SR = 16, score = 0, lives = 3, running = false, raf, last, spawnT = 0, elapsed = 0, keys = {};
  var meteors = [], stars = [];

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = lives; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; lives = 3; meteors = []; spawnT = 0; elapsed = 0; sx = W / 2; sy = H / 2; keys = {};
    stars = []; for (var i = 0; i < 40; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .5 });
    running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '存活 ' + Math.floor(elapsed) + ' 秒，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    var sp = 300;
    if (keys.up) sy -= sp * dt; if (keys.down) sy += sp * dt;
    if (keys.left) sx -= sp * dt; if (keys.right) sx += sp * dt;
    sx = Math.max(SR, Math.min(W - SR, sx)); sy = Math.max(SR, Math.min(H - SR, sy));
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(.2, .85 - elapsed * .008);
      var edge = YG.randInt(4), mx, my, vx, vy, speed = 140 + Math.random() * 120 + elapsed;
      if (edge === 0) { mx = Math.random() * W; my = -20; vx = (Math.random() - .5) * 60; vy = speed; }
      else if (edge === 1) { mx = W + 20; my = Math.random() * H; vx = -speed; vy = (Math.random() - .5) * 60; }
      else if (edge === 2) { mx = Math.random() * W; my = H + 20; vx = (Math.random() - .5) * 60; vy = -speed; }
      else { mx = -20; my = Math.random() * H; vx = speed; vy = (Math.random() - .5) * 60; }
      meteors.push({ x: mx, y: my, vx: vx, vy: vy, r: 12 + Math.random() * 12 });
    }
    for (var i = meteors.length - 1; i >= 0; i--) {
      var m = meteors[i]; m.x += m.vx * dt; m.y += m.vy * dt;
      if (Math.hypot(m.x - sx, m.y - sy) < m.r + SR - 3) {
        lives--; YG.bad(); meteors.splice(i, 1);
        if (lives <= 0) { end('飞船被击毁！'); return; }
        hud(); continue;
      }
      if (m.x < -40 || m.x > W + 40 || m.y < -40 || m.y > H + 40) meteors.splice(i, 1);
      else score += 0;
    }
    score += dt * 12; hud();
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#060b16'; c.fillRect(0, 0, W, H);
    stars.forEach(function (s) { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(s.x, s.y, s.r, s.r); });
    meteors.forEach(function (m) {
      c.fillStyle = '#9a6b4a'; c.beginPath(); c.arc(m.x, m.y, m.r, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ff7b3d'; c.beginPath(); c.arc(m.x - m.r * .3, m.y - m.r * .3, m.r * .3, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255,140,70,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x - m.vx * .12, m.y - m.vy * .12); c.stroke();
    });
    c.save(); c.translate(sx, sy);
    c.fillStyle = '#7dd3fc'; c.beginPath(); c.moveTo(0, -18); c.lineTo(13, 14); c.lineTo(0, 8); c.lineTo(-13, 14); c.closePath(); c.fill();
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(0, 0, 5, 0, Math.PI * 2); c.fill();
    c.restore();
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('生命 ' + lives + ' · 得分 ' + Math.floor(score), 12, 24);
  }
  function bindHold(id, key) {
    var el = $(id);
    el && el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el && el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { keys.up = true; e.preventDefault(); }
    if (k === 'arrowdown' || k === 's') { keys.down = true; e.preventDefault(); }
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') keys.up = false;
    if (k === 'arrowdown' || k === 's') keys.down = false;
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    if (mx > sx + 20) keys.right = true; else if (mx < sx - 20) keys.left = true;
    if (my > sy + 20) keys.down = true; else if (my < sy - 20) keys.up = true;
  });
  cv.addEventListener('pointerup', function () { keys = {}; });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
