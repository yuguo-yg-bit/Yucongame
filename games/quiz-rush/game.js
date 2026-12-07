(function () {
  'use strict';
  var ID = 'quiz-rush';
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

  var QS = [
    {q: '太阳系中体积最大的行星是？', a: ['木星', '土星', '地球', '火星'], k: 0},
    {q: '水的化学式是？', a: ['H₂O', 'CO₂', 'O₂', 'NaCl'], k: 0},
    {q: '中国最长的河流是？', a: ['长江', '黄河', '珠江', '黑龙江'], k: 0},
    {q: '光在真空中的速度约为？', a: ['30 万千米/秒', '3 万千米/秒', '300 万千米/秒', '150 万千米/秒'], k: 0},
    {q: '人体面积最大的器官是？', a: ['皮肤', '肝脏', '肺', '心脏'], k: 0},
    {q: '圆周率 π 的前三位数字是？', a: ['3.14', '3.15', '3.13', '3.16'], k: 0},
    {q: '下面哪个数是质数？', a: ['17', '15', '21', '27'], k: 0},
    {q: '地球自转一周大约需要？', a: ['24 小时', '12 小时', '30 天', '365 天'], k: 0},
    {q: '声音在哪种介质中传播最快？', a: ['钢铁', '空气', '水', '真空'], k: 0},
    {q: '维生素 C 主要存在于？', a: ['新鲜水果', '大米', '食用油', '食盐'], k: 0},
    {q: '“江南三大名楼”不包括下列哪座？', a: ['故宫', '黄鹤楼', '岳阳楼', '滕王阁'], k: 0},
    {q: '一年中白昼最长的节气是？', a: ['夏至', '冬至', '春分', '秋分'], k: 0}
  ];
  var idx = 0, combo = 0, locked = false, opts = [], total = 12;
  function ask() {
    locked = false;
    var item = QS[idx];
    var pairs = item.a.map(function (t, i) { return {t: t, ok: i === item.k}; });
    YG.shuffle(pairs); opts = pairs;
    $('quizQ').textContent = '第 ' + (idx + 1) + ' / ' + total + ' 题：' + item.q;
    var box = $('quizOpts'); box.innerHTML = '';
    pairs.forEach(function (o, i) {
      var b = document.createElement('button');
      b.className = 'quiz-opt'; b.textContent = (i + 1) + '. ' + o.t;
      b.setAttribute('data-i', i); box.appendChild(b);
    });
    extra(combo);
  }
  function answer(i) {
    if (!running || locked || !opts[i]) return;
    locked = true;
    if (opts[i].ok) { combo++; score += 10 + Math.min(combo, 5) * 2; YG.good(); }
    else { combo = 0; score = Math.max(0, score - 3); YG.bad(); }
    extra(combo); hud(); idx++;
    if (idx >= total) setTimeout(function () { finish('十二题全部作答。'); }, 600);
    else setTimeout(ask, 520);
  }
  function start() { begin(); idx = 0; combo = 0; extra(0); ask(); }
  $('quizOpts').addEventListener('click', function (e) {
    var b = e.target.closest('.quiz-opt'); if (b) answer(Number(b.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10); if (k >= 1 && k <= 4) answer(k - 1);
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
