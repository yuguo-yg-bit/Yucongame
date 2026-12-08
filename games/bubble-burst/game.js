(function () {
  'use strict';
  var ID = 'bubble-burst';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var COL = ['#f87171', '#fb923c', '#facc15', '#a3e635', '#38bdf8', '#c4b5fd'];
  var score, time, running, raf, last, bestAtStart, bubbles, combo, spawnT, cur, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.max(0, Math.ceil(time));
  }
  function spawn() { bubbles.push({ x: 30 + Math.random() * (W - 60), y: H + 24, r: 14 + Math.random() * 15, vy: 45 + Math.random() * 55, c: COL[YG.randInt(COL.length)] }); }
  function popAt(x, y) {
    if (!running) return;
    for (var i = bubbles.length - 1; i >= 0; i--) {
      var b = bubbles[i];
      if (Math.hypot(x - b.x, y - b.y) < b.r + 7) {
        combo++; score += 10 * Math.min(5, combo); bubbles.splice(i, 1); YG.good(); hud(); return;
      }
    }
    combo = 0; YG.bad(); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; time = 30; combo = 0; running = true;
    bubbles = []; spawnT = 0; cur = { x: W / 2, y: H / 2 }; keys = {};
    hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    time -= dt; if (time <= 0) { finish('30 秒结束。'); return; }
    if (keys.left) cur.x -= 300 * dt; if (keys.right) cur.x += 300 * dt;
    if (keys.up) cur.y -= 300 * dt; if (keys.down) cur.y += 300 * dt;
    cur.x = Math.max(10, Math.min(W - 10, cur.x)); cur.y = Math.max(10, Math.min(H - 10, cur.y));
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = .3 + Math.random() * .3; }
    bubbles.forEach(function (b) { b.y -= b.vy * dt; });
    bubbles = bubbles.filter(function (b) { return b.y > -30; });
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.09)';
    for (var i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, i * 60); c.lineTo(W, i * 60); c.stroke(); }
    bubbles.forEach(function (b) {
      c.fillStyle = b.c; c.globalAlpha = .82; c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(b.x - b.r / 3, b.y - b.r / 3, b.r / 5, 0, Math.PI * 2); c.fill();
    });
    c.strokeStyle = '#a3e635'; c.lineWidth = 2;
    c.beginPath(); c.arc(cur.x, cur.y, 13, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(cur.x - 20, cur.y); c.lineTo(cur.x - 8, cur.y); c.moveTo(cur.x + 8, cur.y); c.lineTo(cur.x + 20, cur.y);
    c.moveTo(cur.x, cur.y - 20); c.lineTo(cur.x, cur.y - 8); c.moveTo(cur.x, cur.y + 8); c.lineTo(cur.x, cur.y + 20); c.stroke();
    c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left';
    c.fillText('连击 ×' + Math.min(5, Math.max(1, combo)), 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === 'arrowup' || k === 'w') { keys.up = true; e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { keys.down = true; e.preventDefault(); }
    else if (k === ' ') { popAt(cur.x, cur.y); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
    else if (k === 'arrowup' || k === 'w') keys.up = false;
    else if (k === 'arrowdown' || k === 's') keys.down = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(); popAt((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); e.preventDefault();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; time = 30; combo = 0; bubbles = []; cur = { x: W / 2, y: H / 2 }; hud(); draw();
})();