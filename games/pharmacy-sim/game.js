(function () {
  'use strict';
  var ID = 'pharmacy-sim';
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

  var MEDS = [
    {n: '感冒药', c: 12, base: 26}, {n: '止痛药', c: 15, base: 32},
    {n: '维生素', c: 8, base: 18}, {n: '抗生素', c: 22, base: 48}
  ];
  var EVENTS = [
    {t: '平常的一天，客流稳定。', f: 1},
    {t: '换季降温，感冒药大热！', f: 1.5},
    {t: '周边写字楼体检，维生素走俏。', f: 1.3},
    {t: '阴雨连绵，顾客稀稀拉拉。', f: .75},
    {t: '社区义诊，口碑带来更多客流。', f: 1.25}
  ];
  var day = 1, cash = 5000, rep = 50, staff = 2, sel = 0, stocks = [20, 15, 25, 10], prices = [26, 32, 18, 48], ev = EVENTS[0];
  function net() { var v = cash; for (var i = 0; i < 4; i++) v += stocks[i] * MEDS[i].c; return v; }
  function paint() {
    $('pDay').textContent = day; $('pCash').textContent = '¥' + cash;
    $('pRep').textContent = rep; $('pStaff').textContent = staff;
    var box = $('pMeds'); box.innerHTML = '';
    MEDS.forEach(function (m, i) {
      var d = document.createElement('div');
      d.className = 'med' + (i === sel ? ' sel' : '');
      d.innerHTML = '<div class="nm">' + (i + 1) + '. ' + m.n + '<small>进价 ¥' + m.c + '</small></div>' +
        '<div>库存 ' + stocks[i] + '</div>' +
        '<div>售价 ¥' + prices[i] + '</div>' +
        '<div>毛利 ¥' + (prices[i] - m.c) + '</div>';
      d.setAttribute('data-i', i); box.appendChild(d);
    });
    $('pNews').textContent = ev.t;
  }
  function buy() {
    if (!running || cash < MEDS[sel].c * 10) { YG.bad(); return; }
    cash -= MEDS[sel].c * 10; stocks[sel] += 10; YG.good(); hud(); paint();
  }
  function price(d) { prices[sel] = Math.max(MEDS[sel].c, prices[sel] + d); paint(); }
  function hire() {
    if (!running || cash < 600) { YG.bad(); return; }
    cash -= 600; staff++; YG.good(); hud(); paint();
  }
  function next() {
    if (!running) return;
    var revenue = 0, served = 0, want = 0;
    for (var i = 0; i < 4; i++) {
      var ratio = prices[i] / MEDS[i].base;
      var demand = Math.round((6 + i * 2 + rep / 12) * ev.f * (ratio > 1.6 ? .35 : (ratio > 1.3 ? .7 : 1.15)));
      var sold = Math.min(stocks[i], demand);
      stocks[i] -= sold; revenue += sold * prices[i]; served += sold; want += demand;
    }
    var cost = staff * 120 + 100;
    cash += revenue - cost;
    rep += (want > 0 && served / want > .85) ? 2 : -2;
    rep = Math.max(0, Math.min(100, rep));
    YG.good();
    if (day >= 30) {
      score = Math.max(0, Math.round(net()));
      hud(); finish('30 天经营结束，净资产 ¥' + score + '。'); return;
    }
    day++; ev = EVENTS[YG.randInt(EVENTS.length)]; paint(); hud();
  }
  function start() {
    begin(); day = 1; cash = 5000; rep = 50; staff = 2; sel = 0;
    stocks = [20, 15, 25, 10]; prices = [26, 32, 18, 48];
    ev = EVENTS[0]; score = 0; hud(); paint();
  }
  $('pMeds').addEventListener('click', function (e) {
    var d = e.target.closest('.med'); if (d) { sel = Number(d.getAttribute('data-i')); paint(); }
  });
  $('pBuy').addEventListener('click', buy);
  $('pUp').addEventListener('click', function () { price(2); });
  $('pDown').addEventListener('click', function () { price(-2); });
  $('pHire').addEventListener('click', hire);
  $('pNext').addEventListener('click', next);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 4) { sel = k - 1; paint(); }
    else if (e.key === '[') price(-2);
    else if (e.key === ']') price(2);
    else if (e.key.toLowerCase() === 'b') buy();
    else if (e.key.toLowerCase() === 'h') hire();
    else if (e.key.toLowerCase() === 'n') next();
    else return;
    e.preventDefault();
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
