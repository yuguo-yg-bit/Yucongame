(function () {
  'use strict';
  const cv = document.getElementById('gameCanvas');
  const ctx = cv.getContext('2d');
  const W = 400, H = 600, LANES = 4, LW = W / LANES;
  const HIT_TOP = H - 168, HIT_BOTTOM = H - 28;   // 宽容判定区
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const comboEl = document.getElementById('combo');
  const lifeEl = document.getElementById('life');
  const songLabel = document.getElementById('songLabel');
  const overlay = document.getElementById('overlay');
  const ovTitle = document.getElementById('ovTitle');
  const ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');

  // 三首内置曲目（频率 Hz），按块顺序依次奏响
  const SONGS = {
    twinkle: { name: '小星星', notes: [523.25,523.25,784,784,880,880,784,698.46,698.46,659.25,659.25,587.33,587.33,523.25] },
    ode:     { name: '欢乐颂', notes: [659.25,659.25,698.46,784,784,698.46,659.25,587.33,523.25,523.25,587.33,659.25,659.25,587.33,587.33] },
    canon:   { name: '卡农片段', notes: [493.88,587.33,739.99,987.77,880,739.99,880,987.77,659.25,830.61,987.77,830.61,659.25,587.33,493.88] }
  };
  let song = 'twinkle', S = SONGS[song];

  let state = 'ready', rows = [], particles = [], score = 0, combo = 0, lives = 3, noteIdx = 0;
  let last = 0, raf = 0, grace = 0, ac = null, flash = '', flashLife = 0;

  function audio() {
    try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; }
    catch (e) { return null; }
  }
  function playNote(freq, dur, vol) {
    if (!YG.sound) return;
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.value = freq;
    const t = a.currentTime;
    g.gain.setValueAtTime(vol == null ? .12 : vol, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + (dur || .3));
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + (dur || .3) + .02);
  }

  function reset() {
    rows = []; particles = []; score = 0; combo = 0; lives = 3; noteIdx = 0; grace = 0; flash = ''; flashLife = 0;
    let y = -40;
    for (let i = 0; i < 9; i++) { const t = makeRow(y); rows.push(t); y -= t.len + 26; }
    updateHud(); draw();
  }
  function makeRow(y) {
    const long = Math.random() < .3;
    const len = long ? 130 + Math.floor(Math.random() * 90) : 56 + Math.floor(Math.random() * 26);
    const freq = S.notes[noteIdx % S.notes.length]; noteIdx++;
    return { lane: YG.randInt(LANES), y: y, len: len, freq: freq, hit: false, done: false, held: false, long: long };
  }
  function addRows() {
    while (rows.length < 16) {
      const lastRow = rows[rows.length - 1];
      rows.push(makeRow(lastRow.y - lastRow.len - 26));
    }
  }

  function updateHud() {
    scoreEl.textContent = score; comboEl.textContent = combo; lifeEl.textContent = '♥'.repeat(lives) + '♡'.repeat(3 - lives);
    bestEl.textContent = YG.best('piano_' + song); songLabel.textContent = S.name;
  }

  function speed() { return Math.min(680, 220 + score * 5); }
  function burst(lane) {
    const x = lane * LW + LW / 2, y = HIT_BOTTOM;
    for (let i = 0; i < 10; i++) particles.push({ x, y, vx: (Math.random() - .5) * 200, vy: -Math.random() * 160 - 30, life: .55, color: i % 3 === 0 ? '#f4c95d' : '#a3e635' });
  }
  function loseLife(reason) {
    if (grace > 0) return;
    lives--; combo = 0; grace = .35; YG.bad();
    flash = reason === 'miss' ? '漏掉一个音符' : '点错啦'; flashLife = .8;
    if (lives <= 0) gameOver();
    else { ovTitle.textContent = reason === 'miss' ? '漏掉一个音符' : '点错啦'; ovText.textContent = '还剩 ' + lives + ' 次机会，继续！'; updateHud(); }
  }
  function gameOver() {
    state = 'over';
    const isBest = YG.best('piano_' + song, score);
    ovTitle.textContent = '演奏结束';
    ovText.textContent = '得分 ' + score + '（' + S.name + '），最高连击 ' + combo + (isBest ? ' 🎉 新纪录！' : '') + '。再来一次？';
    startBtn.textContent = '再玩一次'; overlay.classList.remove('hidden'); updateHud();
  }

  function hit(lane) {
    if (state !== 'playing') return;
    let target = null;
    for (const row of rows) {
      if (row.hit || row.lane !== lane) continue;
      // 块与判定区有交集即可命中（宽容）
      if (row.y < HIT_BOTTOM && row.y + row.len > HIT_TOP) {
        if (!target || row.y > target.y) target = row;
      }
    }
    if (!target) {
      // 空点只清空连击并给轻提示，不扣机会——避免误触就生气
      if (combo > 0) { combo = 0; updateHud(); }
      YG.click(); flash = '空点，继续～'; flashLife = .5;
      return;
    }
    target.hit = true;
    score += target.long ? 3 : 1; combo++;
    playNote(target.freq, target.long ? .55 : .3, .12);
    burst(lane); updateHud();
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    grace = Math.max(0, grace - dt);
    flashLife = Math.max(0, flashLife - dt);
    const v = speed();
    for (const row of rows) row.y += v * dt;
    for (const row of rows.slice()) {
      if (!row.hit && !row.done && row.y > H - 12) { row.done = true; loseLife('miss'); }
      if (row.y > H + 40) rows = rows.filter(r => r !== row);
    }
    for (const p of particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 460 * dt; p.life -= dt; }
    particles = particles.filter(p => p.life > 0);
    addRows(); draw();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < LANES; i++) {
      ctx.fillStyle = i % 2 ? '#0c2016' : '#0a1b12';
      ctx.fillRect(i * LW, 0, LW, H);
      ctx.strokeStyle = 'rgba(74,222,128,.14)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(i * LW, 0); ctx.lineTo(i * LW, H); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(163,230,53,.05)'; ctx.fillRect(0, HIT_TOP, W, HIT_BOTTOM - HIT_TOP);
    ctx.strokeStyle = 'rgba(163,230,53,.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, HIT_TOP); ctx.lineTo(W, HIT_TOP); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, HIT_BOTTOM); ctx.lineTo(W, HIT_BOTTOM); ctx.stroke();

    for (const row of rows) {
      if (row.hit || row.done || row.y > H || row.y + row.len < 0) continue;
      const x = row.lane * LW + 5, y = row.y, h = row.len;
      const g = ctx.createLinearGradient(x, y, x + LW - 10, y + h);
      if (row.long) { g.addColorStop(0, '#f4c95d'); g.addColorStop(1, '#b8860b'); }
      else { g.addColorStop(0, '#a3e635'); g.addColorStop(1, '#16a34a'); }
      ctx.fillStyle = g; roundRect(x, y, LW - 10, h, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.stroke();
      if (row.long) {
        ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('≡', x + (LW - 10) / 2, y + h / 2 + 4);
      }
    }
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / .55); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (flashLife > 0) {
      ctx.globalAlpha = Math.min(1, flashLife * 2);
      ctx.fillStyle = flash === '空点，继续～' ? 'rgba(163,230,53,.9)' : 'rgba(255,140,140,.95)';
      ctx.font = '800 22px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(flash, W / 2, HIT_TOP - 24);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = 'rgba(233,247,239,.55)'; ctx.font = '600 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('D       F       J       K', W / 2, H - 8);
  }

  function start() {
    reset(); state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始演奏'; playNote(S.notes[0], .25, .08);
  }

  document.querySelectorAll('.song-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      song = btn.dataset.song; S = SONGS[song];
      document.querySelectorAll('.song-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      updateHud();
      ovTitle.textContent = '准备演奏 · ' + S.name;
      ovText.textContent = '点击绿块（金色长块分更高），按曲目顺序奏出旋律。漏掉或点错只扣一次机会，共三次。';
    });
  });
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
