(function () {
  'use strict';
  var ID = 'balloon-defense';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('bdCanvas'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var COLORS = ['#ef4444', '#3b82f6', '#eab308', '#a855f7', '#22c55e'];
  var balloons = [], crossX = W / 2, crossY = H / 2, life = 3, score = 0, combo = 0;
  var lastPop = 0, timeLeft = 60, spawnT = 40, running = false, raf = 0, lastTs = 0, frame = 0;

  function hud() {
    $('score').textContent = score;
    $('extra').textContent = life;
    $('best').textContent = YG.best(ID) || '--';
    $('bdCombo').textContent = combo >= 2 ? ('🔥 连击 ×' + Math.min(5, combo + 1)) : '';
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function reset() {
    balloons = []; crossX = W / 2; crossY = H / 2; life = 3; score = 0; combo = 0;
    lastPop = 0; timeLeft = 60; spawnT = 30; frame = 0;
    hud();
  }

  function start() {
    reset(); running = true;
    $('overlay').classList.add('hidden');
    cancelAnimationFrame(raf);
    lastTs = 0;
    raf = requestAnimationFrame(loop);
  }

  function gameOver() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    var isNew = YG.best(ID, score);
    YG.bad();
    showOverlay('🎈 游戏结束', '本次得分 ' + score + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
  }

  function spawn() {
    var r = 14 + YG.randInt(9);
    balloons.push({
      x: r + YG.randInt(W - r * 2),
      y: H + r + 4,
      r: r,
      vy: -(0.9 + YG.randInt(12) / 10 + Math.min(1.6, score / 900)),
      color: COLORS[YG.randInt(COLORS.length)],
      wave: YG.randInt(100)
    });
  }

  function pop(idx) {
    var b = balloons[idx];
    if (!b) return;
    var now = Date.now();
    combo = (now - lastPop < 1300) ? combo + 1 : 0;
    lastPop = now;
    score += 10 * Math.min(5, combo + 1);
    YG.tone(520 + combo * 60, .09, 'sine', .06);
    balloons.splice(idx, 1);
    hud();
  }

  function update(dt) {
    frame += dt;
    timeLeft -= dt / 60;
    if (timeLeft <= 0) { timeLeft = 0; gameOver(); return; }
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(16, 46 - Math.min(26, Math.floor(score / 140)));
      spawn();
      if (score > 500 && YG.randInt(3) === 0) spawn();
    }
    for (var i = balloons.length - 1; i >= 0; i--) {
      var b = balloons[i];
      b.y += b.vy * dt;
      b.x += Math.sin((frame + b.wave) / 26) * 0.5 * dt;
      if (b.y + b.r < -8) {
        balloons.splice(i, 1);
        life--; combo = 0; YG.bad(); hud();
        if (life <= 0) { gameOver(); return; }
      }
    }
  }

  function draw() {
    ctx.fillStyle = '#0a1710'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(34,197,94,.10)'); g.addColorStop(1, 'rgba(163,230,53,.02)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(74,222,128,.16)'; ctx.fillRect(0, H - 6, W, 6);

    for (var i = 0; i < balloons.length; i++) {
      var b = balloons[i];
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(b.x, b.y + b.r); ctx.quadraticCurveTo(b.x + 6, b.y + b.r + 12, b.x - 3, b.y + b.r + 22); ctx.stroke();
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * 0.86, b.r, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.ellipse(b.x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.16, b.r * 0.28, -0.5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.strokeStyle = 'var(--lime)'; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(crossX, crossY, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(crossX - 24, crossY); ctx.lineTo(crossX - 8, crossY);
    ctx.moveTo(crossX + 8, crossY); ctx.lineTo(crossX + 24, crossY);
    ctx.moveTo(crossX, crossY - 24); ctx.lineTo(crossX, crossY - 8);
    ctx.moveTo(crossX, crossY + 8); ctx.lineTo(crossX, crossY + 24);
    ctx.stroke();

    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('时间 ' + Math.ceil(timeLeft) + 's', 12, 22);
    ctx.textAlign = 'right';
    ctx.fillText('戳破 ' + score + ' 分', W - 12, 22);
  }

  function loop(ts) {
    if (!running) return;
    if (!lastTs) lastTs = ts;
    var dt = Math.min(40, ts - lastTs) / 16.67;
    lastTs = ts;
    update(dt);
    if (running) draw();
    if (running) raf = requestAnimationFrame(loop);
  }

  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    e.preventDefault();
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) * (W / rect.width);
    var y = (e.clientY - rect.top) * (H / rect.height);
    crossX = x; crossY = y;
    var best = -1, bd = 1e9;
    for (var i = 0; i < balloons.length; i++) {
      var d = Math.hypot(balloons[i].x - x, balloons[i].y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0 && bd < balloons[best].r + 14) pop(best);
    else YG.tone(120, .05, 'sine', .02);
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var step = 22;
    if (e.key === 'ArrowLeft') { crossX = Math.max(14, crossX - step); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { crossX = Math.min(W - 14, crossX + step); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { crossY = Math.max(14, crossY - step); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { crossY = Math.min(H - 14, crossY + step); e.preventDefault(); }
    else if (e.key === ' ') {
      var best = -1, bd = 1e9;
      for (var i = 0; i < balloons.length; i++) {
        var d = Math.hypot(balloons[i].x - crossX, balloons[i].y - crossY);
        if (d < bd) { bd = d; best = i; }
      }
      if (best >= 0 && bd < balloons[best].r + 16) pop(best);
      e.preventDefault();
    }
  });
  $('newBtn').addEventListener('click', start);

  reset(); draw();
  showOverlay('🎈 气球拦截', '点击/触摸气球戳破得分，连击越高倍率越高。气球飞出顶部扣生命，生命耗尽或 60 秒到即结束。', '开始', start);
})();
