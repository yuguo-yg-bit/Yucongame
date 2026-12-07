
(function () {
  'use strict';
  var ID = 'kakuro';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, t0 = 0;
  var solution = [], vals = [], clueR = [], clueC = [], sel = 0, n = 3;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    var done = vals.filter(function (v) { return v > 0; }).length;
    $('extra').textContent = done + '/' + (n * n);
  }
  function finish(win, msg) {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 全部正确！' : (isNew ? '🎉 新纪录！' : '挑战结束');
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function makePuzzle() {
    // 生成一个拉丁方解
    var base = [1,2,3];
    for (var i = base.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = base[i]; base[i] = base[j]; base[j] = t; }
    solution = [];
    for (var r = 0; r < n; r++) {
      var row = [];
      for (var cc = 0; cc < n; cc++) row.push(base[(cc + r) % n]);
      solution.push(row);
    }
    clueR = solution.map(function (row) { return row.reduce(function (a, b) { return a + b; }, 0); });
    clueC = [];
    for (var c2 = 0; c2 < n; c2++) { var s = 0; for (var r2 = 0; r2 < n; r2++) s += solution[r2][c2]; clueC.push(s); }
    vals = []; for (var k = 0; k < n * n; k++) vals.push(0);
    sel = 0;
  }
  function paint(errCells) {
    var g = $('kkGrid'); g.innerHTML = '';
    errCells = errCells || [];
    for (var r = -1; r <= n; r++) {
      for (var c = -1; c <= n; c++) {
        var d = document.createElement('div');
        if (r === -1 || c === -1) {
          d.className = 'kk-cell clue';
          d.textContent = (r === -1 && c >= 0) ? '↓' + clueC[c] : (c === -1 && r >= 0) ? '→' + clueR[r] : '✦';
        } else {
          var idx = r * n + c;
          d.className = 'kk-cell' + (idx === sel ? ' sel' : '') + (errCells.indexOf(idx) >= 0 ? ' err' : '');
          d.textContent = vals[idx] || '';
          (function (ii) { d.addEventListener('click', function () { sel = ii; paint(); }); })(idx);
        }
        g.appendChild(d);
      }
    }
    hud();
  }
  function put(v) {
    if (!running) return;
    vals[sel] = v; YG.click(); paint();
  }
  function check() {
    if (!running) return;
    var errs = [], i;
    for (i = 0; i < n * n; i++) if (vals[i] !== solution[Math.floor(i / n)][i % n]) errs.push(i);
    if (errs.length) {
      score = Math.max(0, score - 2); YG.bad();
      $('kkMsg').textContent = '还有 ' + errs.length + ' 格不对，再想想';
      paint(errs); hud(); return;
    }
    var secs = Math.round((Date.now() - t0) / 1000);
    score += Math.max(20, 220 - secs * 2);
    YG.good(); hud();
    finish(true, '用时 ' + secs + ' 秒，全部正确！');
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; t0 = Date.now();
    makePuzzle(); $('kkMsg').textContent = '让每行、每列的和等于线索数字';
    var pad = $('kkPad'); pad.innerHTML = '';
    for (var i = 1; i <= 9; i++) {
      (function (v) { var b = document.createElement('button'); b.textContent = v; b.addEventListener('click', function () { put(v); }); pad.appendChild(b); })(i);
    }
    var clr = document.createElement('button'); clr.textContent = '×'; clr.addEventListener('click', function () { put(0); }); pad.appendChild(clr);
    paint();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k >= '1' && k <= '9') { put(parseInt(k, 10)); e.preventDefault(); }
    else if (k === 'Backspace' || k === '0') { put(0); e.preventDefault(); }
    else if (k === 'Enter') { check(); e.preventDefault(); }
    else if (k === 'ArrowRight') { sel = Math.min(n * n - 1, sel + 1); paint(); e.preventDefault(); }
    else if (k === 'ArrowLeft') { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
    else if (k === 'ArrowDown') { sel = Math.min(n * n - 1, sel + n); paint(); e.preventDefault(); }
    else if (k === 'ArrowUp') { sel = Math.max(0, sel - n); paint(); e.preventDefault(); }
  });
  $('kkCheck').addEventListener('click', check);
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
