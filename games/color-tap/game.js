
(function () {
  'use strict';
  var ID = 'color-tap';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, timer = 0;
  var target = '', combo = 0, timeLeft = 0;
  var COLORS = [{ k: 'r', n: '红色' }, { k: 'g', n: '绿色' }, { k: 'b', n: '蓝色' }, { k: 'y', n: '黄色' }];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = combo;
  }
  function finish() {
    running = false; clearInterval(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = '最终得分 ' + score + '，最高连击记录已计入得分' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function next() {
    target = COLORS[YG.randInt(COLORS.length)];
    $('ctTarget').textContent = '点『' + target.n + '』';
    $('ctTarget').style.color = target.k === 'r' ? '#ef4444' : target.k === 'g' ? '#22c55e' : target.k === 'b' ? '#60a5fa' : '#eab308';
    timeLeft = 100; $('ctBar').style.width = '100%';
  }
  function tap(k) {
    if (!running) return;
    if (k === target.k) {
      combo++; score += 10 + Math.min(20, combo * 2);
      YG.note(combo % 8); $('ctMsg').textContent = '正确！连击 ' + combo;
      next();
    } else {
      combo = 0; score = Math.max(0, score - 5); YG.bad();
      $('ctMsg').textContent = '点错了，连击中断';
    }
    hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; combo = 0; running = true;
    $('ctMsg').textContent = '看提示点对应颜色'; next(); hud();
    clearInterval(timer);
    timer = setInterval(function () {
      if (!running) return;
      timeLeft -= 2; $('ctBar').style.width = Math.max(0, timeLeft) + '%';
      if (timeLeft <= 0) { score = Math.max(0, score - 3); combo = 0; next(); hud(); }
    }, 60);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.ct-btn'), function (b) {
    b.addEventListener('click', function () { tap(b.getAttribute('data-c')); });
  });
  window.addEventListener('keydown', function (e) {
    var map = { r: 'r', g: 'g', b: 'b', y: 'y' };
    var k = e.key.toLowerCase();
    if (map[k]) tap(map[k]);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
