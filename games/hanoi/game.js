(function () {
  'use strict';
  var ID = 'hanoi';
  var $ = function (id) { return document.getElementById(id); };
  var pegs = [], sel = -1, moves = 0, score = 0, over = false, N = 4, cursor = 0;

  function hud() {
    $('moves').textContent = moves; $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    pegs = [[], [], []];
    for (var i = N; i >= 1; i--) pegs[0].push(i);
    sel = -1; moves = 0; over = false; cursor = 0;
    score = 300;
    $('overlay').classList.add('hidden'); render(); hud();
  }
  function render() {
    var html = '';
    for (var p = 0; p < 3; p++) {
      html += '<div class="hn-peg' + (p === sel ? ' sel' : '') + (p === cursor ? ' cur' : '') + '" data-p="' + p + '">';
      for (var i = 0; i < pegs[p].length; i++) {
        var d = pegs[p][i];
        var w = 42 + d * 15;
        var colors = ['#86efac','#4ade80','#22c55e','#a3e635','#bef264'];
        html += '<div class="hn-disk" style="width:' + w + 'px;background:' + colors[(d - 1) % colors.length] + '">' + d + '</div>';
      }
      html += '</div>';
    }
    $('hnPegs').innerHTML = html;
    Array.prototype.forEach.call($('hnPegs').children, function (el) {
      el.addEventListener('click', function () { choose(Number(el.getAttribute('data-p'))); });
    });
  }
  function choose(p) {
    if (over) return;
    cursor = p;
    if (sel < 0) {
      if (!pegs[p].length) { YG.bad(); return; }
      sel = p; YG.click(); render(); return;
    }
    if (sel === p) { sel = -1; render(); return; }
    var disk = pegs[sel][pegs[sel].length - 1], dest = pegs[p][pegs[p].length - 1];
    if (dest !== undefined && dest < disk) { YG.bad(); sel = -1; render(); return; }
    pegs[sel].pop(); pegs[p].push(disk); moves++;
    score = Math.max(10, 300 - moves * 8);
    sel = -1; YG.note(disk); render(); hud();
    if (pegs[2].length === N) finish();
  }
  function finish() {
    over = true;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '搬家成功！';
    $('ovText').textContent = '共 ' + moves + ' 步（理论最少 15 步）· 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (over) return;
    if (e.key === '1' || e.key === '2' || e.key === '3') { choose(Number(e.key) - 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cursor = Math.max(0, cursor - 1); render(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { cursor = Math.min(2, cursor + 1); render(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { choose(cursor); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
