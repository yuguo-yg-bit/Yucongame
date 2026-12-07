(function () {
  'use strict';
  var ID = 'flow-free';
  var $ = function (id) { return document.getElementById(id); };
  var COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308'];
  var LEVELS = [{ n: 5, k: 3 }, { n: 5, k: 4 }, { n: 6, k: 4 }];
  var n = 5, k = 3, paths = [], cur = [], owner = [], selected = 0;
  var moves = 0, score = 0, level = 0, startT = 0, elapsed = 0, timer = null, running = false, drawing = -1;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function dfs(a, b, used) {
    var vis = {}, path = [];
    function go(curCell) {
      if (curCell === b) return true;
      vis[curCell] = 1; path.push(curCell);
      var r = Math.floor(curCell / n), c = curCell % n;
      var nb = [];
      if (r > 0) nb.push(curCell - n);
      if (r < n - 1) nb.push(curCell + n);
      if (c > 0) nb.push(curCell - 1);
      if (c < n - 1) nb.push(curCell + 1);
      shuffle(nb);
      for (var i = 0; i < nb.length; i++) {
        var x = nb[i];
        if (vis[x] || used[x]) continue;
        if (go(x)) return true;
      }
      path.pop(); delete vis[curCell];
      return false;
    }
    return go(a) ? path : null;
  }

  function gen() {
    for (var att = 0; att < 300; att++) {
      var used = [], i;
      for (i = 0; i < n * n; i++) used.push(false);
      var out = [], ok = true;
      for (var col = 0; col < k; col++) {
        var free = [];
        for (i = 0; i < n * n; i++) if (!used[i]) free.push(i);
        if (free.length < 8) { ok = false; break; }
        var a = free[YG.randInt(free.length)];
        var b = free[YG.randInt(free.length)];
        if (a === b) { ok = false; break; }
        var p = dfs(a, b, used);
        if (!p || p.length < 3) { ok = false; break; }
        for (i = 0; i < p.length; i++) used[p[i]] = true;
        out.push({ a: a, b: b, color: col });
      }
      if (ok) return out;
    }
    var fb = [];
    for (var q = 0; q < k; q++) {
      var row = Math.floor(q * n / k);
      var arr = [];
      for (var x = 0; x < n; x++) arr.push(row * n + x);
      fb.push({ a: arr[0], b: arr[n - 1], color: q });
    }
    return fb;
  }

  function build() {
    paths = gen();
    cur = []; owner = [];
    for (var i = 0; i < n * n; i++) owner.push(-1);
    for (var c = 0; c < k; c++) {
      cur.push([paths[c].a]);
      owner[paths[c].a] = c;
    }
    selected = 0;
    var board = $('ffBoard');
    board.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
    board.innerHTML = '';
    for (var j = 0; j < n * n; j++) {
      var d = document.createElement('div');
      d.className = 'ff-cell';
      d.setAttribute('data-i', j);
      board.appendChild(d);
    }
    var pal = $('ffPal');
    pal.innerHTML = '';
    for (var q2 = 0; q2 < k; q2++) {
      var btn = document.createElement('button');
      btn.style.background = COLORS[q2];
      btn.setAttribute('data-c', q2);
      pal.appendChild(btn);
    }
    moves = 0;
    paint();
  }

  function neighbors(i) {
    var r = Math.floor(i / n), c = i % n, out = [];
    if (r > 0) out.push(i - n);
    if (r < n - 1) out.push(i + n);
    if (c > 0) out.push(i - 1);
    if (c < n - 1) out.push(i + 1);
    return out;
  }

  function endpointColor(i) {
    for (var c = 0; c < k; c++) if (paths[c].a === i || paths[c].b === i) return c;
    return -1;
  }

  function extend(c, i) {
    if (!running || c < 0 || c >= k) return;
    var p = cur[c];
    var last = p[p.length - 1];
    if (last === i) return;
    if (neighbors(last).indexOf(i) < 0) return;
    var ep = endpointColor(i);
    if (ep >= 0 && ep !== c) return;
    if (owner[i] >= 0 && owner[i] !== c) return;
    if (p.indexOf(i) >= 0) return;
    p.push(i); owner[i] = c; moves++;
    YG.click();
    paint();
    if (p[p.length - 1] === paths[c].b && cur.every(function (arr, idx) { return arr[arr.length - 1] === paths[idx].b; })) solved();
  }

  function startAt(c, i) {
    if (!running) return;
    if (i != null) {
      var p = cur[c];
      for (var j = 0; j < p.length; j++) owner[p[j]] = -1;
      var pos = p.indexOf(i);
      cur[c] = pos >= 0 ? p.slice(0, pos + 1) : [i];
      for (var q = 0; q < cur[c].length; q++) owner[cur[c][q]] = c;
    } else {
      cur[c] = [paths[c].a]; owner[paths[c].a] = c;
    }
    selected = c;
    paint();
  }

  function paint() {
    var board = $('ffBoard');
    var cells = board.children;
    for (var i = 0; i < cells.length; i++) {
      cells[i].innerHTML = '';
      cells[i].className = 'ff-cell';
    }
    for (var c = 0; c < k; c++) {
      var p = cur[c], col = COLORS[c];
      for (var t = 0; t < p.length; t++) {
        var cell = cells[p[t]];
        if (!cell) continue;
        var nb = [];
        if (t > 0) nb.push(p[t - 1]);
        if (t < p.length - 1) nb.push(p[t + 1]);
        for (var z = 0; z < nb.length; z++) {
          var seg = document.createElement('div');
          seg.className = 'seg ' + (nb[z] < p[t] ? (p[t] - nb[z] === n ? 'v' : 'h') : (nb[z] - p[t] === n ? 'v' : 'h'));
          seg.style.background = col;
          cell.appendChild(seg);
        }
        var dot = document.createElement('div');
        dot.className = 'dot';
        if (p[t] === paths[c].a || p[t] === paths[c].b) { dot.style.background = col; dot.style.color = col; }
        else { dot.style.background = col; dot.style.width = '18%'; dot.style.height = '18%'; }
        cell.appendChild(dot);
      }
      // 未连上的目标端点也要显示
      var bcell = cells[paths[c].b];
      if (bcell && p[p.length - 1] !== paths[c].b) {
        var bd = document.createElement('div');
        bd.className = 'dot'; bd.style.background = col; bd.style.color = col;
        bcell.appendChild(bd);
      }
    }
    var pal = $('ffPal').children;
    for (var w = 0; w < pal.length; w++) pal[w].className = (w === selected ? 'on' : '');
    $('score').textContent = score;
    $('extra').textContent = (level + 1);
    $('best').textContent = YG.best(ID) || '--';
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
    var gain = Math.max(100, 300 * (level + 1) + Math.max(0, 120 - elapsed) * 2 - moves);
    score += gain;
    YG.best(ID, score);
    YG.good();
    paint();
    if (level >= LEVELS.length - 1) {
      var isNew = YG.best(ID, score);
      showOverlay('🌈 全部连通！', '总分 ' + score + '（末关 +' + gain + '）' + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
    } else {
      showOverlay('第 ' + (level + 1) + ' 关完成！', '本关 +' + gain + '，总分 ' + score + '。继续下一关？', '下一关', function () {
        level++;
        begin();
      });
    }
  }

  function begin() {
    n = LEVELS[level].n; k = LEVELS[level].k;
    running = true; startT = Date.now();
    build();
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(function () { if (running) paint(); }, 1000);
  }

  function start() { score = 0; level = 0; begin(); }

  var board = $('ffBoard');
  function cellAt(e) {
    var t = document.elementFromPoint(e.clientX, e.clientY);
    var cell = t && t.closest ? t.closest('.ff-cell') : null;
    return cell ? Number(cell.getAttribute('data-i')) : -1;
  }
  board.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var i = cellAt(e);
    if (i < 0) return;
    e.preventDefault();
    var epc = endpointColor(i);
    if (epc >= 0) { drawing = epc; startAt(epc, i); startAt(epc, i); }
    else if (owner[i] >= 0) { drawing = owner[i]; startAt(owner[i], i); }
    else { drawing = selected; extend(selected, i); }
    try { board.setPointerCapture(e.pointerId); } catch (err) {}
  });
  board.addEventListener('pointermove', function (e) {
    if (!running || drawing < 0) return;
    var i = cellAt(e);
    if (i >= 0) extend(drawing, i);
  });
  board.addEventListener('pointerup', function () { drawing = -1; });
  board.addEventListener('pointercancel', function () { drawing = -1; });

  $('ffPal').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !running) return;
    var c = Number(b.getAttribute('data-c'));
    selected = c;
    startAt(c, null);
  });
  $('undoBtn').addEventListener('click', function () {
    if (!running) return;
    var p = cur[selected];
    if (p.length > 1) {
      var last = p.pop();
      owner[last] = -1;
      paint();
    }
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var p = cur[selected], last = p[p.length - 1];
    var r = Math.floor(last / n), c = last % n, target = -1;
    if (e.key >= '1' && e.key <= String(k)) { selected = Number(e.key) - 1; e.preventDefault(); startAt(selected, null); return; }
    if (e.key === 'ArrowLeft' && c > 0) target = last - 1;
    else if (e.key === 'ArrowRight' && c < n - 1) target = last + 1;
    else if (e.key === 'ArrowUp' && r > 0) target = last - n;
    else if (e.key === 'ArrowDown' && r < n - 1) target = last + n;
    else if (e.key === 'z' || e.key === 'Z') {
      if (p.length > 1) { owner[p.pop()] = -1; paint(); }
      e.preventDefault(); return;
    }
    if (target >= 0) { extend(selected, target); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);

  level = 0; n = 5; k = 3; build();
  showOverlay('🌈 彩色连线', '按住端点拖到同色端点，或点色盘选颜色后逐格延伸。路径不能重叠，连满全部颜色过关，共 3 关。', '开始', start);
})();
