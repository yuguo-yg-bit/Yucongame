(function () {
  const cv = document.getElementById('gameCanvas');
  const ctx = cv.getContext('2d');
  const W = 400, H = 600, LANES = 4, LW = W / LANES;
  const ROW_H = 76, TILE_H = 70;
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const comboEl = document.getElementById('combo');
  const overlay = document.getElementById('overlay');
  const ovTitle = document.getElementById('ovTitle');
  const ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');

  let state = 'ready', rows = [], particles = [], score = 0, combo = 0, last = 0, raf = 0;

  function reset() {
    rows = []; particles = []; score = 0; combo = 0;
    for (let i = 0; i < 10; i++) rows.push({ lane: YG.randInt(LANES), y: -i * ROW_H, hit: false });
    updateHud();
    draw();
  }

  function updateHud() {
    scoreEl.textContent = score; comboEl.textContent = combo; bestEl.textContent = YG.best('piano');
  }

  function speed() { return Math.min(980, 200 + score * 9); }

  function addRows() {
    while (rows.length < 14 || rows[rows.length - 1].y > -ROW_H * 2) {
      rows.push({ lane: YG.randInt(LANES), y: rows[rows.length - 1].y - ROW_H, hit: false });
    }
  }

  function burst(lane) {
    const x = lane * LW + LW / 2, y = H - 92;
    for (let i = 0; i < 12; i++) particles.push({
      x: x, y: y, vx: (Math.random() - .5) * 240, vy: -Math.random() * 190 - 40,
      life: .6, color: i % 3 === 0 ? '#f4c95d' : '#a3e635'
    });
  }

  function gameOver() {
    state = 'over';
    const isBest = YG.best('piano', score);
    YG.bad();
    ovTitle.textContent = '演奏结束';
    ovText.textContent = '得分 ' + score + '，最高连击 ' + combo + (isBest ? ' 🎉 新纪录！' : '') + '。再来一次？';
    startBtn.textContent = '再玩一次';
    overlay.classList.remove('hidden');
    updateHud();
  }

  function hit(lane) {
    if (state !== 'playing') return;
    let target = null;
    for (const row of rows) {
      if (row.hit || row.lane !== lane) continue;
      if (row.y + TILE_H >= H - 155 && row.y <= H - 25) {
        if (!target || row.y > target.y) target = row;
      }
    }
    if (!target) { gameOver(); return; }
    target.hit = true;
    rows = rows.filter(r => r !== target);
    score++; combo++;
    YG.note(lane + (score % 5) * 2);
    burst(lane);
    updateHud();
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.05, (ts - last) / 1000 || 0);
    last = ts;
    const v = speed();
    for (const row of rows) row.y += v * dt;
    for (const row of rows.slice()) {
      if (!row.hit && row.y > H - 22) { gameOver(); break; }
      if (row.y > H) rows = rows.filter(r => r !== row);
    }
    for (const p of particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 460 * dt; p.life -= dt; }
    particles = particles.filter(p => p.life > 0);
    addRows();
    draw();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < LANES; i++) {
      ctx.fillStyle = i % 2 ? '#0c2016' : '#0a1b12';
      ctx.fillRect(i * LW, 0, LW, H);
      ctx.strokeStyle = 'rgba(74,222,128,.14)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(i * LW, 0); ctx.lineTo(i * LW, H); ctx.stroke();
    }
    // 点击判定区
    const zoneY = H - 155;
    ctx.fillStyle = 'rgba(163,230,53,.055)'; ctx.fillRect(0, zoneY, W, 135);
    ctx.strokeStyle = 'rgba(163,230,53,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, zoneY); ctx.lineTo(W, zoneY); ctx.stroke();

    for (const row of rows) {
      if (row.y > H || row.y + TILE_H < 0) continue;
      const x = row.lane * LW + 5, y = row.y;
      const g = ctx.createLinearGradient(x, y, x + LW - 10, y + TILE_H);
      g.addColorStop(0, '#a3e635'); g.addColorStop(1, '#16a34a');
      ctx.fillStyle = g; roundRect(x, y, LW - 10, TILE_H, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; roundRect(x + 8, y + 8, LW - 26, 12, 5); ctx.fill();
    }
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / .6); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(233,247,239,.55)'; ctx.font = '600 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('D       F       J       K', W / 2, H - 10);
  }

  function start() {
    reset(); state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始演奏';
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', start);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; pauseBtn.textContent = '▶ 继续'; ovTitle.textContent = '已暂停'; ovText.textContent = '点击继续回到演奏。'; startBtn.textContent = '继续演奏'; overlay.classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; last = performance.now(); pauseBtn.textContent = '⏸ 暂停'; overlay.classList.add('hidden'); }
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });

  cv.addEventListener('pointerdown', e => {
    const rect = cv.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * W;
    hit(Math.max(0, Math.min(LANES - 1, Math.floor(x / LW))));
  });
  const keyLane = { d: 0, f: 1, j: 2, k: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
  document.addEventListener('keydown', e => {
    if (e.key === ' ' && (state === 'ready' || state === 'over')) { e.preventDefault(); start(); return; }
    const lane = keyLane[e.key.toLowerCase()];
    if (lane !== undefined) hit(lane);
  });

  reset(); raf = requestAnimationFrame(loop);
})();
