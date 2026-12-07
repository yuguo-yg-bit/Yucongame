(function () {
  'use strict';
  var ID = 'word-search';
  var $ = function (id) { return document.getElementById(id); };
  var N = 10;
  var POOL = ['APPLE','TIGER','RIVER','OCEAN','FOREST','PLANET','ROCKET','GARDEN','SCHOOL','FRIEND','BRIGHT','SILVER','WINTER','SUMMER','FLOWER','STONE','CLOUD','NIGHT','HAPPY','SMILE','WATER','MUSIC','ANIMAL'];
  var DIRS = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
  var grid = [], placed = [], found = [], score = 0, timeLeft = 120, running = false;
  var timer = null, pending = -1, dragging = false, moved = false;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function build() {
    grid = [];
    for (var i = 0; i < N * N; i++) grid.push('');
    placed = []; found = [];
    var words = shuffle(POOL.slice()).slice(0, 7);
    for (var w = 0; w < words.length; w++) {
      var word = words[w], done = false;
      for (var att = 0; att < 80 && !done; att++) {
        var d = DIRS[YG.randInt(DIRS.length)];
        var sr = YG.randInt(N), sc = YG.randInt(N);
        var er = sr + d[0] * (word.length - 1), ec = sc + d[1] * (word.length - 1);
        if (er < 0 || er >= N || ec < 0 || ec >= N) continue;
        var ok = true;
        for (var k = 0; k < word.length; k++) {
          var r = sr + d[0] * k, c = sc + d[1] * k, idx = r * N + c;
          if (grid[idx] && grid[idx] !== word[k]) { ok = false; break; }
        }
        if (!ok) continue;
        var cells = [];
        for (var q = 0; q < word.length; q++) {
          var rr = sr + d[0] * q, cc = sc + d[1] * q, ii = rr * N + cc;
          grid[ii] = word[q]; cells.push(ii);
        }
        placed.push({ word: word, cells: cells });
        found.push(false);
        done = true;
      }
    }
    if (!placed.length) {
      placed.push({ word: 'APPLE', cells: [0, 1, 2, 3, 4] });
      'APPLE'.split('').forEach(function (ch, i) { grid[i] = ch; });
      found.push(false);
    }
    pending = -1;
    render();
  }

  function render() {
    var board = $('wsGrid');
    board.style.gridTemplateColumns = 'repeat(' + N + ',1fr)';
    board.innerHTML = '';
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement('div');
      d.className = 'ws-cell';
      d.setAttribute('data-i', i);
      d.textContent = grid[i] || String.fromCharCode(65 + YG.randInt(26));
      if (i === pending) d.className += ' sel';
      for (var q = 0; q < placed.length; q++) if (found[q] && placed[q].cells.indexOf(i) >= 0) { d.className += ' found'; break; }
      board.appendChild(d);
    }
    var list = $('wsWords');
    list.innerHTML = '<b>找出这些单词：</b>';
    var left = 0;
    for (var j = 0; j < placed.length; j++) {
      if (!found[j]) left++;
      var b = document.createElement('b');
      b.textContent = placed[j].word;
      if (found[j]) b.className = 'ok';
      list.appendChild(b);
    }
    $('extra').textContent = left;
    $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }

  function mark(idx) {
    if (found[idx]) return;
    found[idx] = true; score += 100;
    YG.good();
    render();
    if (found.every(Boolean)) end(true);
  }

  function checkLine(a, b) {
    if (a < 0 || b < 0 || a === b) return;
    var sr = Math.floor(a / N), sc = a % N, er = Math.floor(b / N), ec = b % N;
    var dr = er === sr ? 0 : (er > sr ? 1 : -1);
    var dc = ec === sc ? 0 : (ec > sc ? 1 : -1);
    if (dr === 0 && dc === 0) return;
    if (dr !== 0 && dc !== 0 && Math.abs(er - sr) !== Math.abs(ec - sc)) return;
    var r = sr, c = sc, str = '';
    while (true) {
      str += grid[r * N + c] || '';
      if (r === er && c === ec) break;
      r += dr; c += dc;
      if (r < 0 || r >= N || c < 0 || c >= N) return;
    }
    var rev = str.split('').reverse().join('');
    for (var i = 0; i < placed.length; i++) {
      if (!found[i] && (placed[i].word === str || placed[i].word === rev)) { mark(i); return; }
    }
  }

  function submit() {
    if (!running) return;
    var inp = $('wsInput');
    var val = inp.value.trim().toUpperCase();
    inp.value = '';
    if (!val) return;
    for (var i = 0; i < placed.length; i++) {
      if (!found[i] && placed[i].word === val) { mark(i); return; }
    }
    YG.bad();
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function end(win) {
    if (!running) return;
    running = false;
    clearInterval(timer);
    if (win) score += timeLeft * 2;
    var isNew = YG.best(ID, score);
    render();
    showOverlay(win ? '🔤 全部找到！' : '⏰ 时间到', '本次得分 ' + score + (win ? '（时间奖励 +' + timeLeft * 2 + '）' : '') + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
  }

  function start() {
    score = 0; timeLeft = 120; running = true;
    build();
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(function () {
      if (!running) return;
      timeLeft--;
      if (timeLeft <= 0) end(false);
    }, 1000);
  }

  function cellAt(e) {
    var t = document.elementFromPoint(e.clientX, e.clientY);
    var cell = t && t.closest ? t.closest('.ws-cell') : null;
    return cell ? Number(cell.getAttribute('data-i')) : -1;
  }
  var board = $('wsGrid');
  board.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var i = cellAt(e);
    if (i < 0) return;
    e.preventDefault();
    if (pending >= 0 && pending !== i) { checkLine(pending, i); pending = -1; render(); return; }
    pending = i; dragging = true; moved = false;
    render();
  });
  board.addEventListener('pointermove', function (e) {
    if (!running || !dragging || pending < 0) return;
    var i = cellAt(e);
    if (i >= 0 && i !== pending) { moved = true; checkLine(pending, i); }
  });
  board.addEventListener('pointerup', function () { dragging = false; if (moved) pending = -1; });
  board.addEventListener('pointercancel', function () { dragging = false; pending = -1; });

  $('wsSubmit').addEventListener('click', submit);
  $('wsInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { submit(); e.preventDefault(); } });
  $('newBtn').addEventListener('click', start);

  build();
  showOverlay('🔤 单词搜索', '在字母方阵中找出右侧的英文单词，横、竖、斜都可能。可以点选首尾字母，也可以直接输入单词回车提交。', '开始', start);
})();
