/* 钓鱼达人 · 放线等待咬钩，收线钓大鱼 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'fishing';
  var state = 'idle', score = 0, combo = 0, lineLen = 40, lineV = 0, catchObj = null, fishes = [], timeLeft = 45;
  var running = false, raf = 0, last = 0, holding = false, biteT = 0, msg = '';

  function hud() { $('score').textContent = score; $('extra').textContent = combo; $('best').textContent = YG.best(KEY) || '--'; }
  function spawnFish() {
    fishes = [];
    for (var i = 0; i < 4; i++) {
      var fish = i < 3;
      fishes.push({ x: 60 + Math.random() * (W - 120), y: 210 + Math.random() * 260, dir: Math.random() < .5 ? 1 : -1, fish: fish, boot: !fish, size: 18 + Math.random() * 16 });
    }
  }
  function start() {
    score = 0; combo = 0; timeLeft = 45; state = 'idle'; lineLen = 40; lineV = 0; catchObj = null;
    spawnFish(); msg = '按住放线，松开收线'; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '按住确定键放线 · 有鱼咬钩时松开收线'; hud(); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '收竿啦';
    $('ovText').textContent = '钓获得分 ' + score + '（最高连击 ' + combo + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再钓一次'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function press() {
    if (!running || state === 'result') return;
    holding = true;
    if (state === 'idle') { state = 'lowering'; msg = '放线中…'; }
  }
  function release() {
    if (!running || state === 'result') return;
    holding = false;
    if (state === 'hooked') {
      var c = catchObj;
      if (c.fish) { score += Math.round(c.size * 3) + combo * 5; combo++; YG.good(); msg = '🐟 钓到一条 ' + Math.round(c.size) + 'cm 的鱼！'; }
      else { score = Math.max(0, score - 40); combo = 0; YG.bad(); msg = '🥾 是只旧靴子…'; }
      catchObj = null; state = 'result'; hud();
      setTimeout(function () { if (running) { state = 'idle'; lineLen = 40; spawnFish(); } }, 900);
    } else if (state === 'lowering' || state === 'waiting') { state = 'raising'; msg = '收线中…'; }
  }
  function loop(ts) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    timeLeft -= dt; if (timeLeft <= 0) { end(); return; }
    if (state === 'lowering') {
      lineLen += 130 * dt;
      if (lineLen >= 330) { state = 'waiting'; biteT = 600 + Math.random() * 1800; msg = '等待鱼儿咬钩…'; }
    } else if (state === 'waiting') {
      biteT -= dt * 1000;
      if (biteT <= 0) {
        var pool = fishes.filter(function (f) { return Math.abs(f.x - W / 2) < 170 && f.y > 200; });
        var c = pool.length ? pool[YG.randInt(pool.length)] : fishes[YG.randInt(fishes.length)];
        catchObj = c; state = 'hooked'; msg = '咬钩了！立刻松开收线！'; YG.tone(1040, .12, 'square', .07);
      }
    } else if (state === 'raising') {
      lineLen -= 190 * dt; if (lineLen <= 40) { lineLen = 40; state = 'idle'; msg = '再试一次'; }
    }
    fishes.forEach(function (f) { f.x += f.dir * (f.fish ? 34 : 18) * dt; if (f.x < 40) f.dir = 1; if (f.x > W - 40) f.dir = -1; });
    draw();
  }
  function draw() {
    ctx.fillStyle = '#07130e'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0e3a52'; ctx.fillRect(0, 170, W, H - 170);
    ctx.fillStyle = 'rgba(163,230,53,.06)';
    for (var y = 190; y < H; y += 22) ctx.fillRect(0, y, W, 1);
    // 鱼
    fishes.forEach(function (f) {
      var hx = W / 2, hy = 40 + lineLen;
      if (state === 'hooked' && catchObj === f) return;
      ctx.save(); ctx.translate(f.x, f.y); ctx.scale(f.dir, 1);
      ctx.fillStyle = f.fish ? '#f4c95d' : '#64748b';
      if (f.fish) { ctx.beginPath(); ctx.ellipse(0, 0, f.size, f.size * .55, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-f.size, 0); ctx.lineTo(-f.size - 12, -9); ctx.lineTo(-f.size - 12, 9); ctx.fill(); ctx.fillStyle = '#04150d'; ctx.fillRect(f.size * .35, -5, 3, 3); }
      else { ctx.fillRect(-14, -8, 28, 16); ctx.fillRect(-10, -14, 20, 7); }
      ctx.restore();
    });
    // 钩子与线
    ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2, 40); ctx.lineTo(W / 2, 40 + lineLen); ctx.stroke();
    if (state === 'hooked' && catchObj) {
      ctx.save(); ctx.translate(W / 2, 40 + lineLen); ctx.scale(catchObj.dir, 1);
      ctx.fillStyle = catchObj.fish ? '#f4c95d' : '#64748b';
      ctx.beginPath(); ctx.ellipse(0, 0, catchObj.size, catchObj.size * .55, 0, 0, 7); ctx.fill();
      ctx.restore();
    } else { ctx.fillStyle = '#d1d5db'; ctx.beginPath(); ctx.arc(W / 2, 40 + lineLen, 4, 0, 7); ctx.fill(); }
    // 钓者
    ctx.fillStyle = '#22c55e'; ctx.fillRect(W / 2 - 18, 16, 36, 22);
    ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(W / 2, 14, 12, 0, 7); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = state === 'hooked' ? '#fde047' : '#a3e635'; ctx.font = 'bold 17px sans-serif';
    ctx.fillText(msg, W / 2, 136);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText('剩余 ' + Math.max(0, Math.ceil(timeLeft)) + 's', 14, 24);
  }
  document.addEventListener('keydown', function (e) { if (e.key === ' ') { if (!e.repeat) press(); e.preventDefault(); } });
  document.addEventListener('keyup', function (e) { if (e.key === ' ') release(); });
  $('ctrl').addEventListener('pointerdown', function (e) { var b = e.target.closest('[data-key="a"]'); if (b) press(); });
  document.addEventListener('pointerup', function () { if (holding) release(); });
  cv.addEventListener('pointerdown', press);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
