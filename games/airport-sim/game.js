/* 机场大亨 · 设施建造 / 航班接单 / 每日结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var FAC = [
    { name: '跑道', icon: '🛫', cost: 220, upkeep: 12, lv: 1, tag: '跑道' },
    { name: '登机口', icon: '🚪', cost: 110, upkeep: 6, lv: 1, tag: '廊桥' },
    { name: '商店', icon: '🏪', cost: 90, upkeep: 5, lv: 1, tag: '商店' },
    { name: '停车场', icon: '🅿️', cost: 80, upkeep: 4, lv: 1, tag: '车场' },
    { name: '塔台', icon: '🗼', cost: 200, upkeep: 10, lv: 2, tag: '塔台' },
    { name: '酒店', icon: '🏨', cost: 240, upkeep: 14, lv: 3, tag: '酒店' }
  ];
  var ROUTES = [
    { name: '短途航线', icon: '✈️', pax: [40, 70], fare: [12, 18], unit: 5 },
    { name: '远程航线', icon: '🛬', pax: [70, 120], fare: [26, 40], unit: 10 },
    { name: '旅游包机', icon: '🎫', pax: [50, 90], fare: [18, 28], unit: 7 }
  ];
  var PLOTS = 15, MAX_DAY = 30, KEY = 'airport_best';
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effFare(o) { return Math.max(1, Math.round(o.base * S.fareMult)); }

  function genOffers() {
    var out = [];
    for (var i = 0; i < 3; i++) {
      var r = ROUTES[YG.randInt(ROUTES.length)];
      var pax = YG.randInt(r.pax[1] - r.pax[0] + 1) + r.pax[0];
      if (S.boost) pax = Math.round(pax * 1.3);
      var fare = YG.randInt(r.fare[1] - r.fare[0] + 1) + r.fare[0];
      out.push({ name: r.name, icon: r.icon, pax: pax, base: fare, unit: r.unit });
    }
    S.boost = false;
    return out;
  }

  function reset(started) {
    S = {
      coins: 1200, day: 1, rep: 50, level: 1, sel: 0, cursor: 0, demo: false,
      cells: [], offers: [], taken: [false, false, false], fareMult: 1,
      fuel: 1, boost: false, revenue: 0, pax: 0, over: false, started: !!started
    };
    for (var i = 0; i < PLOTS; i++) S.cells.push(-1);
    S.offers = genOffers();
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🛫 <b>空港立项</b>：先建跑道与登机口，再从今日航班里挑单接。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function counts() {
    var c = [0, 0, 0, 0, 0, 0];
    S.cells.forEach(function (b) { if (b >= 0) c[b]++; });
    return c;
  }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 10 + S.revenue * 0.5 + S.pax * 3 + (S.level - 1) * 300));
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(KEY, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（累计旅客 ' + S.pax + ' 人，声望 ' + S.rep + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep;
    $('level').textContent = S.level;
    $('best').textContent = YG.best(KEY) || 0;

    $('facBar').innerHTML = FAC.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="fac-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-f="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 维护 ¥' + f.upkeep) + '</small></button>';
    }).join('');

    $('airGrid').innerHTML = S.cells.map(function (b, i) {
      var cls = 'aplot' + (i === S.cursor ? ' cursor' : '') + (b < 0 ? ' empty' : '');
      return '<div class="' + cls + '" data-i="' + i + '">' +
        (b < 0 ? '＋' : FAC[b].icon + '<span class="tag">' + FAC[b].tag + '</span>') + '</div>';
    }).join('');

    var c = counts(), slots = c[0] * 2, takenN = S.taken.filter(Boolean).length;
    $('offers').innerHTML = S.offers.map(function (o, i) {
      var fare = effFare(o), cost = Math.round(o.pax * o.unit * S.fuel);
      var dis = S.over || !S.started || (!S.taken[i] && (c[0] === 0 || takenN >= slots));
      return '<div class="offer"><div class="oi">' + o.icon + '</div>' +
        '<div class="on">' + o.name + '</div>' +
        '<div class="od">' + o.pax + ' 客 · 票价 ¥' + fare + '</div>' +
        '<div class="od">航油成本 ¥' + cost + '</div>' +
        '<button data-o="' + i + '" class="' + (S.taken[i] ? 'taken' : '') + '"' + (dis ? ' disabled' : '') + '>' +
        (S.taken[i] ? '✓ 已接单' : '接单 ' + ['Q', 'W', 'E'][i]) + '</button></div>';
    }).join('');

    $('fareVal').textContent = Math.round(S.fareMult * 100) + '%';
    var upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    $('status').innerHTML = '跑道 <b>' + c[0] + '</b>（每日 ' + slots + ' 班）· 登机口 <b>' + c[1] + '</b> · 商店 <b>' + c[2] + '</b> · 停车 <b>' + c[3] + '</b>' +
      ' · 已接 <b>' + takenN + '/' + slots + '</b> 班 · 日维护 <b>¥' + upkeep + '</b>' +
      (S.fuel > 1 ? ' · ⛽ <b>油价上涨</b>' : '') + (S.boost ? ' · 🎊 <b>旺季客流</b>' : '');
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';
  }

  function select(f) {
    if (!S.started || S.over) return;
    if (FAC[f].lv > S.level) return warn('该设施需要机场 ' + FAC[f].lv + ' 级');
    S.sel = f; S.demo = false; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i;
    var cur = S.cells[i];
    if (S.demo) {
      if (cur < 0) return warn('这里是空地，没有可拆除的设施');
      var refund = Math.floor(FAC[cur].cost / 2);
      S.coins += refund; S.cells[i] = -1;
      log('🧨 拆除 <b>' + FAC[cur].name + '</b>，返还 ¥' + refund);
      YG.click(); render(); return;
    }
    if (cur >= 0) { log('ℹ️ 这里已是 <b>' + FAC[cur].name + '</b>，按 X 进入拆除模式可清空。'); YG.click(); render(); return; }
    var f = S.sel;
    if (FAC[f].lv > S.level) return warn('该设施需要机场 ' + FAC[f].lv + ' 级');
    if (S.coins < FAC[f].cost) return warn('资金不足，建造需要 ¥' + FAC[f].cost);
    S.coins -= FAC[f].cost; S.cells[i] = f;
    log('🏗️ 建成 <b>' + FAC[f].name + '</b>，花费 ¥' + FAC[f].cost);
    YG.good(); render();
  }

  function take(j) {
    if (!S.started || S.over) return;
    if (j < 0 || j >= S.offers.length) return;
    if (!S.taken[j]) {
      var c = counts();
      if (c[0] === 0) return warn('请先在空地建造跑道');
      if (S.taken.filter(Boolean).length >= c[0] * 2) return warn('跑道班次已满，请增建跑道');
      S.taken[j] = true;
      log('✅ 接下 <b>' + S.offers[j].name + '</b>（' + S.offers[j].pax + ' 客），准备起飞。');
    } else {
      S.taken[j] = false;
      log('↩️ 取消 <b>' + S.offers[j].name + '</b> 的接单。');
    }
    YG.click(); render();
  }

  function adjustFare(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.fareMult + d * 0.1) * 10) / 10;
    nv = clamp(nv, 0.6, 1.6);
    if (nv === S.fareMult) return warn(d > 0 ? '已达票价上限' : '已达票价下限');
    S.fareMult = nv; YG.click(); render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    var c = counts(), upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    var chosen = S.offers.filter(function (_, i) { return S.taken[i]; });
    var gates = c[1], delays = Math.max(0, chosen.length - gates);
    var revenue = 0, pax = 0, repDelta = 0;

    if (!chosen.length) log('😴 今天没有安排航班，仅有设施支出。');
    chosen.forEach(function (o) {
      var fare = effFare(o);
      var load = clamp(1.15 - (fare / o.base - 1) * 1.6 + S.rep / 300 + c[5] * 0.08 - (S.fuel - 1) * 0.25 + (Math.random() - 0.5) * 0.2, 0.1, 1);
      var actual = Math.round(o.pax * load);
      revenue += actual * fare + actual * c[2] * 2;
      pax += actual;
      var onTime = Math.random() < clamp(0.72 + c[4] * 0.12 - delays * 0.07, 0.15, 0.98);
      repDelta += (fare <= o.base ? 1 : -1) + (onTime ? 0 : -2);
      log('🛫 <b>' + o.name + '</b>：' + actual + '/' + o.pax + ' 客，票收 ¥' + (actual * fare) + (onTime ? '，准点到达' : '，延误扣分'));
    });

    var parking = c[3] * 120;
    var flightCost = chosen.reduce(function (a, o) { return a + Math.round(o.pax * o.unit * S.fuel); }, 0);
    revenue += parking;
    var costs = upkeep + flightCost;
    S.coins += revenue - costs;
    S.revenue += revenue; S.pax += pax;
    S.rep = clamp(S.rep + repDelta, 0, 100);
    log('📅 <b>第 ' + S.day + ' 天</b>：旅客 <b>' + pax + '</b> 人，营收 ¥' + revenue + '（含停车 ¥' + parking + '），支出 ¥' + costs + '，声望 ' + (repDelta >= 0 ? '+' : '') + repDelta);

    var ev = YG.randInt(10);
    S.fuel = 1; S.boost = false;
    if (ev === 0) { S.fuel = 1.3; log('⛽ 航油涨价，明日航班成本上升 30%'); }
    else if (ev === 1) { S.boost = true; log('🎊 旅游旺季来临，明日航班客流更旺'); }
    else if (ev === 2) { S.rep = clamp(S.rep + 3, 0, 100); log('🏅 运营规范获表彰，声望 <b>+3</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep - 3, 0, 100); log('📢 旅客投诉增加，声望 <b>-3</b>'); }
    else if (ev === 4) { S.coins += 180; log('📺 机场广告赞助到账 <b>¥180</b>'); }

    if (S.rep >= 65 && S.pax >= 400 && S.level < 2) { S.level = 2; log('🌟 机场晋升 <b>2 级</b>，塔台已解锁！'); YG.good(); }
    else if (S.rep >= 82 && S.pax >= 1200 && S.level < 3) { S.level = 3; log('🌟 机场晋升 <b>3 级</b>，酒店已解锁！'); YG.good(); }

    if (S.coins < 0) { finish('资不抵债', '机场无力支付航油与维护费，宣告停运。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 55 && S.pax >= 1500;
      finish(win ? '空港枢纽！' : '经营结束',
        win ? '航线四通八达，你的机场成了城市的新名片！' : '一个月过去，多修跑道接单、控制票价、提升准点率会更好。', win);
      return;
    }
    S.offers = genOffers();
    S.taken = [false, false, false];
    render();
  }

  $('facBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (b) select(Number(b.getAttribute('data-f')));
  });
  $('airGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
  });
  $('offers').addEventListener('click', function (e) {
    var b = e.target.closest('[data-o]'); if (b) take(Number(b.getAttribute('data-o')));
  });
  $('fareDown').addEventListener('click', function () { adjustFare(-1); });
  $('fareUp').addEventListener('click', function () { adjustFare(1); });
  $('demoBtn').addEventListener('click', function () {
    if (!S.started || S.over) return;
    S.demo = !S.demo; YG.click(); render();
  });
  $('nextBtn').addEventListener('click', nextDay);
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '6') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { S.cursor = Math.max(0, S.cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { S.cursor = Math.min(PLOTS - 1, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 5); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(PLOTS - 1, S.cursor + 5); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === 'q' || k === 'Q') take(0);
    else if (k === 'w' || k === 'W') take(1);
    else if (k === 'e' || k === 'E') take(2);
    else if (k === '[') { adjustFare(-1); e.preventDefault(); }
    else if (k === ']') { adjustFare(1); e.preventDefault(); }
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
    else if (k === 'n' || k === 'N') nextDay();
  });

  reset(false);
})();
