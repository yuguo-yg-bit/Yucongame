(function () {
  const cv = document.getElementById('gameCanvas'), ctx = cv.getContext('2d');
  const W = 420, H = 560;
  const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best');
  const levelEl = document.getElementById('level'), livesEl = document.getElementById('lives');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn'), pauseBtn = document.getElementById('pauseBtn');

  const COLORS = ['#a3e635', '#4ade80', '#22c55e', '#0ea5e9', '#f4c95d'];
  let paddle, balls, bricks, powerups, score, level, lives, state, last, pendingLevel = false, keys = {};

  function makeBricks() {
    const cols = 10, rows = Math.min(7, 4 + level), m = 26;
    const bw = (W - m * 2) / cols, bh = 22;
    bricks = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      bricks.push({ x: m + c * bw, y: 58 + r * (bh + 6), w: bw - 4, h: bh, alive: true, color: COLORS[r % COLORS.length], hits: r < 2 && level > 2 ? 2 : 1 });
    }
  }

  function newBall() { return { x: paddle.x + paddle.w / 2, y: H - 46, vx: (Math.random() * 2 - 1) * 150, vy: -(210 + level * 18), r: 7, stuck: true }; }

  function reset(full) {
    paddle = { x: W / 2 - 45, w: 90, h: 12, y: H - 32 };
    balls = [newBall()]; powerups = [];
    if (full) { score = 0; level = 1; lives = 3; makeBricks(); }
    updateHud(); draw();
  }

  function updateHud() {
    scoreEl.textContent = score; bestEl.textContent = YG.best('breakout');
    levelEl.textContent = level; livesEl.textContent = lives;
  }

  function launch() { balls.forEach(b => { if (b.stuck) { b.stuck = false; b.vx = (Math.random() * 2 - 1) * 160 || 90; b.vy = -(220 + level * 18); } }); }

  function dropPower(x, y) {
    const types = ['wide', 'slow', 'multi'];
    powerups.push({ x: x, y: y, type: types[YG.randInt(types.length)], vy: 130 });
  }

  function applyPower(p) {
    if (p.type === 'wide') { paddle.w = Math.min(170, paddle.w + 40); YG.tone(520, .15, 'sine', .06); }
    else if (p.type === 'slow') { balls.forEach(b => { b.vx *= .7; b.vy *= .7; }); YG.tone(400, .15, 'sine', .06); }
    else {
      const src = balls[0];
      if (src) balls.push({ x: src.x, y: src.y, vx: -src.vx * 1.1 || -120, vy: src.vy, r: 7, stuck: false });
      YG.tone(700, .15, 'sine', .06);
    }
  }

  function hitBrick(b, br) {
    br.hits--;
    if (br.hits <= 0) {
      br.alive = false;
      score += 10 * level; YG.tone(420 + YG.randInt(300), .06, 'square', .035);
      if (Math.random() < .12) dropPower(br.x + br.w / 2, br.y);
    } else YG.click();
    b.vy *= -1; YG.best('breakout', score); updateHud();
  }

  function step(dt) {
    if (keys.left) paddle.x -= 380 * dt;
    if (keys.right) paddle.x += 380 * dt;
    paddle.x = Math.max(0, Math.min(W - paddle.w, paddle.x));

    powerups.forEach(p => p.y += p.vy * dt);
    powerups = powerups.filter(p => {
      if (p.y > paddle.y - 10 && p.y < paddle.y + paddle.h + 12 && p.x > paddle.x - 10 && p.x < paddle.x + paddle.w + 10) { applyPower(p); return false; }
      return p.y < H + 20;
    });

    balls.forEach(b => {
      if (b.stuck) { b.x = paddle.x + paddle.w / 2; b.y = paddle.y - b.r - 2; return; }
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx *= -1; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -1; }
      if (b.y < b.r) { b.y = b.r; b.vy *= -1; }
      if (b.vy > 0 && b.y + b.r >= paddle.y && b.y - b.r <= paddle.y + paddle.h && b.x >= paddle.x && b.x <= paddle.x + paddle.w) {
        b.y = paddle.y - b.r;
        const rel = (b.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        const sp = Math.min(520, Math.hypot(b.vx, b.vy) * 1.015);
        b.vx = rel * sp * .85; b.vy = -Math.sqrt(Math.max(100, sp * sp - b.vx * b.vx));
        YG.click();
      }
      for (const br of bricks) {
        if (!br.alive) continue;
        if (b.x + b.r > br.x && b.x - b.r < br.x + br.w && b.y + b.r > br.y && b.y - b.r < br.y + br.h) {
          const overlapX = Math.min(b.x + b.r - br.x, br.x + br.w - (b.x - b.r));
          const overlapY = Math.min(b.y + b.r - br.y, br.y + br.h - (b.y - b.r));
          if (overlapX < overlapY) b.vx *= -1; else b.vy *= -1;
          hitBrick(b, br); break;
        }
      }
    });
    balls = balls.filter(b => b.y - b.r < H + 10);
    if (!balls.length) {
      lives--; updateHud(); YG.bad();
      if (lives <= 0) { gameOver(); return; }
      paddle.w = 90; balls = [newBall()];
    }
    if (bricks.every(b => !b.alive)) {
      level++; score += 100 * level; YG.good(); updateHud();
      pendingLevel = true;
      ovTitle.textContent = '第 ' + level + ' 关！'; ovText.textContent = '砖块清空，速度提升。继续加油！';
      startBtn.textContent = '继续游戏'; overlay.classList.remove('hidden'); state = 'paused';
    }
  }

  function draw() {
    ctx.fillStyle = '#08140e'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(74,222,128,.05)';
    for (let x = 0; x < W; x += 42) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    bricks.forEach(br => {
      if (!br.alive) return;
      ctx.fillStyle = br.color; ctx.globalAlpha = br.hits > 1 ? 1 : .82;
      ctx.fillRect(br.x, br.y, br.w, br.h);
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(br.x, br.y, br.w, 3);
      ctx.globalAlpha = 1;
    });
    powerups.forEach(p => {
      ctx.fillStyle = p.type === 'wide' ? '#a3e635' : p.type === 'slow' ? '#22d3ee' : '#f4c95d';
      ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#04150d'; ctx.font = 'bold 11px Arial'; ctx.textAlign = 'center';
      ctx.fillText(p.type === 'wide' ? 'W' : p.type === 'slow' ? 'S' : 'M', p.x, p.y + 4);
    });
    const pg = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x, paddle.y + paddle.h);
    pg.addColorStop(0, '#a3e635'); pg.addColorStop(1, '#16a34a');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 6); ctx.fill();
    balls.forEach(b => {
      ctx.fillStyle = '#fff6cf'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(244,201,93,.35)'; ctx.beginPath(); ctx.arc(b.x - 2, b.y - 2, b.r + 4, 0, 7); ctx.fill();
    });
    if (state === 'playing' && balls.every(b => b.stuck)) {
      ctx.fillStyle = 'rgba(233,247,239,.55)'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('点击画面 / 按空格 发球', W / 2, H - 70);
    }
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts;
    step(dt); draw();
  }

  function gameOver() {
    state = 'over'; YG.bad();
    const rec = YG.best('breakout', score);
    ovTitle.textContent = '游戏结束';
    ovText.textContent = '得分 ' + score + '，到达第 ' + level + ' 关' + (rec ? ' 🎉 新纪录！' : '') + '。';
    startBtn.textContent = '再玩一次'; overlay.classList.remove('hidden'); updateHud();
  }

  function start() {
    if (state === 'ready' || state === 'over') { reset(true); pendingLevel = false; }
    else if (pendingLevel) { makeBricks(); reset(false); pendingLevel = false; }
    else { reset(false); }
    state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始游戏'; launch();
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', () => { reset(true); pendingLevel = false; state = 'ready'; ovTitle.textContent = '准备开球'; ovText.textContent = '鼠标 / 手指拖动挡板，← → 也可移动。'; startBtn.textContent = '开始游戏'; overlay.classList.remove('hidden'); });
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; pauseBtn.textContent = '▶ 继续'; ovTitle.textContent = '已暂停'; ovText.textContent = '点击继续回到游戏。'; startBtn.textContent = '继续游戏'; overlay.classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; last = performance.now(); pauseBtn.textContent = '⏸ 暂停'; overlay.classList.add('hidden'); }
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });
  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W;
    paddle.x = Math.max(0, Math.min(W - paddle.w, x - paddle.w / 2));
  });
  cv.addEventListener('pointerdown', e => { e.preventDefault(); if (state === 'playing') launch(); });
  document.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = true;
    if (k === 'arrowright' || k === 'd') keys.right = true;
    if (k === ' ') { e.preventDefault(); if (state === 'ready' || state === 'over') start(); else launch(); }
  });
  document.addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });

  reset(true); state = 'ready'; requestAnimationFrame(loop);
})();
