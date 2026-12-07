(function () {
  'use strict';
  var ID = 'post-office-sim';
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

  var ROUTES = [{n: '同城', fee: 18}, {n: '跨省', fee: 32}, {n: '国际', fee: 65}];
  var day = 1, cash = 5000, rep = 50, staff = 2, queue = [], loads = [0, 0, 0], ads = 0;
  function capacity() { return staff * 4; }
  function paint() {
    $('oDay').textContent = day; $('oCash').textContent = '¥' + cash;
    $('oRep').textContent = rep; $('oStaff').textContent = staff;
    if (queue.length) {
      var p = queue[0];
      $('oPkg').textContent = '寄往「' + ROUTES[p.r].n + '」的包裹 · ' + p.w + ' kg';
    } else { $('oPkg').textContent = '今日包裹已全部分拣完'; }
    $('oQueue').textContent = '今日还有 ' + queue.length + ' 件待分拣　·　各线运力 ' + capacity() + ' 件';
    var box = $('oRoutes'); box.innerHTML = '';
    ROUTES.forEach(function (r, i) {
      var b = document.createElement('button');
      b.className = 'route'; b.setAttribute('data-i', i);
      b.innerHTML = '<b>' + (i + 1) + '. ' + r.n + '</b>¥' + r.fee + '/件<small>' + loads[i] + ' / ' + capacity() + ' 件</small>';
      box.appendChild(b);
    });
  }
  function assign(i) {
    if (!running || !queue.length) return;
    var p = queue.shift(); loads[i]++; YG.click(); paint();
  }
  function hire() {
    if (!running || cash < 600) { YG.bad(); return; }
    cash -= 600; staff++; YG.good(); hud(); paint();
  }
  function advertise() {
    if (!running || cash < 400) { YG.bad(); return; }
    cash -= 400; ads++; YG.good(); hud(); paint();
  }
  function next() {
    if (!running) return;
    var revenue = 0, delivered = 0;
    for (var i = 0; i < 3; i++) {
      var ok = Math.min(loads[i], capacity());
      revenue += ok * ROUTES[i].fee; delivered += ok;
      if (loads[i] > capacity()) rep -= (loads[i] - capacity()) * 2;
    }
    var cost = staff * 90 + 120;
    cash += revenue - cost;
    rep += delivered >= 6 ? 2 : -1;
    rep = Math.max(0, Math.min(100, rep));
    if (queue.length) rep -= queue.length * 2;
    rep = Math.max(0, rep);
    if (day >= 30) {
      score = Math.max(0, Math.round(cash + rep * 20));
      hud(); finish('30 天经营结束，总资产 ¥' + score + '。'); return;
    }
    day++;
    var count = 5 + YG.randInt(5) + Math.floor(rep / 30) + ads;
    queue = [];
    for (var j = 0; j < count; j++) queue.push({r: YG.randInt(3), w: 1 + YG.randInt(5)});
    loads = [0, 0, 0]; paint(); hud(); YG.good();
  }
  function start() {
    begin(); day = 1; cash = 5000; rep = 50; staff = 2; ads = 0; score = 0;
    queue = []; for (var j = 0; j < 7; j++) queue.push({r: YG.randInt(3), w: 1 + YG.randInt(5)});
    loads = [0, 0, 0]; hud(); paint();
  }
  $('oRoutes').addEventListener('click', function (e) {
    var b = e.target.closest('.route'); if (b) assign(Number(b.getAttribute('data-i')));
  });
  $('oHire').addEventListener('click', hire);
  $('oAds').addEventListener('click', advertise);
  $('oNext').addEventListener('click', next);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 3) assign(k - 1);
    else if (e.key.toLowerCase() === 'h') hire();
    else if (e.key.toLowerCase() === 'n') next();
    else return;
    e.preventDefault();
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
