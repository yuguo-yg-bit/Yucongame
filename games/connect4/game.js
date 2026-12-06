(function () {
  'use strict';
  var ID = 'connect4';
  var $ = function (id) { return document.getElementById(id); };
  var C = 7, R = 6, g = [], turn = 1, cur = 3, over = false, busy = false;
  function hud() {
    var p1 = 0, p2 = 0;
    for (var c = 0; c < C; c++) for (var r = 0; r < R; r++) {
      if (g[c][r] === 1) p1++; else if (g[c][r] === 2) p2++;
    }
    $('score').textContent = p1; $('ai').textContent = p2;
    $('best').textContent = YG.best(ID) || '--';
  }
  function render() {
    var html = '';
    for (var c = 0; c < C; c++) {
      html += '<div class="c4-col' + (c === cur ? ' cur' : '') + '" data-c="' + c + '">';
      for (var r = 0; r < R; r++) {
        var v = g[c][r];
        html += '<div class="c4-cell' + (v === 1 ? ' p1' : v === 2 ? ' p2' : '') + '"></div>';
      }
      html += '</div>';
    }
    $('c4Board').innerHTML = html;
    Array.prototype.forEach.call($('c4Board').querySelectorAll('.c4-col'), function (el) {
      el.addEventListener('click', function () { cur = Number(el.getAttribute('data-c')); drop(cur); });
    });
  }
  function landing(c) { for (var r = 0; r < R; r++) if (g[c][r] === 0) return r; return -1; }
  function winAt(c, r, p) {
    var dirs = [[1,0],[0,1],[1,1],[1,-1]];
    for (var d = 0; d < 4; d++) {
      var n = 1, dc = dirs[d][0], dr = dirs[d][1], s, cc, rr;
      for (s = 1; s < 4; s++) { cc = c + dc*s; rr = r + dr*s; if (cc < 0 || cc >= C || rr < 0 || rr >= R || g[cc][rr] !== p) break; n++; }
      for (s = 1; s < 4; s++) { cc = c - dc*s; rr = r - dr*s; if (cc < 0 || cc >= C || rr < 0 || rr >= R || g[cc][rr] !== p) break; n++; }
      if (n >= 4) return true;
    }
    return false;
  }
  function full() { for (var c = 0; c < C; c++) if (landing(c) >= 0) return false; return true; }
  function findWin(p) {
    for (var c = 0; c < C; c++) {
      var r = landing(c); if (r < 0) continue;
      g[c][r] = p; var w = winAt(c, r, p); g[c][r] = 0;
      if (w) return c;
    }
    return -1;
  }
  function start() {
    g = [];
    for (var c = 0; c < C; c++) g[c] = new Array(R).fill(0);
    turn = 1; cur = 3; over = false; busy = false;
    $('overlay').classList.add('hidden'); render(); hud();
  }
  function drop(c) {
    if (over || busy || turn !== 1) return;
    var r = landing(c);
    if (r < 0) { YG.bad(); return; }
    g[c][r] = 1; YG.click();
    if (winAt(c, r, 1)) { finish(1); return; }
    if (full()) { finish(0); return; }
    turn = 2; busy = true; render(); hud();
    setTimeout(ai, 340);
  }
  function ai() {
    if (over) return;
    var m = findWin(2);
    if (m < 0) m = findWin(1);
    if (m < 0) {
      var order = [3,2,4,1,5,0,6], best = -1, bestScore = -1e9;
      for (var i = 0; i < order.length; i++) {
        var c = order[i], r = landing(c); if (r < 0) continue;
        var sc = r + Math.random() * 2;
        g[c][r] = 1; if (winAt(c, r, 1)) sc += 20; g[c][r] = 0;
        if (sc > bestScore) { bestScore = sc; best = c; }
      }
      m = best;
    }
    var rr = landing(m);
    if (rr >= 0) {
      g[m][rr] = 2; YG.tone(300, .08, 'triangle', .04);
      if (winAt(m, rr, 2)) { finish(2); return; }
      if (full()) { finish(0); return; }
    }
    turn = 1; busy = false; render(); hud();
  }
  function finish(w) {
    over = true; busy = false; render();
    var me = 0, ai = 0;
    for (var c = 0; c < C; c++) for (var r = 0; r < R; r++) { if (g[c][r] === 1) me++; else if (g[c][r] === 2) ai++; }
    var score = me * 10 + (w === 1 ? 200 : w === 0 ? 60 : 0);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = w === 1 ? '你赢了！' : w === 2 ? '电脑获胜' : '平局';
    $('ovText').textContent = '黄绿棋 ' + me + ' : 红棋 ' + ai + ' · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (over) return;
    if (e.key === 'ArrowLeft') { cur = Math.max(0, cur - 1); e.preventDefault(); render(); }
    else if (e.key === 'ArrowRight') { cur = Math.min(C - 1, cur + 1); e.preventDefault(); render(); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); drop(cur); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  start();
})();
