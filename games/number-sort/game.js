
(function () {
  'use strict';
  var ID = 'number-sort';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, t0 = 0, cur = 1, nums = [];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = (cur - 1) + '/25';
  }
  function finish(win, msg) {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 全部完成！' : (isNew ? '🎉 新纪录！' : '挑战结束');
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var g = $('nsGrid'); g.innerHTML = '';
    nums.forEach(function (v) {
      var d = document.createElement('div');
      d.className = 'ns-cell' + (v < cur ? ' done' : '');
      d.textContent = v;
      d.addEventListener('click', function () { tap(v); });
      g.appendChild(d);
    });
    hud();
  }
  function tap(v) {
    if (!running) return;
    if (v === cur) {
      cur++; YG.note(v % 8); $('nsMsg').textContent = '很好，下一个 ' + cur;
      if (cur > 25) {
        var secs = Math.round((Date.now() - t0) / 1000);
        score += Math.max(30, 320 - secs * 3);
        YG.good(); hud(); finish(true, '用时 ' + secs + ' 秒，全部点完！');
        return;
      }
    } else { score = Math.max(0, score - 3); YG.bad(); $('nsMsg').textContent = '点错了！应该点 ' + cur; }
    paint();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; t0 = Date.now(); cur = 1;
    nums = []; for (var i = 1; i <= 25; i++) nums.push(i);
    for (var j = nums.length - 1; j > 0; j--) { var k = YG.randInt(j + 1); var t = nums[j]; nums[j] = nums[k]; nums[k] = t; }
    $('nsMsg').textContent = '从 1 开始依次点击'; paint();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key >= '0' && e.key <= '9') { tap(parseInt(e.key, 10)); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
