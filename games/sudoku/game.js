(function () {
  const boardEl = document.getElementById('sudokuBoard'), padEl = document.getElementById('numPad');
  const timeEl = document.getElementById('time'), hintsEl = document.getElementById('hints'), bestEl = document.getElementById('best');
  const statusEl = document.getElementById('status'), noteBtn = document.getElementById('noteBtn');
  const overlay = document.getElementById('overlay'), ovText = document.getElementById('ovText');
  const CLUES = { easy: 42, mid: 34, hard: 28 };

  let level = 'easy', puzzle, solution, values, notes, cells, sel = -1, noteMode = false;
  let hints = 3, seconds = 0, timer = null, started = false, done = false;

  function peers(r, c) {
    const out = [];
    for (let i = 0; i < 9; i++) { if (i !== c) out.push(r * 9 + i); if (i !== r) out.push(i * 9 + c); }
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (let dr = 0; dr < 3; dr++) for (let dc = 0; dc < 3; dc++) {
      const rr = br + dr, cc = bc + dc;
      if (rr !== r || cc !== c) out.push(rr * 9 + cc);
    }
    return out;
  }
  const PEERS = Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => peers(r, c)));

  function valid(b, r, c, n) {
    for (let i = 0; i < 9; i++) if (b[r][i] === n || b[i][c] === n) return false;
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (let dr = 0; dr < 3; dr++) for (let dc = 0; dc < 3; dc++) if (b[br + dr][bc + dc] === n) return false;
    return true;
  }

  function fill(b) {
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (b[r][c]) continue;
      for (const n of YG.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
        if (valid(b, r, c, n)) {
          b[r][c] = n;
          if (fill(b)) return true;
          b[r][c] = 0;
        }
      }
      return false;
    }
    return true;
  }

  function countSolutions(b, limit) {
    let bestR = -1, bestC = -1, candidates = null;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (b[r][c]) continue;
      const opts = [];
      for (let n = 1; n <= 9; n++) if (valid(b, r, c, n)) opts.push(n);
      if (!opts.length) return 0;
      if (!candidates || opts.length < candidates.length) { bestR = r; bestC = c; candidates = opts; }
    }
    if (bestR < 0) return 1;
    let total = 0;
    for (const n of candidates) {
      b[bestR][bestC] = n;
      total += countSolutions(b, limit - total);
      b[bestR][bestC] = 0;
      if (total >= limit) return total;
    }
    return total;
  }

  function generate(clues) {
    const sol = Array.from({ length: 9 }, () => Array(9).fill(0));
    fill(sol);
    const puz = sol.map(row => row.slice());
    const positions = YG.shuffle(Array.from({ length: 81 }, (_, i) => i));
    let removed = 0;
    for (const pos of positions) {
      if (removed >= 81 - clues) break;
      const r = Math.floor(pos / 9), c = pos % 9;
      const backup = puz[r][c]; puz[r][c] = 0;
      if (countSolutions(puz, 2) !== 1) puz[r][c] = backup;
      else removed++;
    }
    return { puz, sol };
  }

  function bestKey() { return 'sudoku_' + level; }
  function bestTime() { try { return Number(localStorage.getItem('yuconfin_' + bestKey())) || 0; } catch (e) { return 0; } }
  function updateHud() {
    timeEl.textContent = YG.fmtTime(seconds); hintsEl.textContent = hints;
    const b = bestTime(); bestEl.textContent = b ? YG.fmtTime(b) : '--:--';
    noteBtn.textContent = '✏️ 笔记：' + (noteMode ? '开' : '关');
    noteBtn.classList.toggle('on', noteMode);
  }

  function newGame() {
    const g = generate(CLUES[level]);
    puzzle = g.puz; solution = g.sol;
    values = puzzle.map(row => row.slice());
    notes = Array.from({ length: 81 }, () => new Set());
    sel = -1; hints = 3; seconds = 0; started = false; done = false;
    clearInterval(timer); timer = null;
    overlay.classList.add('hidden'); statusEl.textContent = '点击格子，再选择数字填入';
    boardEl.innerHTML = '';
    cells = Array.from({ length: 81 }, (_, i) => {
      const el = document.createElement('div');
      el.className = 'scell';
      el.innerHTML = '<span class="val"></span><div class="notes"></div>';
      el.addEventListener('click', () => select(i));
      boardEl.appendChild(el); return el;
    });
    padEl.innerHTML = '';
    for (let n = 1; n <= 9; n++) {
      const b = document.createElement('button'); b.textContent = n;
      b.addEventListener('click', () => input(n)); padEl.appendChild(b);
    }
    updateHud(); render();
  }

  function select(i) {
    if (done) return;
    sel = i; YG.click(); render();
  }

  function input(n) {
    if (sel < 0 || done) return;
    const r = Math.floor(sel / 9), c = sel % 9;
    if (puzzle[r][c]) { statusEl.textContent = '这是题目给定的数字，不能修改'; return; }
    if (!started) { started = true; timer = setInterval(() => { seconds++; updateHud(); }, 1000); }
    if (noteMode) {
      if (values[r][c]) { notes[sel].clear(); values[r][c] = 0; }
      const s = notes[sel];
      s.has(n) ? s.delete(n) : s.add(n);
      YG.click();
    } else {
      values[r][c] = n; notes[sel].clear(); YG.click();
      checkWin();
    }
    render();
  }

  function render() {
    const sr = sel >= 0 ? Math.floor(sel / 9) : -1;
    const sc = sel >= 0 ? sel % 9 : -1;
    const selectedValue = sel >= 0 ? values[sr][sc] : 0;
    cells.forEach((el, i) => {
      const r = Math.floor(i / 9), c = i % 9;
      const given = !!puzzle[r][c], v = values[r][c];
      el.className = 'scell' + (given ? ' given' : '') +
        (r === 2 || r === 5 ? ' b3-r' : '') + (c === 2 || c === 5 ? ' b3-c' : '') +
        (i === sel ? ' sel' : '') +
        (sel >= 0 && PEERS[sr][sc].includes(i) ? ' peer' : '') +
        (selectedValue && v === selectedValue && i !== sel ? ' same' : '');
      const span = el.querySelector('.val'); span.textContent = v || '';
      const noteBox = el.querySelector('.notes');
      noteBox.innerHTML = '';
      if (!v && notes[i].size) {
        for (let n = 1; n <= 9; n++) {
          const d = document.createElement('i'); d.textContent = notes[i].has(n) ? n : ''; noteBox.appendChild(d);
        }
      }
    });
  }

  function markErrors(errors) {
    errors.forEach(i => cells[i].classList.add('err'));
  }

  function checkWin() {
    if (values.every((row, r) => row.every((v, c) => v === solution[r][c]))) {
      done = true; clearInterval(timer);
      const b = bestTime(); const isNew = !b || seconds < b;
      if (isNew) { try { localStorage.setItem('yuconfin_' + bestKey(), String(seconds)); } catch (e) {} }
        if (window.YG_ACCOUNT) YG_ACCOUNT.reportSpeed('sudoku', seconds);
      ovText.textContent = '用时 ' + YG.fmtTime(seconds) + (isNew ? ' 🎉 新纪录！' : '');
      updateHud(); overlay.classList.remove('hidden'); YG.good();
    }
  }

  document.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.lvbtn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); level = b.dataset.lv; newGame();
  }));
  document.getElementById('eraseBtn').addEventListener('click', () => {
    if (sel < 0) return;
    const r = Math.floor(sel / 9), c = sel % 9;
    if (puzzle[r][c]) return;
    values[r][c] = 0; notes[sel].clear(); render(); YG.click();
  });
  noteBtn.addEventListener('click', () => { noteMode = !noteMode; updateHud(); });
  document.getElementById('checkBtn').addEventListener('click', () => {
    const errors = [];
    values.forEach((row, r) => row.forEach((v, c) => { if (v && v !== solution[r][c]) errors.push(r * 9 + c); }));
    render(); markErrors(errors);
    statusEl.textContent = errors.length ? '发现 ' + errors.length + ' 处错误，已用红色标出' : (errors.length === 0 ? '目前填写的数字都正确！' : '');
    errors.length ? YG.bad() : YG.good();
  });
  document.getElementById('hintBtn').addEventListener('click', () => {
    if (hints <= 0 || sel < 0) { statusEl.textContent = hints <= 0 ? '提示次数已用完' : '请先选择一个格子'; return; }
    const r = Math.floor(sel / 9), c = sel % 9;
    if (puzzle[r][c]) { statusEl.textContent = '这个格子是题目给定的数字'; return; }
    values[r][c] = solution[r][c]; notes[sel].clear(); hints--; updateHud(); render(); YG.good(); checkWin();
  });
  document.getElementById('newBtn').addEventListener('click', newGame);
  document.getElementById('ovAgain').addEventListener('click', newGame);
  document.addEventListener('keydown', e => {
    if (done || sel < 0) return;
    if (/^[1-9]$/.test(e.key)) input(Number(e.key));
    else if (e.key === 'Backspace' || e.key === 'Delete') document.getElementById('eraseBtn').click();
    else if (e.key === 'ArrowLeft' && sel % 9 > 0) select(sel - 1);
    else if (e.key === 'ArrowRight' && sel % 9 < 8) select(sel + 1);
    else if (e.key === 'ArrowUp' && sel >= 9) select(sel - 9);
    else if (e.key === 'ArrowDown' && sel < 72) select(sel + 9);
  });

  newGame();
})();
