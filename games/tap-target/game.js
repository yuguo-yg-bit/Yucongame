(function () {
  'use strict';
  var ID = 'tap-target';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, time, running, raf, last, bestAtStart, target, cur, combo, keys = {}, misses;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.max(0, Math.ceil(time));
  }
  function newTarget() {
    target = { x: 40 + Math.random() * (W - 80), y: 40 + Math.random() * (H - 80), r: 24 + Math.random() * 14, life: 1.6 + Math.random() * .8, max: 2.4 };
  }
  function fireAt(x, y) {
    if (!running || !target) return;
    var d = Math.hypot(x - target.x, y - target.y);
    if (d < target.r) {
      combo++; var base = d < target.r / 3 ? 30 : d < target.r * .66 ? 20 : 10;
      score += base + Math.min(10, combo * 2); YG.good(); newTarget(); hud();
    } else { combo = 0; misses++; YG.bad(); hud(); }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; time = 30; combo = 0; misses = 0; running = true;
    cur = { x: W / 2, y: H / 2 }; newTarget(); keys = {}; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = msg + '　得分 ' + score + '　落空 ' + misses + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    time -= dt; if (time <= 0) { finish('30 秒结束。'); return; }
    if (keys.left) cur.x -= 320 * dt; if (keys.right) cur.x += 320 * dt;
    if (keys.up) cur.y -= 320 * dt; if (keys.down) cur.y += 320 * dt;
    cur.x = Math.max(8, Math.min(W - 8, cur.x)); cur.y = Math.max(8, Math.min(H - 8, cur.y));
    target.life -= dt;
    if (target.life <= 0) { combo = 0; newTarget(); YG.bad(); }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    if (target) {
      var t = target, k = Math.max(0, t.life / t.max);
      c.fillStyle = 'rgba(244,201,93,.12)'; c.beginPath(); c.arc(t.x, t.y, t.r + 12, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#f4c95d'; c.lineWidth = 3; c.beginPath(); c.arc(t.x, t.y, t.r, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#f87171'; c.beginPath(); c.arc(t.x, t.y, t.r * .66, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.arc(t.x, t.y, t.r * .33, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#86efac'; c.lineWidth = 4; c.beginPath(); c.arc(t.x, t.y, t.r + 9, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke();
    }
    c.strokeStyle = '#a3e635'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(cur.x - 16, cur.y); c.lineTo(cur.x + 16, cur.y); c.moveTo(cur.x, cur.y - 16); c.lineTo(cur.x, cur.y + 16); c.stroke();
    c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('连击 ×' + Math.max(1, combo), 12, 24);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === 'arrowup' || k === 'w') { keys.up = true; e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { keys.down = true; e.preventDefault(); }
    else if (k === ' ') { fireAt(cur.x, cur.y); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
    else if (k === 'arrowup' || k === 'w') keys.up = false;
    else if (k === 'arrowdown' || k === 's') keys.down = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(); fireAt((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); e.preventDefault();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; time = 30; combo = 0; misses = 0; cur = { x: W / 2, y: H / 2 }; newTarget(); hud(); draw();
})();