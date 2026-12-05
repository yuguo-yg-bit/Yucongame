/* 游乐园大亨 · 设施建造 / 耐久损耗 / 票价调节 / 维修 / 每日结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'theme-park-sim';
  var RIDES = [
    { name: '旋转木马', icon: '🎠', cost: 160, upkeep: 8,  lv: 1, thrill: 3, cap: 18, wear: 6, tag: '亲子' },
    { name: '碰碰车',   icon: '🚗', cost: 220, upkeep: 12, lv: 1, thrill: 5, cap: 16, wear: 8, tag: '互动' },
    { name: '摩天轮',   icon: '🎡', cost: 340, upkeep: 18, lv: 2, thrill: 7, cap: 24, wear: 9, tag: '观光' },
    { name: '鬼屋',     icon: '👻', cost: 300, upkeep: 15, lv: 2, thrill: 8, cap: 14, wear: 10, tag: '探险' },
    { name: '激流勇进', icon: '🌊', cost: 400, upkeep: 22, lv: 3, thrill: 10, cap: 20, wear: 12, tag: '水上' },
    { name: '过山车',   icon: '🎢', cost: 520, upkeep: 30, lv: 3, thrill: 14, cap: 28, wear: 14, tag: '刺激' }
  ];
  var SLOTS = 15, MAX_DAY = 30;
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effPrice() { return Math.round(40 * S.priceMult); }

  function reset(started) {
    S = {
      coins: 1200, day: 1, rep: 45, visitors: 0, revenue: 0, profit: 0, level: 1,
      sel: 0, cursor: 0, demo: false, cells: [], dur: [], priceMult: 1, boost: 0,
      over: false, started: !!started
    };
    for (var i = 0; i < SLOTS; i++) { S.cells.push(-1); S.dur.push(0); }
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🎡 <b>乐园开张</b>：先建设施，再按「营业结算」。设施会损耗，记得按 M 维修。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function rank() {
    var appeal = workingAppeal();
    return clamp(1 + Math.floor((appeal + S.rep / 8) / 14), 1, 5);
  }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 12 + S.visitors * 2 + (rank() - 1) * 300 + S.revenue * 0.2));
  }
  function workingAppeal() {
    var a = 0;
    S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] > 0) a += RIDES[b].thrill; });
    return a;
  }
  function totalCap() {
    var c = 0;
    S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] > 0) c += RIDES[b].cap; });
    return c;
  }
  function builtCount() { return S.cells.filter(function (b) { return b >= 0; }).length; }
  function brokenCount() {
    var n = 0;
    S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] <= 0) n++; });
    return n;
  }
  function totalUpkeep() {
    var u = 0;
    S.cells.forEach(function (b) { if (b >= 0) u += RIDES[b].upkeep; });
    return u;
  }
  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（客流 ' + S.visitors + ' 人次，' + rank() + ' 星）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep;
    $('visitors').textContent = S.visitors;
    $('rank').textContent = new Array(rank() + 1).join('★');
    $('best').textContent = YG.best(ID) || 0;

    $('rideBar').innerHTML = RIDES.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="ride-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-r="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 惊险 ' + f.thrill) + '</small></button>';
    }).join('');

    $('parkGrid').innerHTML = S.cells.map(function (b, i) {
      var empty = b < 0;
      var broken = !empty && S.dur[i] <= 0;
      var cls = 'pslot' + (i === S.cursor ? ' cursor' : '') + (empty ? ' empty' : '') + (broken ? ' broken' : '');
      var dur = empty ? '' : '<span class="dur"><i class="' + (S.dur[i] <= 30 ? 'low' : '') + '" style="width:' + S.dur[i] + '%"></i></span>';
      return '<div class="' + cls + '" data-i="' + i + '">' +
        (empty ? '＋' : RIDES[b].icon + dur + '<span class="tag">' + RIDES[b].tag + '</span>') + '</div>';
    }).join('');

    $('priceVal').textContent = Math.round(S.priceMult * 100) + '%';
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';
    $('status').innerHTML = '设施 <b>' + builtCount() + '</b> 项 · 可用容量 <b>' + totalCap() + '</b> 人 · 吸引力 <b>' + workingAppeal() + '</b> · 票价 <b>¥' + effPrice() + '</b> · 日维护 <b>¥' + totalUpkeep() + '</b>' +
      (brokenCount() ? ' · 🔧 <b class="warn">' + brokenCount() + ' 项停运</b>' : '') +
      (S.boost > 0 ? ' · 🎊 <b>节假日</b>（' + S.boost + ' 天）' : '');
  }

  function select(f) {
    if (!S.started || S.over) return;
    if (RIDES[f].lv > S.level) return warn('该设施需要乐园 ' + RIDES[f].lv + ' 级');
    S.sel = f; S.demo = false; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i;
    var cur = S.cells[i];
    if (S.demo) {
      if (cur < 0) return warn('这里是空地，没有可拆除的设施');
      var refund = Math.floor(RIDES[cur].cost / 2);
      S.coins += refund; S.cells[i] = -1; S.dur[i] = 0;
      log('🧨 拆除 <b>' + RIDES[cur].name + '</b>，返还 ¥' + refund);
      YG.click(); render(); return;
    }
    if (cur >= 0) { log('ℹ️ 这里已有 <b>' + RIDES[cur].name + '</b>，按 X 可拆除。'); YG.click(); render(); return; }
    var f = S.sel;
    if (RIDES[f].lv > S.level) return warn('该设施需要乐园 ' + RIDES[f].lv + ' 级');
    if (S.coins < RIDES[f].cost) return warn('资金不足，建造需要 ¥' + RIDES[f].cost);
    S.coins -= RIDES[f].cost; S.cells[i] = f; S.dur[i] = 100;
    log('🏗️ 建成 <b>' + RIDES[f].name + '</b>，花费 ¥' + RIDES[f].cost);
    YG.good(); render();
  }

  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.priceMult + d * 0.1) * 10) / 10;
    nv = clamp(nv, 0.5, 1.8);
    if (nv === S.priceMult) return warn(d > 0 ? '已达涨价上限' : '已达降价下限');
    S.priceMult = nv; YG.click(); render();
  }

  function repairAll() {
    if (!S.started || S.over) return;
    var need = 0;
    S.cells.forEach(function (b, i) { if (b >= 0) need += 100 - S.dur[i]; });
    if (need <= 0) return warn('所有设施都完好，无需维修');
    var cost = Math.ceil(need * 1.2);
    if (S.coins < cost) return warn('维修需要 ¥' + cost + '，资金不足');
    S.coins -= cost;
    S.cells.forEach(function (b, i) { if (b >= 0) S.dur[i] = 100; });
    log('🔧 全面检修，花费 <b>¥' + cost + '</b>，所有设施焕然一新');
    YG.good(); render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    if (builtCount() === 0) return warn('请至少建一项游乐设施再营业');
    var appeal = workingAppeal();
    var cap = totalCap();
    var closed = (appeal <= 0 || cap <= 0); // 全部设施停运，今天闭园但照常推进（仍扣维护）
    if (closed) log('🔧 所有设施停运，今日闭园，收入为 0，按 M 维修后可重新开放');
    var rk = rank();
    var value = clamp(50 + appeal * 2 + rk * 4 - (S.priceMult - 1) * 50 - brokenCount() * 5, 10, 100);
    var demand = Math.round((S.rep - 18) * 1.4 + appeal * 4 + rk * 5 + (Math.random() - 0.5) * 12);
    if (S.boost > 0) demand = Math.round(demand * 1.5);
    var rate = clamp(value / 70, 0.25, 1);
    var visitors = Math.min(cap, Math.max(0, Math.round(demand * rate)));
    var income = visitors * effPrice();
    var upkeep = totalUpkeep();
    var profit = income - upkeep;
    S.coins += profit;
    S.visitors += visitors;
    S.revenue += income;
    S.profit += profit;

    var repDelta = Math.round((value - 62) / 8 + (brokenCount() ? -2 : 1) + (Math.random() - 0.5) * 2);
    repDelta = clamp(repDelta, -5, 5);
    S.rep = clamp(S.rep + repDelta, 0, 100);

    log('📅 <b>第 ' + S.day + ' 天</b>：客流 <b>' + visitors + '/' + cap + '</b>，门票 ¥' + income + ' − 维护 ¥' + upkeep + ' = <b>' + (profit >= 0 ? '+' : '') + '¥' + profit + '</b>，口碑 ' + (repDelta >= 0 ? '+' : '') + repDelta);

    // 设施损耗
    var worn = 0, broke = 0;
    S.cells.forEach(function (b, i) {
      if (b < 0) return;
      S.dur[i] -= RIDES[b].wear + YG.randInt(4);
      if (S.dur[i] <= 0) { S.dur[i] = 0; broke++; }
      else if (S.dur[i] <= 30) worn++;
    });
    if (broke) log('🔧 <b>' + broke + '</b> 项设施耐久耗尽停运，按 M 维修');
    else if (worn) log('⚙️ <b>' + worn + '</b> 项设施耐久偏低，尽快安排维修');

    var ev = YG.randInt(12);
    if (S.boost > 0) S.boost--;
    if (ev === 0) { S.boost = 3; log('🎊 节假日来临，接下来 <b>3 天</b>客流大增'); }
    else if (ev === 1) { S.coins += 220; log('🎟️ 团体票大卖，进账 <b>¥220</b>'); }
    else if (ev === 2) { S.rep = clamp(S.rep + 3, 0, 100); log('⭐ 游客好评如潮，口碑 <b>+3</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有游客投诉排队太久，口碑 <b>-2</b>'); }
    else if (ev === 4) { var idx = S.cells.findIndex(function (b) { return b >= 0; }); if (idx >= 0) { S.dur[idx] = Math.max(0, S.dur[idx] - 25); log('🌧️ 暴雨加速了设施损耗'); } }

    if (S.rep >= 60 && S.visitors >= 250 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，解锁摩天轮与鬼屋！'); YG.good(); }
    else if (S.rep >= 80 && S.visitors >= 1000 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，解锁激流勇进与过山车！'); YG.good(); }

    if (S.coins < 0) { finish('资金链断裂', '乐园无力支付维护与运营费用，被迫关门。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 70 && S.profit >= 3500 && rank() >= 4;
      finish(win ? '五星级乐园！' : '营业结束',
        win ? '游客从四面八方涌来，你的乐园成了当地的欢乐地标！' : '一个月过去，多建设施、及时维修、合理定价会更精彩。', win);
      return;
    }
    render();
  }

  $('rideBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-r]'); if (b) select(Number(b.getAttribute('data-r')));
  });
  $('parkGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
  });
  $('priceDown').addEventListener('click', function () { adjustPrice(-1); });
  $('priceUp').addEventListener('click', function () { adjustPrice(1); });
  $('repairBtn').addEventListener('click', repairAll);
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
    else if (k === 'ArrowRight') { S.cursor = Math.min(SLOTS - 1, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 5); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(SLOTS - 1, S.cursor + 5); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'm' || k === 'M') repairAll();
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
    else if (k === 'n' || k === 'N') nextDay();
  });

  reset(false);
})();
