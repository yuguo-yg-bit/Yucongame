(function () {
  'use strict';
  var ID = 'color-sort';
  var $ = function (id) { return document.getElementById(id); };
  var area = $('tubeArea'), CAP = 4;
  var COL = ['#f43f5e', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#06b6d4', '#f97316'];
  var tubes = [], sel = -1, moves = 0, score = 0, running = false;

  function hud() { $('score').textContent = score; $('moves').textContent = moves; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    var colors = COL.slice(0, 5), pool = [], i, j;
    for (i = 0; i < 5; i++) for (j = 0; j < CAP; j++) pool.push(i);
    for (i = pool.length - 1; i > 0; i--) { j = YG.randInt(i + 1); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    tubes = [];
    for (i = 0; i < 5; i++) tubes.push(pool.slice(i * CAP, (i + 1) * CAP));
    tubes.push([]); tubes.push([]);
    sel = -1; moves = 0; score = 0; running = true;
    $('overlay').classList.add('hidden'); hud(); render();
  }
  function render() {
    area.innerHTML = '';
    tubes.forEach(function (tube, idx) {
      var el = document.createElement('div');
      el.className = 'tube' + (sel === idx ? ' sel' : '');
      for (var k = 0; k < CAP; k++) {
        var seg = document.createElement('div'); seg.className = 'seg';
        if (k < tube.length) { seg.style.background = COL[tube[k]]; }
        el.appendChild(seg);
      }
      (function (i) { el.addEventListener('click', function () { tap(i); }); })(idx);
      area.appendChild(el);
    });
  }
  function topColor(t) { return t.length ? t[t.length - 1] : -1; }
  function topRun(t) { if (!t.length) return 0; var c = t[t.length - 1], n = 1; while (n < t.length && t[t.length - 1 - n] === c) n++; return n; }
  function tap(i) {
    if (!running) return;
    if (sel < 0) { if (tubes[i].length) { sel = i; YG.click(); render(); } return; }
    if (sel === i) { sel = -1; render(); return; }
    var src = tubes[sel], dst = tubes[i];
    if (!src.length) { sel = -1; render(); return; }
    var c = topColor(src), run = topRun(src), space = CAP - dst.length;
    if ((dst.length === 0 || topColor(dst) === c) && space >= run) {
      for (var k = 0; k < run; k++) { dst.push(c); src.pop(); }
      moves++; score = Math.max(20, 800 - moves * 10); YG.tone(520 + run * 40, .08, 'sine', .06);
      sel = -1; hud(); render();
      if (won()) finish();
    } else { sel = i; YG.bad(); render(); }
  }
  function won() {
    var seen = {};
    for (var i = 0; i < tubes.length; i++) {
      var t = tubes[i]; if (!t.length) continue;
      if (t.length !== CAP) return false;
      var c = t[0]; for (var j = 1; j < t.length; j++) if (t[j] !== c) return false;
      if (seen[c]) return false; seen[c] = 1;
    }
    return Object.keys(seen).length === 5;
  }
  function finish() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '归拢完成！'; $('ovText').textContent = '用了 ' + moves + ' 步，得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 7) { tap(n - 1); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
