(function () {
  const cv = document.getElementById('gameCanvas'), ctx = cv.getContext('2d');
  const W = 360, H = 560, GROUND = 500, BIRD_X = 110, R = 14;
  const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn');

  let bird, pipes, score, state, spawnTimer, last, wing;

  function reset() {
    bird = { y: H / 2 - 50, vy: 0 };
    pipes = []; score = 0; spawnTimer = 1.2; wing = 0;
    updateHud(); draw();
  }

  function updateHud() { scoreEl.textContent = score; bestEl.textContent = YG.best('flappy'); }

  function flap() {
    if (state === 'ready' || state === 'over') { start(); return; }
    if (state !== 'playing') return;
    bird.vy = -440; wing = 1; YG.tone(520, .07, 'triangle', .05);
  }

  function gapSize() { return Math.max(125, 178 - score * 3); }

  function spawnPipe() {
    const gap = gapSize();
    const top = 55 + Math.random() * (GROUND - gap - 110);
    pipes.push({ x: W + 20, top: top, gap: gap, passed: false });
  }

  function die() {
    state = 'over'; YG.bad();
    const rec = YG.best('flappy', score);
    ovTitle.textContent = '撞上了！';
    ovText.textContent = '得分 ' + score + (rec ? ' 🎉 新纪录！' : '') + '。再来一次？';
    startBtn.textContent = '再玩一次'; overlay.classList.remove('hidden'); updateHud();
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    bird.vy = Math.min(520, bird.vy + 1500 * dt);
    bird.y += bird.vy * dt;
    wing = Math.max(0, wing - dt * 5);
    const v = 175 + score * 4;
    spawnTimer -= dt;
    if (spawnTimer <= 0) { spawnPipe(); spawnTimer = 1.75; }
    for (const p of pipes) p.x -= v * dt;
    pipes = pipes.filter(p => p.x > -90);

    if (bird.y + R > GROUND) { bird.y = GROUND - R; die(); }
    for (const p of pipes) {
      if (bird.x + R > p.x && bird.x - R < p.x + 70) {
        if (bird.y - R < p.top || bird.y + R > p.top + p.gap) { die(); break; }
      }
      if (!p.passed && p.x + 70 < bird.x) { p.passed = true; score++; YG.note(score); updateHud(); }
    }
    draw();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function draw() {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0a2a1c'); sky.addColorStop(.7, '#0b1b13'); sky.addColorStop(1, '#07120c');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.35)';
    for (let i = 0; i < 16; i++) {
      const x = (i * 97 + 30) % W, y = (i * 61 + 40) % 380;
      ctx.globalAlpha = .12 + (i % 3) * .05;
      ctx.beginPath(); ctx.arc(x, y, 1.5, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const p of pipes) {
      const g = ctx.createLinearGradient(p.x, 0, p.x + 70, 0);
      g.addColorStop(0, '#1c7a45'); g.addColorStop(.5, '#4ade80'); g.addColorStop(1, '#166534');
      ctx.fillStyle = g;
      roundRect(p.x - 4, 0, 78, p.top, 6); ctx.fill();
      roundRect(p.x - 4, p.top + p.gap, 78, GROUND - p.top - p.gap, 6); ctx.fill();
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(p.x - 7, p.top - 16, 84, 16);
      ctx.fillRect(p.x - 7, p.top + p.gap, 84, 16);
    }
    ctx.fillStyle = '#164e32'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#4ade80'; ctx.fillRect(0, GROUND, W, 5);
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    for (let x = 0; x < W; x += 28) ctx.fillRect(x + 6, GROUND + 14, 14, 6);

    ctx.save();
    ctx.translate(BIRD_X, bird.y);
    ctx.rotate(Math.max(-.5, Math.min(1.2, bird.vy / 500)));
    ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(0, 0, R + 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff3bd'; ctx.beginPath(); ctx.arc(3, -5, R - 5, 0, 7); ctx.fill();
    ctx.fillStyle = '#0b1b13'; ctx.beginPath(); ctx.arc(7, -4, 3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.moveTo(-9, 2 + wing * 5); ctx.lineTo(-20, -2 + wing * 8); ctx.lineTo(-9, -5 + wing * 4); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0b1b13'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(4, 6, 7, 4, .2, 0, 7); ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(233,247,239,.85)'; ctx.font = '800 42px Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(score), W / 2, 70);
    if (state === 'ready') {
      ctx.font = '600 14px sans-serif'; ctx.fillStyle = 'rgba(233,247,239,.6)';
      ctx.fillText('空格 / 点击起飞', W / 2, GROUND - 40);
    }
  }

  function start() {
    reset(); state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始游戏'; flap();
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', start);
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });
  cv.addEventListener('pointerdown', e => { e.preventDefault(); flap(); });
  document.addEventListener('keydown', e => {
    if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); flap(); }
  });

  reset(); requestAnimationFrame(loop);
})();
