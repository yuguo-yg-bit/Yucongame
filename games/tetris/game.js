(function () {
  const cv = document.getElementById('gameCanvas'), ctx = cv.getContext('2d');
  const nc = document.getElementById('nextCanvas'), nctx = nc.getContext('2d');
  const COLS = 10, ROWS = 20, CS = 30;
  const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best');
  const linesEl = document.getElementById('lines'), levelEl = document.getElementById('level');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn'), pauseBtn = document.getElementById('pauseBtn');

  const SHAPES = [
    { m: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]], c: '#22d3ee' },
    { m: [[1,1],[1,1]], c: '#f4c95d' },
    { m: [[0,1,0],[1,1,1],[0,0,0]], c: '#c084fc' },
    { m: [[0,1,1],[1,1,0],[0,0,0]], c: '#4ade80' },
    { m: [[1,1,0],[0,1,1],[0,0,0]], c: '#fb7185' },
    { m: [[1,0,0],[1,1,1],[0,0,0]], c: '#60a5fa' },
    { m: [[0,0,1],[1,1,1],[0,0,0]], c: '#fb923c' }
  ];
  let board, cur, next, score, lines, level, state, acc, last;

  function emptyBoard() { return Array.from({ length: ROWS }, () => Array(COLS).fill(null)); }
  function rot(m, dir) {
    const n = m.length, out = Array.from({ length: n }, () => Array(n).fill(0));
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (dir > 0) out[c][n - 1 - r] = m[r][c];
      else out[n - 1 - c][r] = m[r][c];
    }
    return out;
  }
  function makePiece(idx) { const s = SHAPES[idx]; return { m: s.m.map(r => r.slice()), c: s.c, idx: idx }; }

  function collides(p, dx, dy, m) {
    m = m || p.m;
    for (let r = 0; r < m.length; r++) for (let c = 0; c < m[r].length; c++) {
      if (!m[r][c]) continue;
      const x = p.x + c + dx, y = p.y + r + dy;
      if (x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x])) return true;
    }
    return false;
  }

  function spawn() {
    cur = next || makePiece(YG.randInt(SHAPES.length));
    next = makePiece(YG.randInt(SHAPES.length));
    cur.x = 3; cur.y = -1;
    drawNext();
    if (collides(cur, 0, 0)) gameOver();
  }

  function updateHud() {
    scoreEl.textContent = score; linesEl.textContent = lines; levelEl.textContent = level;
    bestEl.textContent = YG.best('tetris');
  }

  function gravity() { return Math.max(90, 780 - (level - 1) * 65); }

  function lock() {
    for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
      if (!cur.m[r][c]) continue;
      const y = cur.y + r, x = cur.x + c;
      if (y < 0) { gameOver(); return; }
      board[y][x] = cur.c;
    }
    let cleared = 0;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r].every(Boolean)) { board.splice(r, 1); board.unshift(Array(COLS).fill(null)); cleared++; r++; }
    }
    if (cleared) {
      score += [0, 100, 300, 500, 800][cleared] * level;
      lines += cleared; level = Math.floor(lines / 10) + 1;
      YG.good();
    } else YG.click();
    YG.best('tetris', score); updateHud(); spawn();
  }

  function move(dx) { if (!collides(cur, dx, 0)) { cur.x += dx; draw(); } }
  function softDrop() { if (!collides(cur, 0, 1)) { cur.y++; score++; updateHud(); draw(); } else lock(); }
  function hardDrop() {
    let d = 0;
    while (!collides(cur, 0, 1)) { cur.y++; d++; }
    score += d * 2; updateHud(); lock(); draw();
  }
  function rotate(dir) {
    const m = rot(cur.m, dir);
    for (const k of [0, -1, 1, -2, 2]) {
      if (!collides(cur, k, 0, m)) { cur.x += k; cur.m = m; draw(); return; }
    }
  }

  function ghostY() { let y = cur.y; while (!collides({ x: cur.x, y: y + 1, m: cur.m }, 0, 0)) y++; return y; }

  function drawCell(c, x, y, color, alpha) {
    c.globalAlpha = alpha == null ? 1 : alpha;
    c.fillStyle = color; c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 1, y + 1, CS - 2, 4);
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 1, y + CS - 5, CS - 2, 4);
    c.globalAlpha = 1;
  }

  function draw() {
    ctx.fillStyle = '#08140e'; ctx.fillRect(0, 0, COLS * CS, ROWS * CS);
    ctx.strokeStyle = 'rgba(74,222,128,.06)';
    for (let x = 1; x < COLS; x++) { ctx.beginPath(); ctx.moveTo(x * CS, 0); ctx.lineTo(x * CS, ROWS * CS); ctx.stroke(); }
    for (let y = 1; y < ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * CS); ctx.lineTo(COLS * CS, y * CS); ctx.stroke(); }
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (board[r][c]) drawCell(ctx, c * CS, r * CS, board[r][c]);
    if (cur) {
      const gy = ghostY();
      for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
        if (!cur.m[r][c]) continue;
        const x = c * CS + cur.x * CS, y = r * CS + cur.y * CS;
        if (y >= 0) drawCell(ctx, x, y, cur.c);
        ctx.strokeStyle = cur.c; ctx.globalAlpha = .32; ctx.lineWidth = 2;
        ctx.strokeRect(c * CS + cur.x * CS + 2, r * CS + gy * CS + 2, CS - 4, CS - 4);
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawNext() {
    nctx.fillStyle = '#0a1b12'; nctx.fillRect(0, 0, nc.width, nc.height);
    if (!next) return;
    let minR = 9, maxR = -1, minC = 9, maxC = -1;
    next.m.forEach((row, r) => row.forEach((v, c) => { if (v) { minR = Math.min(minR, r); maxR = Math.max(maxR, r); minC = Math.min(minC, c); maxC = Math.max(maxC, c); } }));
    const w = (maxC - minC + 1) * CS, h = (maxR - minR + 1) * CS;
    const ox = (nc.width - w) / 2, oy = (nc.height - h) / 2;
    for (let r = minR; r <= maxR; r++) for (let c = minC; c <= maxC; c++) {
      if (next.m[r][c]) drawCell(nctx, ox + (c - minC) * CS, oy + (r - minR) * CS, next.c);
    }
  }

  function gameOver() {
    state = 'over'; YG.bad();
    const rec = YG.best('tetris', score);
    ovTitle.textContent = '游戏结束';
    ovText.textContent = '得分 ' + score + '，消除 ' + lines + ' 行' + (rec ? ' 🎉 新纪录！' : '') + '。';
    startBtn.textContent = '再玩一次'; overlay.classList.remove('hidden'); updateHud();
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.1, (ts - last) / 1000 || 0); last = ts; acc += dt * 1000;
    if (acc >= gravity()) { acc = 0; if (!collides(cur, 0, 1)) cur.y++; else lock(); draw(); }
  }

  function start() {
    board = emptyBoard(); score = 0; lines = 0; level = 1; acc = 0; next = null; state = 'playing';
    overlay.classList.add('hidden'); startBtn.textContent = '开始游戏';
    updateHud(); spawn(); draw(); last = performance.now();
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', start);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; pauseBtn.textContent = '▶ 继续'; ovTitle.textContent = '已暂停'; ovText.textContent = '点击继续回到游戏。'; startBtn.textContent = '继续游戏'; overlay.classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; last = performance.now(); pauseBtn.textContent = '⏸ 暂停'; overlay.classList.add('hidden'); }
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });
  document.addEventListener('keydown', e => {
    if (state !== 'playing') { if (e.key === ' ' && (state === 'ready' || state === 'over')) { e.preventDefault(); start(); } return; }
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { e.preventDefault(); move(-1); }
    else if (k === 'arrowright' || k === 'd') { e.preventDefault(); move(1); }
    else if (k === 'arrowdown' || k === 's') { e.preventDefault(); softDrop(); }
    else if (k === 'arrowup' || k === 'x' || k === 'w') { e.preventDefault(); rotate(1); }
    else if (k === 'z') { e.preventDefault(); rotate(-1); }
    else if (k === ' ') { e.preventDefault(); hardDrop(); }
    else if (k === 'p') pauseBtn.click();
  });

  board = emptyBoard(); updateHud(); draw();
  requestAnimationFrame(loop);
})();
