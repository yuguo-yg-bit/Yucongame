(function () {
  'use strict';
  var ID = 'yahtzee';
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

  var CATS = [
    {k: '1', n: '一点'}, {k: '2', n: '二点'}, {k: '3', n: '三点'}, {k: '4', n: '四点'}, {k: '5', n: '五点'}, {k: '6', n: '六点'},
    {k: 'three', n: '三条'}, {k: 'four', n: '四条'}, {k: 'full', n: '葫芦'},
    {k: 'sstraight', n: '小顺'}, {k: 'lstraight', n: '大顺'}, {k: 'yahtzee', n: '五同'}, {k: 'chance', n: '机会'}
  ];
  var PIPS = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var dice = [1, 1, 1, 1, 1], hold = [false, false, false, false, false];
  var rolls = 0, turn = 0, used = {};
  function counts() { var c = [0, 0, 0, 0, 0, 0, 0]; dice.forEach(function (v) { c[v]++; }); return c; }
  function calc(k) {
    var c = counts(), sum = dice.reduce(function (a, b) { return a + b; }, 0);
    if (k === 'chance') return sum;
    if (/^[1-6]$/.test(k)) return c[+k] * +k;
    var mx = Math.max.apply(null, c.slice(1));
    if (k === 'three') return mx >= 3 ? sum : 0;
    if (k === 'four') return mx >= 4 ? sum : 0;
    if (k === 'full') return (mx === 3 && c.indexOf(2) > 0) ? 25 : 0;
    var uniq = dice.filter(function (v, i) { return dice.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
    var run = 1, best = 1;
    for (var i = 1; i < uniq.length; i++) { if (uniq[i] === uniq[i - 1] + 1) { run++; best = Math.max(best, run); } else run = 1; }
    if (k === 'sstraight') return best >= 4 ? 30 : 0;
    if (k === 'lstraight') return (best >= 5 && uniq.length === 5) ? 40 : 0;
    if (k === 'yahtzee') return mx === 5 ? 50 : 0;
    return 0;
  }
  function paint() {
    var box = $('yatDice'); box.innerHTML = '';
    dice.forEach(function (v, i) {
      var d = document.createElement('div');
      d.className = 'yat-die' + (hold[i] ? ' hold' : '');
      d.textContent = PIPS[v - 1]; d.setAttribute('data-i', i); box.appendChild(d);
    });
    var cats = $('yatCats'); cats.innerHTML = '';
    CATS.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'yat-cat'; b.setAttribute('data-k', o.k); b.disabled = !!used[o.k] || rolls === 0;
      b.innerHTML = o.n + '<b>' + (rolls ? calc(o.k) : '-') + '</b>'; cats.appendChild(b);
    });
    extra((turn + 1) + '/13');
  }
  function roll() {
    if (!running || rolls >= 3) return;
    rolls++;
    dice.forEach(function (v, i) { if (!hold[i]) dice[i] = 1 + YG.randInt(6); });
    YG.tone(300, .08, 'triangle', .05); paint();
  }
  function toggle(i) { hold[i] = !hold[i]; YG.click(); paint(); }
  function choose(k) {
    if (!running || rolls === 0 || used[k]) return;
    used[k] = true; score += calc(k); hud(); turn++;
    if (turn >= 13) { finish('十三轮结束，总分结算。'); return; }
    rolls = 0; hold = [false, false, false, false, false]; dice = [1, 2, 3, 4, 5]; paint();
  }
  function start() {
    begin(); dice = [1, 2, 3, 4, 5]; hold = [false, false, false, false, false];
    rolls = 0; turn = 0; used = {}; paint(); hud();
  }
  $('yatRoll').addEventListener('click', roll);
  $('yatDice').addEventListener('click', function (e) {
    var d = e.target.closest('.yat-die'); if (d) toggle(Number(d.getAttribute('data-i')));
  });
  $('yatCats').addEventListener('click', function (e) {
    var b = e.target.closest('.yat-cat'); if (b) choose(b.getAttribute('data-k'));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.code === 'Space') { e.preventDefault(); roll(); }
    else { var k = parseInt(e.key, 10); if (k >= 1 && k <= 5) toggle(k - 1); }
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
