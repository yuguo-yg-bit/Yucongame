(function () {
  const boardEl = document.getElementById('tttBoard');
  const stat = { win: document.getElementById('win'), draw: document.getElementById('draw'), lose: document.getElementById('lose') };
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText'), ovIcon = document.getElementById('ovIcon');
  const diffBtn = document.getElementById('diffBtn');
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  let cells, board, turn, mode = 'ai', hard = false, done, wins = { win: 0, draw: 0, lose: 0 };

  function loadStats() {
    try { const s = JSON.parse(localStorage.getItem('yuconfin_ttt') || '{}'); wins = Object.assign(wins, s); } catch (e) {}
    updateStats();
  }
  function saveStats() { try { localStorage.setItem('yuconfin_ttt', JSON.stringify(wins)); } catch (e) {} updateStats(); }
  function updateStats() { Object.keys(stat).forEach(k => stat[k].textContent = wins[k]); }

  function newGame() {
    board = Array(9).fill(''); turn = 'X'; done = false;
    boardEl.innerHTML = '';
    cells = board.map((v, i) => {
      const el = document.createElement('div');
      el.className = 'ttt-cell'; el.addEventListener('click', () => play(i));
      boardEl.appendChild(el); return el;
    });
    overlay.classList.add('hidden'); render();
  }

  function render(winLine) {
    cells.forEach((el, i) => {
      el.textContent = board[i];
      el.className = 'ttt-cell' + (board[i] ? (board[i] === 'X' ? ' x' : ' o') : '') + (winLine && winLine.includes(i) ? ' win' : '');
    });
  }

  function winner() {
    for (const l of LINES) if (board[l[0]] && board[l[0]] === board[l[1]] && board[l[1]] === board[l[2]]) return l;
    return null;
  }

  function play(i) {
    if (done || board[i]) return;
    board[i] = turn; YG.click();
    const w = winner();
    if (w) { render(w); finish(board[i] === 'X' ? 'win' : 'lose'); return; }
    if (board.every(Boolean)) { render(); finish('draw'); return; }
    turn = turn === 'X' ? 'O' : 'X'; render();
    if (mode === 'ai' && turn === 'O') setTimeout(aiMove, 260);
  }

  function aiMove() {
    if (done) return;
    let idx;
    if (!hard && Math.random() < .45) {
      const empty = board.map((v, i) => v ? -1 : i).filter(i => i >= 0);
      idx = empty[YG.randInt(empty.length)];
    } else idx = bestMove();
    board[idx] = 'O';
    const w = winner();
    if (w) { render(w); finish('lose'); return; }
    if (board.every(Boolean)) { render(); finish('draw'); return; }
    turn = 'X'; render();
  }

  function bestMove() {
    let best = -Infinity, move = -1;
    for (let i = 0; i < 9; i++) {
      if (board[i]) continue;
      board[i] = 'O';
      const s = minimax(false, 0);
      board[i] = '';
      if (s > best) { best = s; move = i; }
    }
    return move;
  }

  function minimax(isMax, depth) {
    const w = winner();
    if (w) return isMax ? -10 + depth : 10 - depth;
    if (board.every(Boolean)) return 0;
    let best = isMax ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i]) continue;
      board[i] = isMax ? 'O' : 'X';
      const s = minimax(!isMax, depth + 1);
      board[i] = '';
      best = isMax ? Math.max(best, s) : Math.min(best, s);
    }
    return best;
  }

  function finish(result) {
    done = true; wins[result]++; saveStats();
    const map = {
      win: ['🎉', '你赢了！', mode === 'ai' ? '漂亮，击败了对手！' : '玩家 ✕ 获胜！'],
      lose: ['😵', mode === 'ai' ? 'AI 获胜' : '玩家 ○ 获胜', mode === 'ai' ? '再来一局，想想怎么破局。' : '换人再来！'],
      draw: ['🤝', '平局', mode === 'ai' && hard ? '面对无敌 AI，平局已是不易！' : '势均力敌，再来一局？']
    };
    ovIcon.textContent = map[result][0]; ovTitle.textContent = map[result][1]; ovText.textContent = map[result][2];
    result === 'win' ? YG.good() : result === 'lose' ? YG.bad() : YG.click();
    overlay.classList.remove('hidden');
  }

  document.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.lvbtn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); mode = b.dataset.mode; newGame();
  }));
  diffBtn.addEventListener('click', () => {
    hard = !hard; diffBtn.textContent = 'AI 难度：' + (hard ? '无敌' : '普通'); newGame();
  });
  document.getElementById('newBtn').addEventListener('click', newGame);
  document.getElementById('ovAgain').addEventListener('click', newGame);

  loadStats(); newGame();
})();
