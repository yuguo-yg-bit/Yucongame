
(function () {
  'use strict';
  var ID = 'skyscraper-puzzle';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, t0 = 0;
  var N = 4, sol = [], vals = [], clues = {}, sel = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = vals.filter(function (v) { return v > 0; }).length + '/16';
  }
  function finish(win, msg) {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 全部正确！' : (isNew ? '🎉 新纪录！' : '挑战结束');
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function visible(arr) { var cnt = 0, mx = 0; for (var i = 0; i < arr.length; i++) if (arr[i] > mx) { mx = arr[i]; cnt++; } return cnt; }
  function gen() {
    var base = [1,2,3,4];
    for (var i = 3; i > 0; i--) { var j = YG.randInt(i + 1); var t = base[i]; base[i] = base[j]; base[j] = t; }
    sol = [];
    for (var r = 0; r < N; r++) { var row = []; for (var c = 0; c < N; c++) row.push(base[(c + r) % N]); sol.push(row); }
    vals = []; for (var k = 0; k < 16; k++) vals.push(0);
    clues = {};
    for (var rr = 0; rr < N; rr++) {
      var row = sol[rr], col = [sol[0][rr], sol[1][rr], sol[2][rr], sol[3][rr]];
      clues['L' + rr] = visible(row); clues['R' + rr] = visible(row.slice().reverse());
      clues['T' + rr] = visible(col); clues['B' + rr] = visible(col.slice().reverse());
    }
    sel = 0;
  }
  function paint(errs) {
    errs = errs || [];
    var g = $('spGrid'); g.innerHTML = '';
    function clue(t, key) { var d = document.createElement('div'); d.className = 'sp-clue'; d.textContent = clues[key]; g.appendChild(d); }
    clue('', 'corner');
    for (var c = 0; c < N; c++) clue('', 'T' + c);
    clue('', 'corner');
    for (var r = 0; r < N; r++) {
      clue('', 'L' + r);
      for (var c2 = 0; c2 < N; c2++) {
        var idx = r * N + c2;
        var d = document.createElement('div');
        d.className = 'sp-cell' + (idx === sel ? ' sel' : '') + (errs.indexOf(idx) >= 0 ? ' err' : '');
        d.textContent = vals[idx] || '';
        (function (ii) { d.addEventListener('click', function () { sel = ii; paint(); }); })(idx);
        g.appendChild(d);
      }
      clue('', 'R' + r);
    }
    clue('', 'corner');
    for (var c3 = 0; c3 < N; c3++) clue('', 'B' + c3);
    clue('', 'corner');
    hud();
  }
  function put(v) { if (!running) return; vals[sel] = v; YG.click(); paint(); }
  function check() {
    if (!running) return;
    var errs = [], i, r, c;
    for (i = 0; i < 16; i++) if (vals[i] !== sol[Math.floor(i / N)][i % N]) errs.push(i);
    if (errs.length) { score = Math.max(0, score - 2); YG.bad(); $('spMsg').textContent = '还有 ' + errs.length + ' 格不对'; paint(errs); hud(); return; }
    var secs = Math.round((Date.now() - t0) / 1000);
    score += Math.max(20, 230 - secs * 2); YG.good(); hud();
    finish(true, '用时 ' + secs + ' 秒，全部正确！');
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; t0 = Date.now();
    gen(); $('spMsg').textContent = '填 1~4，行列不重复，并满足四周的可见楼数';
    var pad = $('spPad'); pad.innerHTML = '';
    for (var i = 1; i <= 4; i++) (function (v) { var b = document.createElement('button'); b.textContent = v; b.addEventListener('click', function () { put(v); }); pad.appendChild(b); })(i);
    var clr = document.createElement('button'); clr.textContent = '×'; clr.addEventListener('click', function () { put(0); }); pad.appendChild(clr);
    paint();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k >= '1' && k <= '4') { put(parseInt(k, 10)); e.preventDefault(); }
    else if (k === 'Enter') { check(); e.preventDefault(); }
    else if (k === 'Backspace' || k === '0') { put(0); e.preventDefault(); }
    else if (k === 'ArrowRight') { sel = Math.min(15, sel + 1); paint(); e.preventDefault(); }
    else if (k === 'ArrowLeft') { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
    else if (k === 'ArrowDown') { sel = Math.min(15, sel + N); paint(); e.preventDefault(); }
    else if (k === 'ArrowUp') { sel = Math.max(0, sel - N); paint(); e.preventDefault(); }
  });
  $('spCheck').addEventListener('click', check);
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
