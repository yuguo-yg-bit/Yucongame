(function () {
  const LEVELS = {
    easy: { rows: 9, cols: 9, mines: 10 },
    mid: { rows: 16, cols: 16, mines: 40 },
    hard: { rows: 16, cols: 30, mines: 99 }
  };
  const boardEl = document.getElementById('mineBoard');
  const minesEl = document.getElementById('mines'), timeEl = document.getElementById('time'), bestEl = document.getElementById('best');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText'), ovIcon = document.getElementById('ovIcon');
  const flagBtn = document.getElementById('flagBtn');

  let level = 'easy', cells, grid, started, finished, flags, timer, seconds, flagMode = false;

  function bestKey() { return 'mine_' + level; }

  function bestTime() {
    try { return Number(localStorage.getItem('yuconfin_' + bestKey())) || 0; } catch (e) { return 0; }
  }

  function updateHud() {
    minesEl.textContent = LEVELS[level].mines - flags;
    timeEl.textContent = YG.fmtTime(seconds);
    const b = bestTime(); bestEl.textContent = b ? YG.fmtTime(b) : '--:--';
    flagBtn.textContent = '🚩 插旗模式：' + (flagMode ? '开' : '关');
    flagBtn.classList.toggle('on', flagMode);
  }

  function newGame() {
    const cfg = LEVELS[level];
    grid = Array.from({ length: cfg.rows }, () => Array.from({ length: cfg.cols }, () => ({ mine: false, revealed: false, flag: false, n: 0 })));
    cells = []; boardEl.innerHTML = ''; boardEl.style.gridTemplateColumns = 'repeat(' + cfg.cols + ', 30px)';
    for (let r = 0; r < cfg.rows; r++) {
      const row = [];
      for (let c = 0; c < cfg.cols; c++) {
        const d = document.createElement('div'); d.className = 'mcell';
        d.addEventListener('click', () => onCell(r, c, false));
        d.addEventListener('contextmenu', e => { e.preventDefault(); onCell(r, c, true); });
        boardEl.appendChild(d); row.push(d);
      }
      cells.push(row);
    }
    started = false; finished = false; flags = 0; seconds = 0;
    clearInterval(timer); timer = null;
    overlay.classList.add('hidden'); updateHud();
  }

  function neighbors(r, c) {
    const out = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < grid.length && cc >= 0 && cc < grid[0].length) out.push([rr, cc]);
    }
    return out;
  }

  function plant(safeR, safeC) {
    const cfg = LEVELS[level], total = cfg.rows * cfg.cols;
    const banned = new Set([[safeR, safeC].join(',')].concat(neighbors(safeR, safeC).map(p => p.join(','))));
    const pool = [];
    for (let r = 0; r < cfg.rows; r++) for (let c = 0; c < cfg.cols; c++) if (!banned.has(r + ',' + c)) pool.push([r, c]);
    YG.shuffle(pool);
    pool.slice(0, Math.min(cfg.mines, pool.length)).forEach(([r, c]) => { grid[r][c].mine = true; });
    for (let r = 0; r < cfg.rows; r++) for (let c = 0; c < cfg.cols; c++) {
      grid[r][c].n = neighbors(r, c).filter(([rr, cc]) => grid[rr][cc].mine).length;
    }
  }

  function startTimer() {
    if (started) return;
    started = true;
    timer = setInterval(() => { seconds++; updateHud(); }, 1000);
  }

  function onCell(r, c, isFlag) {
    if (finished) return;
    const cell = grid[r][c];
    if (isFlag || flagMode) {
      if (cell.revealed) return;
      cell.flag = !cell.flag; flags += cell.flag ? 1 : -1; YG.click(); updateHud();
      renderCell(r, c);
      return;
    }
    if (cell.flag || cell.revealed) return;
    if (!started) { plant(r, c); startTimer(); }
    if (cell.mine) { cell.revealed = true; YG.bad(); finish(false, r, c); return; }
    reveal(r, c);
    updateHud();
    checkWin();
  }

  function reveal(r, c) {
    const stack = [[r, c]];
    while (stack.length) {
      const [rr, cc] = stack.pop();
      const cell = grid[rr][cc];
      if (cell.revealed || cell.flag || cell.mine) continue;
      cell.revealed = true; renderCell(rr, cc);
      if (cell.n === 0) neighbors(rr, cc).forEach(([nr, nc]) => { if (!grid[nr][nc].revealed) stack.push([nr, nc]); });
    }
  }

  function renderCell(r, c) {
    const cell = grid[r][c], el = cells[r][c];
    el.className = 'mcell' + (cell.revealed ? ' revealed' : '') + (cell.flag ? ' flag' : '') + (cell.mine && cell.revealed ? ' mine' : '') + (cell.revealed && cell.n ? ' n' + cell.n : '');
    el.textContent = cell.flag ? '🚩' : cell.revealed ? (cell.mine ? '💣' : (cell.n || '')) : '';
  }

  function finish(won, hr, hc) {
    finished = true; clearInterval(timer);
    grid.forEach((row, r) => row.forEach((cell, c) => {
      if (cell.mine && !cell.flag) { cell.revealed = true; renderCell(r, c); }
      if (!won && r === hr && c === hc) cells[r][c].classList.add('boom');
    }));
    if (won) {
      const b = bestTime();
      const isNew = !b || seconds < b;
      if (isNew) { try { localStorage.setItem('yuconfin_' + bestKey(), String(seconds)); } catch (e) {} }
        if (window.YG_ACCOUNT) YG_ACCOUNT.reportSpeed('minesweeper', seconds);
      YG.good();
      ovIcon.textContent = '🎉'; ovTitle.textContent = '扫雷成功！';
      ovText.textContent = '用时 ' + YG.fmtTime(seconds) + (isNew ? ' 🎉 新纪录！' : '，最佳 ' + YG.fmtTime(b));
    } else {
      ovIcon.textContent = '💥'; ovTitle.textContent = '踩到雷了！';
      ovText.textContent = '坚持了 ' + YG.fmtTime(seconds) + '，再试一次吧。';
    }
    updateHud(); overlay.classList.remove('hidden');
  }

  function checkWin() {
    const allSafe = grid.every(row => row.every(cell => cell.mine || cell.revealed));
    if (allSafe) finish(true);
  }

  document.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.lvbtn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); level = b.dataset.lv; newGame();
  }));
  document.getElementById('newBtn').addEventListener('click', newGame);
  document.getElementById('ovAgain').addEventListener('click', newGame);
  flagBtn.addEventListener('click', () => { flagMode = !flagMode; updateHud(); });

  newGame();
})();
