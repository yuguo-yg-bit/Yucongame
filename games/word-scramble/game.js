(function () {
  'use strict';
  var ID = 'word-scramble';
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

  var WORDS = [
    {w: 'APPLE', h: '苹果'}, {w: 'BANANA', h: '香蕉'}, {w: 'ORANGE', h: '橙子'},
    {w: 'TIGER', h: '老虎'}, {w: 'ELEPHANT', h: '大象'}, {w: 'MONKEY', h: '猴子'},
    {w: 'GARDEN', h: '花园'}, {w: 'SCHOOL', h: '学校'}, {w: 'FRIEND', h: '朋友'},
    {w: 'MUSIC', h: '音乐'}, {w: 'RIVER', h: '河流'}, {w: 'PLANET', h: '行星'}
  ];
  var idx = 0, left = 60, locked = false, iv = 0, q = [];
  function scramble(w) {
    var a = w.split('');
    do { YG.shuffle(a); } while (a.join('') === w);
    return a.join('');
  }
  function ask() {
    locked = false;
    q = YG.shuffle(WORDS.slice()).slice(0, 4);
    var ans = q[0];
    $('scrHint').textContent = '提示：' + ans.h + '（' + ans.w.length + ' 个字母）';
    $('scrWord').textContent = scramble(ans.w);
    var box = $('scrOpts'); box.innerHTML = '';
    q.forEach(function (o, i) {
      var b = document.createElement('button');
      b.className = 'scr-opt'; b.textContent = (i + 1) + '. ' + o.w;
      b.setAttribute('data-i', i); box.appendChild(b);
    });
    extra((idx + 1) + '/10');
  }
  function answer(i) {
    if (!running || locked || !q[i]) return;
    locked = true;
    var ok = q[i].w === q[0].w;
    if (ok) { score += 10; YG.good(); } else { score = Math.max(0, score - 3); YG.bad(); }
    hud(); idx++;
    $('scrWord').textContent = ok ? '✓ ' + q[i].w : '✗ ' + q[0].w;
    if (idx >= 10) { clearInterval(iv); setTimeout(function () { finish('十题完成。'); }, 600); }
    else setTimeout(ask, 650);
  }
  function start() {
    begin(); idx = 0; left = 60; extra('1/10'); ask();
    clearInterval(iv);
    iv = setInterval(function () { if (running) left--; }, 1000);
  }
  $('scrOpts').addEventListener('click', function (e) {
    var b = e.target.closest('.scr-opt'); if (b) answer(Number(b.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10); if (k >= 1 && k <= 4) answer(k - 1);
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
