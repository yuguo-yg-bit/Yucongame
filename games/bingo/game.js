(function () {
  'use strict';
  var ID = 'bingo';
  var $ = function (id) { return document.getElementById(id); };
  var card = [], marked = [], called = [], cp = 0, level = 1, score = 0, lines = 0, over = false;
  var timer = 0, cur = 12, paused = false;

  function hud() {
    $('lines').textContent = lines; $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }
  function buildCard() {
    var pool = [];
    for (var i = 1; i <= 75; i++) pool.push(i);
    YG.shuffle(pool);
    card = pool.slice(0, 25); card[12] = 0;
    marked = new Array(25).fill(false); marked[12] = true;
    called = []; for (var j = 1; j <= 75; j++) called.push(j);
    YG.shuffle(called); cp = 0; cur = 12;
  }
  function render() {
    var html = '';
    for (var i = 0; i < 25; i++) {
      var v = card[i];
      html += '<div class="bg-cell' + (marked[i] ? ' mark' : '') + (i === cur ? ' cur' : '') + '" data-i="' + i + '"' +
        (v === 0 ? ' style="border-color:var(--lime)"' : '') + '>' + (v === 0 ? '★' : v) + '</div>';
    }
    $('bgCard').innerHTML = html;
    Array.prototype.forEach.call($('bgCard').children, function (el) {
      el.addEventListener('click', function () { var i = Number(el.getAttribute('data-i')); cur = i; tap(i); });
    });
  }
  function lineAt(i) {
    var r = Math.floor(i / 5), c = i % 5, ok = true;
    for (var k = 0; k < 5; k++) if (!marked[r * 5 + k]) ok = false;
    if (ok) return true;
    ok = true; for (var k2 = 0; k2 < 5; k2++) if (!marked[k2 * 5 + c]) ok = false;
    if (ok) return true;
    ok = true; for (var k3 = 0; k3 < 5; k3++) if (!marked[k3 * 5 + k3]) ok = false;
    if (ok) return true;
    ok = true; for (var k4 = 0; k4 < 5; k4++) if (!marked[k4 * 5 + (4 - k4)]) ok = false;
    return ok;
  }
  function checkLines() {
    var hit = false;
    for (var i = 0; i < 25; i++) if (!hit && lineAt(i)) hit = true;
    if (!hit) return;
    lines++; score += 120 + level * 40; YG.good(); hud();
    if (level >= 3) { finish(); return; }
    level++;
    $('bgCalled').textContent = '宾果！第 ' + level + ' 关开始';
    $('ovTitle').textContent = '宾果！';
    $('ovText').textContent = '连成一线，奖励 ' + (120 + (level - 1) * 40) + ' 分。第 ' + level + ' 关号码会更快。';
    $('ovAgain').textContent = '继续下一关';
    ovAction = function () { $('overlay').classList.add('hidden'); nextRound(); };
    paused = true;
    $('overlay').classList.remove('hidden');
    clearInterval(timer);
  }
  function tap(i) {
    if (over || paused || !called.length || cp === 0) return;
    var lastNum = called[cp - 1], v = card[i];
    if (v === 0 || marked[i]) { YG.bad(); return; }
    if (v !== lastNum) { YG.bad(); return; }
    marked[i] = true; score += 10; YG.click(); render(); hud(); checkLines();
  }
  function callNext() {
    if (over) return;
    if (cp >= called.length) { finish(); return; }
    var n = called[cp++];
    $('bgCalled').textContent = '本期号码：' + n;
    Array.prototype.forEach.call($('bgCard').children, function (el) { el.style.boxShadow = ''; });
    var found = card.indexOf(n);
    if (found >= 0 && !marked[found]) {
      Array.prototype.forEach.call($('bgCard').children, function (el, i) {
        if (i === found) el.style.boxShadow = 'inset 0 0 0 2px var(--gold)';
      });
    }
  }
  function nextRound() {
    paused = false; buildCard(); render(); hud();
    clearInterval(timer);
    timer = setInterval(callNext, Math.max(650, 1400 - level * 200));
    callNext();
  }
  function start() {
    score = 0; lines = 0; level = 1; over = false; paused = false;
    ovAction = start;
    $('overlay').classList.add('hidden'); nextRound();
  }
  function finish() {
    over = true; clearInterval(timer);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '宾果挑战结束';
    $('ovText').textContent = '完成 ' + lines + ' 条连线 · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; ovAction = start;
    $('overlay').classList.remove('hidden'); hud();
  }
  var ovAction = start;
  document.addEventListener('keydown', function (e) {
    if (over) return;
    var r = Math.floor(cur / 5), c = cur % 5;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(4, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(4, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { tap(cur); e.preventDefault(); return; }
    else return;
    e.preventDefault(); cur = r * 5 + c; render();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', function () { ovAction(); });
  hud(); start();
})();
