(function () {
  const N = 4;
  const board = document.getElementById('board2048');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const movesEl = document.getElementById('moves');
  const overlay = document.getElementById('overlay');
  const ovTitle = document.getElementById('ovTitle');
  const ovText = document.getElementById('ovText');
  const ovIcon = document.getElementById('ovIcon');
  const ovContinue = document.getElementById('ovContinue');

  let grid, score, moves, uid, undoState, won, over;

  function cellPos(i) { return 'calc(var(--gap) + ' + i + ' * (var(--cell) + var(--gap)))'; }

  function buildBackground() {
    board.innerHTML = '';
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const d = document.createElement('div');
      d.className = 'cell-bg';
      d.style.left = cellPos(c); d.style.top = cellPos(r);
      board.appendChild(d);
    }
  }

  function makeTile(value, r, c, pop) {
    const el = document.createElement('div');
    el.className = 'tile' + (pop ? ' pop' : '');
    el.textContent = value;
    board.appendChild(el);
    return { id: ++uid, value: value, r: r, c: c, el: el, animated: !!pop };
  }

  function snapshot() {
    return grid.map(row => row.map(t => t ? t.value : 0));
  }

  function loadValues(values) {
    board.querySelectorAll('.tile').forEach(e => e.remove());
    grid = Array.from({ length: N }, () => Array(N).fill(null));
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      if (values[r][c]) grid[r][c] = makeTile(values[r][c], r, c, false);
    }
    render();
  }

  function render() {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const t = grid[r][c];
      if (!t) continue;
      t.el.style.left = cellPos(t.c); t.el.style.top = cellPos(t.r);
      t.el.textContent = t.value;
      t.el.className = 'tile v' + (t.value <= 2048 ? t.value : 'super') + ((t.justMerged || t.animated) ? ' pop' : '');
      t.justMerged = false; t.animated = false;
    }
    scoreEl.textContent = score;
    bestEl.textContent = YG.best('2048');
    movesEl.textContent = moves;
  }

  function emptyCells() {
    const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!grid[r][c]) out.push([r, c]);
    return out;
  }

  function spawn() {
    const free = emptyCells();
    if (!free.length) return;
    const [r, c] = free[YG.randInt(free.length)];
    grid[r][c] = makeTile(Math.random() < .9 ? 2 : 4, r, c, true);
  }

  function lineCoords(dir, i) {
    const line = [];
    for (let j = 0; j < N; j++) {
      let r, c;
      if (dir === 'left') { r = i; c = j; }
      else if (dir === 'right') { r = i; c = N - 1 - j; }
      else if (dir === 'up') { r = j; c = i; }
      else { r = N - 1 - j; c = i; }
      line.push([r, c]);
    }
    return line;
  }

  function move(dir) {
    if (over || !overlay.classList.contains('hidden')) return;
    const before = snapshot();
    const prevScore = score, prevMoves = moves;
    let gained = 0, changed = false;

    for (let i = 0; i < N; i++) {
      const line = lineCoords(dir, i);
      const tiles = line.map(([r, c]) => grid[r][c]).filter(Boolean);
      const out = [];
      for (let k = 0; k < tiles.length; k++) {
        const [tr, tc] = line[out.length];
        if (k + 1 < tiles.length && tiles[k].value === tiles[k + 1].value) {
          const a = tiles[k], b = tiles[k + 1];
          a.value *= 2; a.r = tr; a.c = tc; a.justMerged = true;
          b.el.remove();
          gained += a.value;
          out.push(a); k++;
        } else {
          tiles[k].r = tr; tiles[k].c = tc;
          out.push(tiles[k]);
        }
      }
      line.forEach(([r, c]) => { grid[r][c] = null; });
      out.forEach((t, idx) => { const [r, c] = line[idx]; t.r = r; t.c = c; grid[r][c] = t; });
    }

    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      if (before[r][c] !== (grid[r][c] ? grid[r][c].value : 0)) changed = true;
    }

    if (!changed) { render(); return; }
    undoState = { values: before, score: prevScore, moves: prevMoves };
    score += gained; moves++;
    if (gained) YG.good(); else YG.click();
    YG.best('2048', score);
    spawn();
    render();
    checkEnd();
  }

  function hasMoves() {
    if (emptyCells().length) return true;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const v = grid[r][c].value;
      if (c + 1 < N && grid[r][c + 1].value === v) return true;
      if (r + 1 < N && grid[r + 1][c].value === v) return true;
    }
    return false;
  }

  function checkEnd() {
    let max = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (grid[r][c]) max = Math.max(max, grid[r][c].value);
    if (!won && max >= 2048) {
      won = true;
      showOverlay('🎉', '达成 2048！', '太棒了，你合出了 2048。要继续冲击 4096 吗？', true);
      return;
    }
    if (!hasMoves()) {
      over = true;
      showOverlay('💀', '游戏结束', '本局得分 ' + score + '，最高分 ' + YG.best('2048') + '。再来一局？', false);
      YG.bad();
    }
  }

  function showOverlay(icon, title, text, canContinue) {
    ovIcon.textContent = icon; ovTitle.textContent = title; ovText.textContent = text;
    ovContinue.classList.toggle('hidden', !canContinue);
    overlay.classList.remove('hidden');
  }

  function newGame() {
    buildBackground();
    grid = Array.from({ length: N }, () => Array(N).fill(null));
    score = 0; moves = 0; uid = 0; undoState = null; won = false; over = false;
    overlay.classList.add('hidden');
    spawn(); spawn(); render();
  }

  document.getElementById('newBtn').addEventListener('click', newGame);
  document.getElementById('undoBtn').addEventListener('click', () => {
    if (!undoState || over) return;
    loadValues(undoState.values);
    score = undoState.score; moves = undoState.moves; undoState = null;
    overlay.classList.add('hidden'); render(); YG.click();
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });
  document.getElementById('ovAgain').addEventListener('click', newGame);
  ovContinue.addEventListener('click', () => overlay.classList.add('hidden'));

  const keys = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
  document.addEventListener('keydown', e => {
    const dir = keys[e.key] || keys[e.key.toLowerCase()];
    if (dir) { e.preventDefault(); move(dir); }
  });
  let sx = 0, sy = 0;
  board.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  board.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  }, { passive: true });

  newGame();
})();
