(function () {
  'use strict';
  var ID = 'cookie-clicker';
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

  var BASE = [25, 60, 150], NM = ['强力点击', '自动点击', '自动工厂'];
  var power = 1, perSec = 0, lvl = [0, 0, 0], left = 60, iv = 0;
  function cost(i) { return BASE[i] * (lvl[i] + 1); }
  function paintUps() {
    var box = $('upgrades'); box.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      var b = document.createElement('button');
      b.className = 'up' + (score < cost(i) ? ' poor' : '');
      b.innerHTML = '<b>' + (i + 1) + '. ' + NM[i] + '</b>Lv.' + lvl[i] + ' · ' + cost(i) + ' 分';
      b.setAttribute('data-i', i); box.appendChild(b);
    }
  }
  function clickCookie() { score += power; hud(); paintUps(); YG.tone(520, .06, 'sine', .04); }
  function buy(i) {
    if (!running || i < 0 || i > 2 || score < cost(i)) return;
    score -= cost(i); lvl[i]++;
    if (i === 0) power += 5; else if (i === 1) perSec += 2; else perSec += 10;
    extra(perSec); hud(); paintUps(); YG.good();
  }
  function start() {
    begin(); power = 1; perSec = 0; lvl = [0, 0, 0]; left = 60;
    extra(0); paintUps(); hud();
    clearInterval(iv);
    iv = setInterval(function () {
      if (!running) return;
      if (perSec) { score += perSec; hud(); paintUps(); }
      left--;
      if (left <= 0) { clearInterval(iv); finish('60 秒结束。'); }
    }, 1000);
  }
  $('bigCookie').addEventListener('pointerdown', clickCookie);
  $('upgrades').addEventListener('click', function (e) {
    var b = e.target.closest('.up'); if (b) buy(Number(b.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.code === 'Space') { e.preventDefault(); clickCookie(); }
    else { var k = parseInt(e.key, 10); if (k >= 1 && k <= 3) buy(k - 1); }
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
