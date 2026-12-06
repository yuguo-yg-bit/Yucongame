(function () {
  'use strict';
  var ID = 'mastermind';
  var $ = function (id) { return document.getElementById(id); };
  var board = $('mmBoard'), pad = $('mmPad');
  var COL = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#06b6d4'];
  var code = [], guesses = [], input = [], row = 0, tries = 10, score = 0, running = false;

  function hud() { $('score').textContent = score; $('tries').textContent = tries; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    code = []; for (var i = 0; i < 4; i++) code.push(YG.randInt(6));
    guesses = []; input = []; row = 0; tries = 10; score = 0; running = true;
    $('overlay').classList.add('hidden'); buildPad(); hud(); render();
  }
  function buildPad() {
    pad.innerHTML = '';
    COL.forEach(function (c, i) {
      var b = document.createElement('button'); b.style.background = c; b.title = '颜色 ' + (i + 1);
      (function (k) { b.addEventListener('click', function () { add(k); }); })(i);
      pad.appendChild(b);
    });
  }
  function add(c) { if (!running || input.length >= 4) return; input.push(c); YG.click(); render(); }
  function del() { if (!running || !input.length) return; input.pop(); render(); }
  function submit() {
    if (!running || input.length < 4) { YG.bad(); return; }
    var exact = 0, color = 0, tmpC = code.slice(), tmpI = input.slice(), i;
    for (i = 0; i < 4; i++) if (tmpI[i] === tmpC[i]) { exact++; tmpI[i] = -1; tmpC[i] = -2; }
    for (i = 0; i < 4; i++) if (tmpI[i] >= 0) { var p = tmpC.indexOf(tmpI[i]); if (p >= 0) { color++; tmpC[p] = -2; } }
    guesses.push({ g: input.slice(), exact: exact, color: color });
    input = []; tries--;
    if (exact === 4) { score += tries * 100 + 200; finish(true); return; }
    row++; if (tries <= 0) finish(false);
    hud(); render();
  }
  function render() {
    board.innerHTML = '';
    var rows = [];
    for (var r = 0; r < 10; r++) {
      if (r < guesses.length) rows.push({ g: guesses[r].g, exact: guesses[r].exact, color: guesses[r].color, active: false });
      else if (r === row) rows.push({ g: input, exact: -1, color: -1, active: true });
      else rows.push({ g: [], exact: -1, color: -1, active: false });
    }
    rows.forEach(function (rr) {
      var el = document.createElement('div'); el.className = 'mm-row' + (rr.active ? ' active' : '');
      for (var k = 0; k < 4; k++) {
        var s = document.createElement('div'); s.className = 'mm-slot';
        if (rr.g[k] !== undefined) { s.style.background = COL[rr.g[k]]; s.style.borderColor = 'rgba(255,255,255,.5)'; }
        el.appendChild(s);
      }
      var fb = document.createElement('div'); fb.className = 'mm-fb';
      if (rr.exact >= 0) {
        for (var a = 0; a < rr.exact; a++) { var b = document.createElement('i'); b.className = 'b'; fb.appendChild(b); }
        for (var c = 0; c < rr.color; c++) { var w = document.createElement('i'); w.className = 'w'; fb.appendChild(w); }
      }
      el.appendChild(fb); board.appendChild(el);
    });
  }
  function finish(win) {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '猜中了！' : '机会用尽';
    $('ovText').textContent = (win ? '正确答案是 ' : '答案是 ') + code.map(function (c) { return '●'; }).join('') + ' · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '') + '\n（颜色：' + code.map(function (c) { return COL[c]; }).join(' ') + '）';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    if (win) YG.good(); else YG.bad();
  }
  $('mmDel').addEventListener('click', del);
  $('mmSubmit').addEventListener('click', submit);
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 6) { add(n - 1); e.preventDefault(); }
    else if (e.key === 'Backspace') { del(); e.preventDefault(); }
    else if (e.key === 'Enter') { submit(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
