(function () {
  'use strict';
  var ID = 'pipe-connect';
  var $ = function (id) { return document.getElementById(id); };
  var U = 1, R = 2, D = 4, L = 8;
  var LEVELS = [5, 6, 7];
  var n = 5, mask = [], src = 0, dst = 0, cursor = 0, rotates = 0, score = 0, level = 0;
  var running = false, timer = null, startT = 0;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rot(m) { return ((m << 1) | (m >> 3)) & 15; }
  function opp(d) { return d === U ? D : d === D ? U : d === R ? L : R; }
  function neighbor(i, d) {
    var r = Math.floor(i / n), c = i % n;
    if (d === U && r > 0) return i - n;
    if (d === D && r < n - 1) return i + n;
    if (d === L && c > 0) return i - 1;
    if (d === R && c < n - 1) return i + 1;
    return -1;
  }
  function neighbors(i) {
    var out = [];
    [U, R, D, L].forEach(function (d) { var x = neighbor(i, d); if (x >= 0) out.push(x); });
    return out;
  }
  function dirTo(a, b) {
    if (b === a - n) return U;
    if (b === a + n) return D;
    if (b === a + 1) return R;
    return L;
  }
  function genPath() {
    var vis = {}, path = [], steps = 0;
    function go(cur) {
      if (cur === dst) return true;
      if (++steps > 20000) return false;
      vis[cur] = 1; path.push(cur);
      var nb = shuffle(neighbors(cur));
      for (var i = 0; i < nb.length; i++) {
        if (vis[nb[i]]) continue;
        if (go(nb[i])) return true;
        if (steps > 20000) break;
      }
      path.pop(); delete vis[cur];
      return false;
    }
    if (go(src)) return path;
    var row = Math.floor(n / 2), arr = [];
    for (var c = 0; c < n; c++) arr.push(row * n + c);
    return arr;
  }

  function build() {
    n = LEVELS[level];
    src = Math.floor(n / 2) * n;
    dst = Math.floor(n / 2) * n + n - 1;
    cursor = src; rotates = 0;
    var path = genPath();
    mask = [];
    for (var i = 0; i < n * n; i++) {
      var types = [U | D, U | R, U | R | D, U | R | D | L, U];
      mask.push(types[YG.randInt(types.length)]);
    }
    for (var p = 0; p < path.length; p++) {
      var m = 0;
      if (p > 0) m |= dirTo(path[p], path[p - 1]);
      if (p < path.length - 1) m |= dirTo(path[p], path[p + 1]);
      mask[path[p]] = m;
    }
    for (var q = 0; q < n * n; q++) {
      var times = YG.randInt(4);
      for (var t = 0; t < times; t++) mask[q] = rot(mask[q]);
    }
    paint();
  }

  function reachable() {
    var seen = {}, queue = [src];
    seen[src] = 1;
    while (queue.length) {
      var x = queue.shift(), m = mask[x];
      [U, R, D, L].forEach(function (d) {
        if (!(m & d)) return;
        var y = neighbor(x, d);
        if (y < 0 || seen[y]) return;
        if (mask[y] & opp(d)) { seen[y] = 1; queue.push(y); }
      });
    }
    return seen;
  }

  function svgFor(m) {
    var d = '';
    if (m & U) d += 'M25 25 L25 0 ';
    if (m & R) d += 'M25 25 L50 25 ';
    if (m & D) d += 'M25 25 L25 50 ';
    if (m & L) d += 'M25 25 L0 25 ';
    return '<svg viewBox="0 0 50 50"><path class="pipe" d="' + d + '"/><circle cx="25" cy="25" r="6" fill="#0a1710" stroke="currentColor" stroke-width="3"/></svg>';
  }

  function paint() {
    var board = $('pcBoard');
    board.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
    var seen = reachable();
    board.innerHTML = '';
    for (var i = 0; i < n * n; i++) {
      var d = document.createElement('div');
      d.className = 'pc-cell' + (seen[i] ? ' on' : '') + (i === cursor ? ' sel' : '') + (i === src ? ' src' : i === dst ? ' dst' : '');
      d.setAttribute('data-i', i);
      d.innerHTML = svgFor(mask[i]);
      d.style.color = seen[i] ? '#a3e635' : '#2f6b49';
      board.appendChild(d);
    }
    $('score').textContent = score;
    $('extra').textContent = rotates;
    $('best').textContent = YG.best(ID) || '--';
  }

  function rotate(i) {
    if (!running) return;
    cursor = i;
    mask[i] = rot(mask[i]); rotates++;
    YG.click();
    paint();
    if (reachable()[dst]) solved();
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
    var elapsed = Math.floor((Date.now() - startT) / 1000);
    var gain = Math.max(100, 400 * (level + 1) + Math.max(0, 120 - elapsed) * 3 - rotates * 4);
    score += gain;
    YG.best(ID, score);
    YG.good();
    paint();
    if (level >= LEVELS.length - 1) {
      var isNew = YG.best(ID, score);
      showOverlay('🔧 全部接通！', '总分 ' + score + '（末关 +' + gain + '）' + (isNew ? ' 🎉 新纪录！' : ''), '再玩一次', start);
    } else {
      showOverlay('第 ' + (level + 1) + ' 关完成！', '本关 +' + gain + '，总分 ' + score + '。继续下一关？', '下一关', function () {
        level++;
        begin();
      });
    }
  }

  function begin() {
    running = true; startT = Date.now();
    build();
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(function () { if (running) paint(); }, 1000);
  }
  function start() { score = 0; level = 0; begin(); }

  $('pcBoard').addEventListener('click', function (e) {
    var cell = e.target.closest('.pc-cell');
    if (cell) rotate(Number(cell.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var r = Math.floor(cursor / n), c = cursor % n, target = -1;
    if (e.key === 'ArrowLeft' && c > 0) target = cursor - 1;
    else if (e.key === 'ArrowRight' && c < n - 1) target = cursor + 1;
    else if (e.key === 'ArrowUp' && r > 0) target = cursor - n;
    else if (e.key === 'ArrowDown' && r < n - 1) target = cursor + n;
    else if (e.key === ' ' || e.key === 'Enter') { rotate(cursor); e.preventDefault(); return; }
    if (target >= 0) { cursor = target; paint(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);

  level = 0; build();
  showOverlay('🔧 管道连接', '点击管道旋转 90°，让入口的水一路流到出口。连通后自动过关，旋转次数越少分数越高，共 3 关。', '开始', start);
})();
