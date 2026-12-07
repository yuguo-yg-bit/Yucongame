(function () {
  'use strict';
  var ID = 'crossword-mini';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, raf = 0, timer = 0, bestAtStart = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function extra(v) { $('extra').textContent = v; }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function begin() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; hud();
  }

  var VALID = {};
  [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,2],[2,0],[2,1],[2,2],[2,3],[2,4]].forEach(function (p) { VALID[p[0] + ',' + p[1]] = 1; });
  var SOL = {'0,0':'A','0,1':'P','0,2':'P','0,3':'L','0,4':'E','1,0':'N','1,2':'I','2,0':'T','2,1':'I','2,2':'G','2,3':'E','2,4':'R'};
  var cells = [], cur = -1, left = 90, iv = 0;
  function paint() {
    for (var i = 0; i < cells.length; i++) {
      cells[i].classList.toggle('sel', i === cur);
      if (VALID[Math.floor(i / 5) + ',' + (i % 5)]) cells[i].textContent = cells[i].getAttribute('data-v') || '';
    }
    var filled = 0;
    Object.keys(VALID).forEach(function (k) {
      var p = k.split(','), el = cells[+p[0] * 5 + +p[1]];
      if (el.getAttribute('data-v')) filled++;
    });
    extra(filled + '/12');
  }
  function build() {
    var grid = $('cwGrid'); grid.innerHTML = ''; cells = [];
    for (var r = 0; r < 5; r++) for (var col = 0; col < 5; col++) {
      var d = document.createElement('div');
      var ok = VALID[r + ',' + col];
      d.className = 'cw-cell' + (ok ? '' : ' off'); d.setAttribute('data-i', r * 5 + col);
      if (ok) d.setAttribute('data-v', '');
      grid.appendChild(d); cells.push(d);
    }
    var keys = $('cwKeys'); keys.innerHTML = '';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (ch) {
      var b = document.createElement('button');
      b.className = 'cw-key'; b.textContent = ch; b.setAttribute('data-ch', ch); keys.appendChild(b);
    });
    var del = document.createElement('button');
    del.className = 'cw-key'; del.textContent = '⌫'; del.setAttribute('data-ch', ''); keys.appendChild(del);
  }
  function type(ch) {
    if (!running || cur < 0) return;
    var el = cells[cur];
    if (!el || !VALID[Math.floor(cur / 5) + ',' + (cur % 5)]) return;
    el.setAttribute('data-v', ch); YG.click();
    var order = Object.keys(VALID).map(function (k) { var p = k.split(','); return +p[0] * 5 + +p[1]; }).sort(function (a, b) { return a - b; });
    var at = order.indexOf(cur);
    if (ch && at >= 0 && at < order.length - 1) cur = order[at + 1];
    paint();
  }
  function check() {
    if (!running) return;
    var correct = 0;
    Object.keys(SOL).forEach(function (k) {
      var p = k.split(','), el = cells[+p[0] * 5 + +p[1]];
      if (el.getAttribute('data-v') === SOL[k]) correct++;
    });
    score = correct * 10; hud();
    finish('填对 ' + correct + ' / 12 个字母。');
  }
  function start() {
    begin(); cur = -1; left = 90; build(); paint(); hud();
    clearInterval(iv);
    iv = setInterval(function () { if (running) left--; }, 1000);
  }
  $('cwGrid').addEventListener('click', function (e) {
    var el = e.target.closest('.cw-cell'); if (!el || el.classList.contains('off')) return;
    cur = Number(el.getAttribute('data-i')); paint();
  });
  $('cwKeys').addEventListener('click', function (e) {
    var b = e.target.closest('.cw-key'); if (b) type(b.getAttribute('data-ch'));
  });
  $('cwCheck').addEventListener('click', check);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'Backspace') { e.preventDefault(); type(''); }
    else if (/^[a-zA-Z]$/.test(e.key)) type(e.key.toUpperCase());
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
