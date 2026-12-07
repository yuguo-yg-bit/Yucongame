(function () {
  'use strict';
  var ID = 'nonogram';
  var $ = function (id) { return document.getElementById(id); };
  var P = [
    ['01010','11111','11111','01110','00100'],
    ['00100','01110','11111','01110','00100'],
    ['01110','10001','10101','10001','01110'],
    ['00100','01110','11111','00100','00100']
  ];
  var N = 5, sol = [], state = [], clueR = [], clueC = [];
  var r = 0, c = 0, mode = 1, score = 0, level = 0, startT = 0, elapsed = 0, timer = null, running = false;

  function clues(line) {
    var out = [], run = 0;
    for (var i = 0; i < line.length; i++) {
      if (line[i] === 1 || line[i] === '1') run++;
      else if (run) { out.push(run); run = 0; }
    }
    if (run) out.push(run);
    return out.length ? out.join(' ') : '0';
  }

  function load(idx) {
    sol = P[idx].map(function (row) { return row.split('').map(Number); });
    state = [];
    for (var i = 0; i < N; i++) { state.push([]); for (var j = 0; j < N; j++) state[i].push(0); }
    clueR = sol.map(clues);
    clueC = [];
    for (var col = 0; col < N; col++) {
      var line = '';
      for (var rr = 0; rr < N; rr++) line += String(sol[rr][col]);
      clueC.push(clues(line));
    }
    r = 0; c = 0;
    render();
  }

  function render() {
    var colEl = $('noCol');
    colEl.innerHTML = '';
    for (var j = 0; j < N; j++) {
      var cd = document.createElement('div');
      cd.className = 'no-cclue';
      var parts = clueC[j].split(' ');
      for (var q = 0; q < parts.length; q++) {
        var s = document.createElement('span');
        s.textContent = parts[q];
        cd.appendChild(s);
      }
      colEl.appendChild(cd);
    }
    var rows = $('noRows');
    rows.innerHTML = '';
    for (var i = 0; i < N; i++) {
      var rowEl = document.createElement('div');
      rowEl.className = 'no-row';
      var rc = document.createElement('div');
      rc.className = 'no-rclue';
      rc.textContent = clueR[i];
      rowEl.appendChild(rc);
      var grid = document.createElement('div');
      grid.className = 'no-grid';
      grid.style.gridTemplateColumns = 'repeat(' + N + ',1fr)';
      for (var k = 0; k < N; k++) {
        var cell = document.createElement('div');
        cell.className = 'no-cell';
        cell.setAttribute('data-r', i);
        cell.setAttribute('data-c', k);
        grid.appendChild(cell);
      }
      rowEl.appendChild(grid);
      rows.appendChild(rowEl);
    }
    paint();
  }

  function paint() {
    var cells = document.querySelectorAll('.no-cell');
    for (var i = 0; i < cells.length; i++) {
      var rr = Number(cells[i].getAttribute('data-r')), cc = Number(cells[i].getAttribute('data-c'));
      var v = state[rr][cc];
      cells[i].className = 'no-cell' + (v === 1 ? ' fill' : v === 2 ? ' cross' : '') + (rr === r && cc === c && running ? ' cur' : '');
    }
    $('extra').textContent = (level + 1);
    $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }

  function toggle(rr, cc, m) {
    if (!running) return;
    state[rr][cc] = state[rr][cc] === m ? 0 : m;
    r = rr; c = cc;
    YG.click();
    paint();
    var ok = true;
    for (var i = 0; i < N && ok; i++) for (var j = 0; j < N; j++) {
      if ((state[i][j] === 1) !== (sol[i][j] === 1)) { ok = false; break; }
    }
    if (ok) solved();
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function solved() {
    running = false;
    clearInterval(timer);
    elapsed = Math.floor((Date.now() - startT) / 1000);
    var gain = 200 + Math.max(0, 90 - elapsed) * 3;
    score += gain;
    YG.best(ID, score);
    paint();
    if (level >= P.length - 1) {
      var isNew = YG.best(ID, score);
      showOverlay('🔲 全部揭开！', '总分 ' + score + '（末关 +' + gain + '）' + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
    } else {
      showOverlay('第 ' + (level + 1) + ' 关完成！', '本关 +' + gain + '，总分 ' + score + '。继续下一幅图案？', '下一关', function () {
        level++;
        $('overlay').classList.add('hidden');
        begin();
      });
    }
  }

  function begin() {
    running = true;
    startT = Date.now();
    $('overlay').classList.add('hidden');
    load(level);
    clearInterval(timer);
    timer = setInterval(function () { if (running) paint(); }, 1000);
  }

  function start() { score = 0; level = 0; begin(); }

  $('noRows').addEventListener('click', function (e) {
    var cell = e.target.closest('.no-cell');
    if (cell) toggle(Number(cell.getAttribute('data-r')), Number(cell.getAttribute('data-c')), mode);
  });
  $('noRows').addEventListener('contextmenu', function (e) {
    var cell = e.target.closest('.no-cell');
    if (!cell) return;
    e.preventDefault();
    toggle(Number(cell.getAttribute('data-r')), Number(cell.getAttribute('data-c')), 2);
  });
  $('modeBtn').addEventListener('click', function () {
    mode = mode === 1 ? 2 : 1;
    $('modeBtn').textContent = mode === 1 ? '当前：填充 ✏️' : '当前：标记 ×';
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k === 'ArrowLeft') { c = Math.max(0, c - 1); e.preventDefault(); }
    else if (k === 'ArrowRight') { c = Math.min(N - 1, c + 1); e.preventDefault(); }
    else if (k === 'ArrowUp') { r = Math.max(0, r - 1); e.preventDefault(); }
    else if (k === 'ArrowDown') { r = Math.min(N - 1, r + 1); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { toggle(r, c, 1); e.preventDefault(); return; }
    else if (k === 'x' || k === 'X') { toggle(r, c, 2); e.preventDefault(); return; }
    paint();
  });
  $('newBtn').addEventListener('click', start);

  mode = 1; load(0);
  showOverlay('🔲 数织拼图', '行/列数字表示连续填充格的长度，多段之间至少空一格。填对整幅图案即可过关，共 4 幅。', '开始', start);
})();
