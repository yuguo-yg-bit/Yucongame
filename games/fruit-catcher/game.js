(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('fruitCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520, basket = { x: W / 2, y: H - 46, w: 74 }, items = [], score = 0, combo = 0, running = false, raf = 0, last = 0, spawnT = 0;
  var FRUITS = ['🍎', '🍌', '🍇', '🍓', '🍑', '🥝'];

  function updateHud() { $('score').textContent = score; $('combo').textContent = combo; $('best').textContent = YG.best('fruit_best') || '--'; }
  function spawn() {
    var bomb = Math.random() < .16;
    items.push({ x: 30 + Math.random() * (W - 60), y: -30, v: 120 + Math.random() * 110, r: 18, bomb: bomb, emoji: bomb ? '💣' : FRUITS[YG.randInt(FRUITS.length)] });
    spawnT = 380 + Math.random() * 360;
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      spawnT -= dt * 1000; if (spawnT <= 0) spawn();
      for (var i = items.length - 1; i >= 0; i--) {
        var it = items[i]; it.y += it.v * dt;
        if (it.y > basket.y - 14 && it.y < basket.y + 18 && Math.abs(it.x - basket.x) < basket.w / 2 + 8) {
          if (it.bomb) { combo = 0; score = Math.max(0, score - 30); YG.bad(); }
          else { combo++; score += 10 + Math.min(30, combo * 2); YG.good(); }
          items.splice(i, 1); updateHud(); continue;
        }
        if (it.y > H + 30) { items.splice(i, 1); if (!it.bomb) { combo = 0; updateHud(); } }
      }
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.06)';
    for (var y = 0; y < H; y += 40) ctx.fillRect(0, y, W, 1);
    ctx.font = '30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (var i = 0; i < items.length; i++) ctx.fillText(items[i].emoji, items[i].x, items[i].y);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.moveTo(basket.x - basket.w / 2, basket.y); ctx.lineTo(basket.x + basket.w / 2, basket.y);
    ctx.lineTo(basket.x + basket.w / 2 - 10, basket.y + 24); ctx.lineTo(basket.x - basket.w / 2 + 10, basket.y + 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a3e635'; ctx.fillRect(basket.x - basket.w / 2, basket.y - 3, basket.w, 5);
  }
  function end() {
    running = false;
    var isNew = YG.best('fruit_best', score);
    $('ovTitle').textContent = '游戏结束';
    $('ovText').textContent = '得分 ' + score + '，最高连击已记录' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); updateHud();
  }
  function start() {
    score = 0; combo = 0; items = []; spawnT = 300; running = true;
    $('overlay').classList.add('hidden'); updateHud(); last = performance.now();
    clearTimeout(window._fruitEnd);
    window._fruitEnd = setTimeout(end, 45000);
  }
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(); basket.x = (e.clientX - r.left) / r.width * W;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') basket.x = Math.max(basket.w / 2, basket.x - 30);
    if (e.key === 'ArrowRight') basket.x = Math.min(W - basket.w / 2, basket.x + 30);
  });
  document.querySelectorAll('.dpad').forEach(function (b) {
    b.addEventListener('click', function () {
      basket.x += b.dataset.dir === 'left' ? -34 : 34;
      basket.x = Math.max(basket.w / 2, Math.min(W - basket.w / 2, basket.x));
    });
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  updateHud(); raf = requestAnimationFrame(loop);
})();
