(function () {
  'use strict';
  var ID = 'jigsaw';
  var $ = function (id) { return document.getElementById(id); };
  var board = $('jgBoard'), info = $('jgInfo');
  var EMOJI = ['🌱','🌿','🍀','🌳','🌲','🌸','🌺','🌻','🌹','🌷','🍎','🍊','🍋','🍉','🍇','🐦','🐰','🦊','🐻','🐼','⭐','🌙','☀️','🌈','🎉'];
  var size = 3, order = [], sel = -1, cursor = 0, moves = 0, score = 0, level = 1;
  var startT = 0, elapsed = 0, timer = null, running = false;

  function hsl(i) { return 'hsl(' + Math.round(i * (360 / (size * size)) + 12) + ',62%,40%)'; }

  function make() {
    var n = size * size;
    order = [];
    for (var i = 0; i < n; i++) order.push(i);
    // 保证至少错位，避免一开局就通关
    do { YG.shuffle(order); } while (order.every(function (v, i) { return v === i; }));
    moves = 0; sel = -1; cursor = 0;
    board.style.gridTemplateColumns = 'repeat(' + size + ',1fr)';
    board.innerHTML = '';
    for (var k = 0; k < n; k++) {
      var d = document.createElement('div');
      d.className = 'jg-tile';
      d.setAttribute('data-i', k);
      board.appendChild(d);
    }
    paint();
  }

  function paint() {
    var tiles = board.children;
    for (var i = 0; i < tiles.length; i++) {
      var p = order[i];
      var r = Math.floor(p / size), c = p % size;
      var t = tiles[i];
      t.style.background = 'linear-gradient(145deg,' + hsl(p) + ',' + hsl((p + 2) % (size * size)) + ')';
      t.textContent = EMOJI[p] || '✦';
      t.className = 'jg-tile' + (i === p ? ' done' : '') + (i === sel ? ' sel' : '');
      t.style.outline = (i === cursor && running) ? '2px solid var(--gold)' : 'none';
      t.style.outlineOffset = '-3px';
    }
    info.textContent = sel >= 0 ? '已选第 ' + (sel + 1) + ' 块，再点一块交换' : '选中两块交换位置';
    $('extra').textContent = moves;
  }

  function hud() {
    $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function tick() {
    if (!running) return;
    elapsed = Math.floor((Date.now() - startT) / 1000);
  }

  function startLevel() {
    running = true;
    startT = Date.now(); elapsed = 0;
    make(); hud();
    clearInterval(timer);
    timer = setInterval(tick, 250);
  }

  function start() {
    score = 0; level = 1;
    $('overlay').classList.add('hidden');
    startLevel();
  }

  function pick(i) {
    if (!running || !board.children[i]) return;
    YG.click();
    cursor = i;
    if (sel < 0) { sel = i; }
    else if (sel === i) { sel = -1; }
    else {
      var tmp = order[sel]; order[sel] = order[i]; order[i] = tmp;
      moves++;
      sel = -1;
      YG.good();
      if (order.every(function (v, k) { return v === k; })) { solved(); return; }
    }
    paint();
  }

  function hint() {
    if (!running) return;
    var wrong = -1;
    for (var i = 0; i < order.length; i++) { if (order[i] !== i) { wrong = i; break; } }
    if (wrong < 0) return;
    var right = -1;
    for (var j = 0; j < order.length; j++) { if (order[j] === wrong) { right = j; break; } }
    if (right < 0) return;
    var t = order[wrong]; order[wrong] = order[right]; order[right] = t;
    moves += 2; sel = -1;
    info.textContent = '已帮你归位一块（记 2 步）';
    paint();
    if (order.every(function (v, k) { return v === k; })) solved();
  }

  function solved() {
    running = false;
    clearInterval(timer);
    tick();
    var gain = Math.max(100, 500 * level + Math.max(0, 300 - elapsed * 5) - moves * 8);
    score += gain;
    YG.best(ID, score);
    hud();
    if (level >= 3) {
      var isNew = YG.best(ID, score);
      showOverlay('🧩 全部完成！', '总分 ' + score + '（末关 +' + gain + '）' + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
    } else {
      showOverlay('第 ' + level + ' 关完成！', '本关 +' + gain + '，总分 ' + score + '。继续挑战 ' + (size + 1) + '×' + (size + 1) + '？', '下一关', function () {
        level++; size++;
        $('overlay').classList.add('hidden');
        startLevel();
      });
    }
  }

  board.addEventListener('click', function (e) {
    var t = e.target.closest('.jg-tile');
    if (t) pick(Number(t.getAttribute('data-i')));
  });

  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = size, k = e.key;
    if (k === 'ArrowLeft') { cursor = (cursor % n + n - 1) % n + Math.floor(cursor / n) * n; e.preventDefault(); }
    else if (k === 'ArrowRight') { cursor = (cursor % n + 1) % n + Math.floor(cursor / n) * n; e.preventDefault(); }
    else if (k === 'ArrowUp') { cursor = (cursor - n + n * n) % (n * n); e.preventDefault(); }
    else if (k === 'ArrowDown') { cursor = (cursor + n) % (n * n); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { pick(cursor); e.preventDefault(); }
    else if (k === 'h' || k === 'H') { hint(); }
    if (running) paint();
  });

  $('newBtn').addEventListener('click', start);
  $('hintBtn').addEventListener('click', hint);
  size = 3; make(); hud();
  showOverlay('🧩 拼图大师', '依次点击两块交换位置，把图案复原。共三关，步数越少、用时越短得分越高。', '开始', start);
})();
