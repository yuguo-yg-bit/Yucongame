(function () {
  const SYMBOLS = ['🍎', '🍊', '🍋', '🍉', '🍇', '🍓', '🍒', '🥝', '🍑', '🥥'];
  const boardEl = document.getElementById('memoryBoard');
  const movesEl = document.getElementById('moves'), timeEl = document.getElementById('time'), bestEl = document.getElementById('best');
  const overlay = document.getElementById('overlay'), ovText = document.getElementById('ovText');

  let level = 'easy', deck, first = null, second = null, lock = false, moves, matched, seconds, timer, started;

  function pairs() { return level === 'easy' ? 8 : 10; }
  function cols() { return level === 'easy' ? 4 : 5; }
  function bestKey() { return 'memory_' + level; }

  function newGame() {
    const p = pairs();
    deck = YG.shuffle(SYMBOLS.slice(0, p).concat(SYMBOLS.slice(0, p))).map(s => ({ symbol: s, flipped: false, matched: false }));
    first = second = null; lock = false; moves = 0; matched = 0; seconds = 0; started = false;
    clearInterval(timer); timer = null;
    boardEl.style.gridTemplateColumns = 'repeat(' + cols() + ', 1fr)';
    boardEl.innerHTML = '';
    deck.forEach((card, i) => {
      const el = document.createElement('div');
      el.className = 'mcard';
      el.innerHTML = '<div class="face back">✦</div><div class="face front">' + card.symbol + '</div>';
      el.addEventListener('click', () => flip(i, el));
      boardEl.appendChild(el);
      card.el = el;
    });
    overlay.classList.add('hidden'); updateHud();
  }

  function updateHud() {
    movesEl.textContent = moves; timeEl.textContent = YG.fmtTime(seconds);
    let b = 0; try { b = Number(localStorage.getItem('yuconfin_' + bestKey())) || 0; } catch (e) {}
    bestEl.textContent = b || '--';
  }

  function flip(i, el) {
    if (lock || deck[i].flipped || deck[i].matched || !overlay.classList.contains('hidden')) return;
    if (!started) { started = true; timer = setInterval(() => { seconds++; updateHud(); }, 1000); }
    deck[i].flipped = true; el.classList.add('flipped'); YG.click();
    if (first === null) { first = i; return; }
    second = i; moves++; updateHud(); lock = true;
    if (deck[first].symbol === deck[second].symbol) {
      YG.good();
      deck[first].matched = deck[second].matched = true;
      deck[first].el.classList.add('matched'); deck[second].el.classList.add('matched');
      matched++; first = second = null; lock = false;
      if (matched === pairs()) {
        clearInterval(timer);
        let b = 0; try { b = Number(localStorage.getItem('yuconfin_' + bestKey())) || 0; } catch (e) {}
        const isNew = !b || moves < b;
        if (isNew) { try { localStorage.setItem('yuconfin_' + bestKey(), String(moves)); } catch (e) {} }
        if (window.YG_ACCOUNT) YG_ACCOUNT.reportSpeed('memory', moves);
        ovText.textContent = '共 ' + moves + ' 步，用时 ' + YG.fmtTime(seconds) + (isNew ? ' 🎉 新纪录！' : '');
        updateHud(); overlay.classList.remove('hidden'); YG.good();
      }
    } else {
      setTimeout(() => {
        deck[first].flipped = false; deck[second].flipped = false;
        deck[first].el.classList.remove('flipped'); deck[second].el.classList.remove('flipped');
        first = second = null; lock = false;
      }, 750);
    }
  }

  document.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.lvbtn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); level = b.dataset.lv; newGame();
  }));
  document.getElementById('newBtn').addEventListener('click', newGame);
  document.getElementById('ovAgain').addEventListener('click', newGame);

  newGame();
})();
