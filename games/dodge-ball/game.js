/* 躲避球 · 左右闪避落下的球，撑得越久分越高 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'dodge-ball';
  var player = { x: W / 2, w: 46 }, balls = [], score = 0, hits = 0, elapsed = 0;
  var running = false, raf = 0, last = 0, spawnT = 0, keys = {};

  function hud() { $('score').textContent = score; $('extra').textContent = (elapsed / 1000).toFixed(1); $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; hits = 0; elapsed = 0; balls = []; spawnT = 300; player.x = W / 2; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '← → 闪避 · 被砸中三次就结束'; hud(); last = performance.now();
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '被砸中三次';
    $('ovText').textContent = '坚持 ' + (elapsed / 1000).toFixed(1) + 's · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function update(dt) {
    elapsed += dt * 1000;
    score = Math.floor(elapsed / 100);
    if (keys.ArrowLeft || keys.a) player.x -= 280 * dt;
    if (keys.ArrowRight || keys.d) player.x += 280 * dt;
    player.x = Math.max(player.w / 2 + 8, Math.min(W - player.w / 2 - 8, player.x));
    spawnT -= dt * 1000;
    if (spawnT <= 0) {
      spawnT = Math.max(180, 560 - elapsed / 100);
      balls.push({ x: 30 + Math.random() * (W - 60), y: -16, v: 190 + Math.random() * 140 + elapsed / 60, r: 12 + Math.random() * 6 });
      if (Math.random() < .3) balls.push({ x: 30 + Math.random() * (W - 60), y: -16, v: 190 + Math.random() * 140, r: 12 + Math.random() * 6 });
    }
    for (var i = balls.length - 1; i >= 0; i--) {
      var b = balls[i]; b.y += b.v * dt;
      if (b.y > H + 20) { balls.splice(i, 1); continue; }
      if (b.y > H - 74 && b.y < H - 34 && Math.abs(b.x - player.x) < player.w / 2 + b.r) {
        balls.splice(i, 1); hits++; YG.bad();
        if (hits >= 3) { end(); return; }
      }
    }
    hud();
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.045)'; for (var y = 0; y < H; y += 36) ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = '#0e2a1c'; ctx.fillRect(0, H - 34, W, 34);
    balls.forEach(function (b) {
      var grad = ctx.createRadialGradient(b.x - 4, b.y - 5, 2, b.x, b.y, b.r);
      grad.addColorStop(0, '#fca5a5'); grad.addColorStop(1, '#b91c1c');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1; ctx.stroke();
    });
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(player.x, H - 62, 17, 0, 7); ctx.fill();
    ctx.fillStyle = '#a3e635'; ctx.fillRect(player.x - 20, H - 48, 40, 12);
    ctx.fillStyle = '#04150d'; ctx.fillRect(player.x - 9, H - 66, 4, 4); ctx.fillRect(player.x + 5, H - 66, 4, 4);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f87171'; ctx.font = '15px sans-serif'; ctx.fillText('♥'.repeat(Math.max(0, 3 - hits)), W / 2, 30);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  document.addEventListener('keydown', function (e) { if (['ArrowLeft', 'ArrowRight', 'a', 'd'].indexOf(e.key) >= 0) { keys[e.key] = true; e.preventDefault(); } });
  document.addEventListener('keyup', function (e) { keys[e.key] = false; });
  $('ctrl').addEventListener('click', function (e) {
    var b = e.target.closest('[data-key]'); if (!b) return;
    var k = b.getAttribute('data-key'); if (k === 'a') return;
    keys[k] = true; setTimeout(function () { keys[k] = false; }, 300);
  });
  cv.addEventListener('pointermove', function (e) { if (!running) return; var r = cv.getBoundingClientRect(); player.x = (e.clientX - r.left) / r.width * W; });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
