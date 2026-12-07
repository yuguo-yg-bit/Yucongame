
(function () {
  'use strict';
  var ID = 'futoshiki';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, t0 = 0;
  var N = 4, sol = [], vals = [], givens = [], ops = [], sel = 0;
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
  function gen() {
    var base = [1,2,3,4];
    for (var i = 3; i > 0; i--) { var j = YG.randInt(i + 1); var t = base[i]; base[i] = base[j]; base[j] = t; }
    sol = [];
    for (var r = 0; r < N; r++) { var row = []; for (var c = 0; c < N; c++) row.push(base[(c + r) % N]); sol.push(row); }
    vals = []; for (var k = 0; k < 16; k++) vals.push(0);
    givens = []; for (var g = 0; g < 7; g++) { var ii = YG.randInt(16); if (givens.indexOf(ii) < 0) givens.push(ii); }
    givens.forEach(function (ii) { vals[ii] = sol[Math.floor(ii / N)][ii % N]; });
    ops = [];
    for (var rr = 0; rr < N; rr++) for (var cc = 0; cc < N; cc++) {
      if (cc < N - 1) ops.push({ r: rr, c: cc, dir: 'h', sign: sol[rr][cc] < sol[rr][cc + 1] ? '<' : '>' });
      if (rr < N - 1) ops.push({ r: rr, c: cc, dir: 'v', sign: sol[rr][cc] < sol[rr + 1][cc] ? '<' : '>' });
    }
    sel = 0;
  }
  function paint(errs) {
    errs = errs || [];
    var g = $('fsGrid'); g.innerHTML = '';
    var opH = {}, opV = {};
    ops.forEach(function (o) { if (o.dir === 'h') opH[o.r + ',' + o.c] = o.sign; else opV[o.r + ',' + o.c] = o.sign; });
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var idx = r * N + c;
        var d = document.createElement('div');
        d.className = 'fs-cell' + (givens.indexOf(idx) >= 0 ? ' given' : '') + (idx === sel ? ' sel' : '') + (errs.indexOf(idx) >= 0 ? ' err' : '');
        d.textContent = vals[idx] || '';
        (function (ii) { d.addEventListener('click', function () { sel = ii; paint(); }); })(idx);
        g.appendChild(d);
        if (c < N - 1) { var h = document.createElement('div'); h.className = 'fs-op'; h.textContent = opH[r + ',' + c] || '·'; g.appendChild(h); }
      }
      if (r < N - 1) {
        for (var c2 = 0; c2 < N; c2++) {
          var v = document.createElement('div'); v.className = 'fs-op'; v.textContent = opV[r + ',' + c2] || '·'; g.appendChild(v);
          var e = document.createElement('div'); g.appendChild(e);
        }
      }
    }
    hud();
  }
  function put(v) {
    if (!running || givens.indexOf(sel) >= 0) { YG.bad(); return; }
    vals[sel] = v; YG.click(); paint();
  }
  function check() {
    if (!running) return;
    var errs = [], i;
    for (i = 0; i < 16; i++) if (vals[i] !== sol[Math.floor(i / N)][i % N]) errs.push(i);
    if (errs.length) { score = Math.max(0, score - 2); YG.bad(); $('fsMsg').textContent = '还有 ' + errs.length + ' 格不对'; paint(errs); hud(); return; }
    var secs = Math.round((Date.now() - t0) / 1000);
    score += Math.max(20, 230 - secs * 2); YG.good(); hud();
    finish(true, '用时 ' + secs + ' 秒，全部正确！');
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; t0 = Date.now();
    gen(); $('fsMsg').textContent = '填 1~4，行列不重复，并满足所有 < > 符号';
    var pad = $('fsPad'); pad.innerHTML = '';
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
  $('fsCheck').addEventListener('click', check);
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
