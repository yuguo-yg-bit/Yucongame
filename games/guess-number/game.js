(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var max = 7, target = 0, lo = 1, hi = 100, tries = 0, over = false;

  function bestTries() { var b = YG.best('guessnumber_best'); return b ? 101 - b : 0; }
  function updateHud() {
    $('chances').textContent = Math.max(0, max - tries);
    $('rangeBox').textContent = lo + '-' + hi;
    $('best').textContent = bestTries() ? bestTries() + ' 次' : '--';
  }
  function reset() {
    target = 1 + YG.randInt(100); lo = 1; hi = 100; tries = 0; over = false;
    $('gin').value = ''; $('gin').disabled = false; $('guessBtn').disabled = false;
    $('feedback').textContent = '输入 1 - 100 的数开始';
    $('feedback').style.color = 'var(--lime)';
    $('history').textContent = '';
    $('overlay').classList.add('hidden');
    updateHud();
    setTimeout(function () { $('gin').focus(); }, 60);
  }
  function finish(win) {
    over = true; $('gin').disabled = true; $('guessBtn').disabled = true;
    $('ovIcon').textContent = win ? '🎉' : '😵';
    $('ovTitle').textContent = win ? '猜中了！' : '机会用完了';
    $('ovText').textContent = '秘密数字是 ' + target + '，你用了 ' + tries + ' 次。' + (win && (!bestTries() || tries < bestTries()) ? ' 🎉 新纪录！' : '');
    if (win) YG.best('guessnumber_best', 101 - tries);
    $('ovAgain').textContent = '再来一局';
    $('overlay').classList.remove('hidden');
    updateHud();
  }
  function guess() {
    if (over) return;
    var v = parseInt($('gin').value, 10);
    if (isNaN(v) || v < lo || v > hi) {
      $('feedback').textContent = '请输入 ' + lo + ' - ' + hi + ' 之间的数';
      $('feedback').style.color = '#ff8a8a'; YG.bad(); return;
    }
    tries++;
    var prev = $('history').textContent;
    $('history').textContent = (prev ? prev + '  ' : '') + v;
    $('gin').value = '';
    if (v === target) { $('feedback').textContent = '🎯 就是 ' + v + '！'; YG.good(); finish(true); return; }
    if (v < target) { lo = Math.max(lo, v + 1); $('feedback').textContent = '⬆ 大一点，' + v + ' 太小了'; }
    else { hi = Math.min(hi, v - 1); $('feedback').textContent = '⬇ 小一点，' + v + ' 太大了'; }
    $('feedback').style.color = 'var(--text)';
    YG.tone(440, .08, 'triangle', .05);
    updateHud();
    if (tries >= max) finish(false);
  }
  $('guessBtn').addEventListener('click', guess);
  $('gin').addEventListener('keydown', function (e) { if (e.key === 'Enter') guess(); });
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  document.querySelectorAll('[data-lv]').forEach(function (b) {
    b.addEventListener('click', function () {
      max = { easy: 10, normal: 7, hard: 5 }[b.dataset.lv] || 7;
      document.querySelectorAll('[data-lv]').forEach(function (x) { x.classList.toggle('on', x === b); });
      reset();
    });
  });
  reset();
})();
