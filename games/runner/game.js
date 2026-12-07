(function () {
  'use strict';
  var ID = 'runner';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('rnCanvas'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height, GY = 268;
  var player, obstacles = [], coins = [], speed = 5, dist = 0, coinCount = 0, score = 0;
  var frame = 0, spawnT = 60, running = false, raf = 0;

  function hud() {
    $('score').textContent = score;
    $('extra').textContent = coinCount;
    $('best').textContent = YG.best(ID) || '--';
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function reset() {
    player = { x: 70, y: GY - 36, h: 36, vy: 0, jumping: false, slide: 0 };
    obstacles = []; coins = []; speed = 5; dist = 0; coinCount = 0; score = 0; frame = 0; spawnT = 60;
    hud();
  }

  function start() {
    reset();
    running = true;
    $('overlay').classList.add('hidden');
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function gameOver() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    var isNew = YG.best(ID, score);
    YG.bad();
    showOverlay('🏃 撞到了！', '本次得分 ' + score + '（金币 ' + coinCount + '）' + (isNew ? ' 🎉 新纪录！' : ''), '再跑一次', start);
  }

  function jump() {
    if (!running || player.jumping) return;
    player.vy = -11.5; player.jumping = true;
    YG.tone(560, .1, 'triangle', .05);
  }
  function slide() {
    if (!running || player.jumping) return;
    player.slide = 42;
  }

  function update() {
    frame++;
    speed = Math.min(11.5, 5 + frame * 0.0013);
    dist += speed / 12;
    score = Math.floor(dist) + coinCount * 50;
    hud();

    player.vy += 0.62;
    player.y += player.vy;
    var ph = player.slide > 0 ? 18 : 36;
    if (player.slide > 0) player.slide--;
    if (player.y + ph > GY) { player.y = GY - ph; player.vy = 0; player.jumping = false; }
    if (player.y < 20) { player.y = 20; player.vy = 0; }

    spawnT -= 1;
    if (spawnT <= 0) {
      spawnT = 52 + YG.randInt(48) - Math.min(22, Math.floor(frame / 900));
      if (spawnT < 22) spawnT = 22;
      var h = 22 + YG.randInt(26);
      obstacles.push({ x: W + 30, w: 16 + YG.randInt(18), h: h, tall: h > 38 });
      if (YG.randInt(10) < 7) coins.push({ x: W + 70 + YG.randInt(90), y: GY - 36 - YG.randInt(62), r: 9, taken: false });
    }

    var px = player.x + 16, py = player.y, pw = 22;
    for (var i = obstacles.length - 1; i >= 0; i--) {
      var o = obstacles[i];
      o.x -= speed;
      if (o.x + o.w < 0) { obstacles.splice(i, 1); continue; }
      if (px + pw > o.x + 3 && px < o.x + o.w - 3 && py + ph > GY - o.h + 4) gameOver();
    }
    for (var j = coins.length - 1; j >= 0; j--) {
      var c = coins[j];
      c.x -= speed;
      if (c.x < -20) { coins.splice(j, 1); continue; }
      if (!c.taken && Math.abs(c.x - (player.x + 18)) < 20 && Math.abs(c.y - (player.y + ph / 2)) < 24) {
        c.taken = true; coinCount++; score += 0; YG.good(); coins.splice(j, 1);
      }
    }
  }

  function draw() {
    ctx.fillStyle = '#0a1710'; ctx.fillRect(0, 0, W, H);
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(34,197,94,.06)'); grad.addColorStop(1, 'rgba(163,230,53,.02)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(120,220,160,.12)'; ctx.lineWidth = 1;
    for (var gx = (frame * speed) % 50; gx < W; gx += 50) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, GY); ctx.stroke(); }
    ctx.fillStyle = '#163d29'; ctx.fillRect(0, GY, W, H - GY);
    ctx.fillStyle = '#3fbf6b'; ctx.fillRect(0, GY, W, 3);

    for (var i = 0; i < obstacles.length; i++) {
      var o = obstacles[i];
      ctx.fillStyle = o.tall ? '#ef4444' : '#f87171';
      ctx.beginPath(); ctx.roundRect(o.x, GY - o.h, o.w, o.h, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(o.x + 3, GY - o.h + 3, o.w - 6, 2);
    }
    for (var j = 0; j < coins.length; j++) {
      var c = coins[j];
      ctx.fillStyle = '#f4c95d';
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3b0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('¥', c.x, c.y + 4);
    }

    var ph = player.slide > 0 ? 18 : 36;
    ctx.fillStyle = '#a3e635';
    ctx.beginPath(); ctx.roundRect(player.x, player.y, 26, ph, 7); ctx.fill();
    ctx.fillStyle = '#0b2a1b';
    ctx.fillRect(player.x + 15, player.y + 7, 5, 5);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(player.x + 2, player.y + ph - 7, 7, 6);
    ctx.fillRect(player.x + 17, player.y + ph - 7, 7, 6);
  }

  function loop() {
    if (!running) return;
    update();
    if (running) draw();
    if (running) raf = requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { jump(); e.preventDefault(); }
    else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { slide(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    e.preventDefault();
    var rect = cv.getBoundingClientRect();
    if (e.clientY - rect.top < rect.height * 0.6) jump(); else slide();
  });
  $('slideBtn').addEventListener('click', slide);
  $('newBtn').addEventListener('click', start);

  reset(); draw();
  showOverlay('🏃 极限酷跑', '按空格 / 上键 / 点击屏幕上部起跳，躲开红色障碍并收集金币。按 ↓ 或点击屏幕下部下滑。', '开始', start);
})();
