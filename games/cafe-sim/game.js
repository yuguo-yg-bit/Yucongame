/* 咖啡馆物语 · 设备建造 / 菜单上架 / 每日结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'cafe-sim';
  var EQUIP = [
    { name: '咖啡机', icon: '☕', cost: 200, upkeep: 12, lv: 1, tag: '咖啡', yield: 20 },
    { name: '磨豆机', icon: '⚙️', cost: 160, upkeep: 8, lv: 1, tag: '磨豆', quality: 8 },
    { name: '烤箱', icon: '🥐', cost: 220, upkeep: 14, lv: 1, tag: '烘焙', taste: 4 },
    { name: '座位', icon: '🪑', cost: 100, upkeep: 5, lv: 1, tag: '座位', seats: 6 },
    { name: '绿植', icon: '🪴', cost: 120, upkeep: 4, lv: 2, tag: '绿植', charm: 3 },
    { name: '音响', icon: '🎵', cost: 180, upkeep: 9, lv: 3, tag: '音响', vibe: 5 }
  ];
  var DRINKS = [
    { name: '美式', icon: '☕', price: 18, cost: 5, lv: 1, weight: 3 },
    { name: '拿铁', icon: '🥛', price: 26, cost: 8, lv: 1, weight: 3 },
    { name: '卡布奇诺', icon: '🥛', price: 32, cost: 10, lv: 2, weight: 2 },
    { name: '手冲', icon: '🫖', price: 45, cost: 14, lv: 3, weight: 2 }
  ];
  var SLOTS = 15, MAX_DAY = 30;
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effPrice(d) { return Math.round(d.price * S.priceMult); }
  function counts() {
    var c = [0, 0, 0, 0, 0, 0];
    S.cells.forEach(function (b) { if (b >= 0) c[b]++; });
    return c;
  }

  function reset(started) {
    S = {
      coins: 900, day: 1, rep: 45, cups: 0, revenue: 0, profit: 0, level: 1,
      sel: 0, cursor: 0, demo: false, cells: [], on: [true, true, false, false],
      priceMult: 1, boost: 0, beanCrisis: false, over: false, started: !!started
    };
    for (var i = 0; i < SLOTS; i++) S.cells.push(-1);
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('☕ <b>小店开张</b>：先建咖啡机与座位，再挑饮品上架，准备好后点「营业结算」。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 10 + S.cups * 2 + (S.level - 1) * 300 + S.revenue * 0.2));
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（售出 ' + S.cups + ' 杯，口碑 ' + S.rep + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep;
    $('cups').textContent = S.cups;
    $('best').textContent = YG.best(ID) || 0;

    $('equipBar').innerHTML = EQUIP.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="equip-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-e="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 维护 ¥' + f.upkeep) + '</small></button>';
    }).join('');

    $('cafeGrid').innerHTML = S.cells.map(function (b, i) {
      var cls = 'cslot' + (i === S.cursor ? ' cursor' : '') + (b < 0 ? ' empty' : '');
      return '<div class="' + cls + '" data-i="' + i + '">' +
        (b < 0 ? '＋' : EQUIP[b].icon + '<span class="tag">' + EQUIP[b].tag + '</span>') + '</div>';
    }).join('');

    $('menuList').innerHTML = DRINKS.map(function (d, i) {
      var locked = d.lv > S.level;
      var on = S.on[i];
      return '<div class="dcard"><div class="di">' + d.icon + '</div>' +
        '<div class="dn">' + d.name + '</div>' +
        '<div class="dp">¥' + effPrice(d) + ' <span class="dc">/ 成本 ¥' + (S.beanCrisis ? Math.round(d.cost * 1.3) : d.cost) + '</span></div>' +
        '<button data-d="' + i + '" class="' + (on ? 'on' : '') + '"' + (locked ? ' disabled' : '') + '>' +
        (locked ? d.lv + ' 级解锁' : on ? '✓ 上架 (' + ['Q', 'W', 'E', 'T'][i] + ')' : '上架 (' + ['Q', 'W', 'E', 'T'][i] + ')') + '</button></div>';
    }).join('');

    $('priceVal').textContent = Math.round(S.priceMult * 100) + '%';
    var c = counts();
    var cap = Math.max(5, c[0] * EQUIP[0].yield);
    var seats = Math.max(6, c[3] * EQUIP[3].seats + c[4] * EQUIP[4].charm);
    var upkeep = c.reduce(function (a, n, i) { return a + n * EQUIP[i].upkeep; }, 0);
    var onCount = S.on.filter(Boolean).length;
    $('status').innerHTML = '咖啡机 <b>' + c[0] + '</b>（产能 ' + cap + ' 杯）· 座位 <b>' + c[3] + '</b>（客流上限 ' + seats + '）· 磨豆 <b>' + c[1] + '</b> · 烘焙 <b>' + c[2] + '</b>' +
      ' · 上架 <b>' + onCount + '</b> 款 · 日维护 <b>¥' + upkeep + '</b>' +
      (S.boost > 0 ? ' · 🔥 <b>网红探店</b>' : '') + (S.beanCrisis ? ' · 📈 <b>咖啡豆涨价</b>' : '');
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';
  }

  function select(f) {
    if (!S.started || S.over) return;
    if (EQUIP[f].lv > S.level) return warn('该设备需要咖啡馆 ' + EQUIP[f].lv + ' 级');
    S.sel = f; S.demo = false; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i;
    var cur = S.cells[i];
    if (S.demo) {
      if (cur < 0) return warn('这里是空地，没有可拆除的设备');
      var refund = Math.floor(EQUIP[cur].cost / 2);
      S.coins += refund; S.cells[i] = -1;
      log('🧨 拆除 <b>' + EQUIP[cur].name + '</b>，返还 ¥' + refund);
      YG.click(); render(); return;
    }
    if (cur >= 0) { log('ℹ️ 这里已放置 <b>' + EQUIP[cur].name + '</b>，按 X 进入拆除模式可清空。'); YG.click(); render(); return; }
    var f = S.sel;
    if (EQUIP[f].lv > S.level) return warn('该设备需要咖啡馆 ' + EQUIP[f].lv + ' 级');
    if (S.coins < EQUIP[f].cost) return warn('资金不足，建造需要 ¥' + EQUIP[f].cost);
    S.coins -= EQUIP[f].cost; S.cells[i] = f;
    log('🏗️ 添置 <b>' + EQUIP[f].name + '</b>，花费 ¥' + EQUIP[f].cost);
    YG.good(); render();
  }

  function toggleDrink(i) {
    if (!S.started || S.over) return;
    if (i < 0 || i >= DRINKS.length) return;
    if (DRINKS[i].lv > S.level) return warn('该饮品需要咖啡馆 ' + DRINKS[i].lv + ' 级研发');
    S.on[i] = !S.on[i];
    log((S.on[i] ? '✅ 上架 <b>' : '↩️ 下架 <b>') + DRINKS[i].name + '</b>。');
    YG.click(); render();
  }

  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.priceMult + d * 0.1) * 10) / 10;
    nv = clamp(nv, 0.6, 1.6);
    if (nv === S.priceMult) return warn(d > 0 ? '已达涨价上限' : '已达降价下限');
    S.priceMult = nv; YG.click(); render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    var c = counts();
    var cap = Math.max(5, c[0] * EQUIP[0].yield);
    var seats = Math.max(6, c[3] * EQUIP[3].seats + c[4] * EQUIP[4].charm);
    var listed = DRINKS.map(function (d, i) { return { d: d, i: i }; }).filter(function (x) { return S.on[x.i]; });
    if (!listed.length) return warn('请至少上架一款饮品再营业');

    var quality = 55 + c[1] * EQUIP[1].quality + c[2] * EQUIP[2].taste + c[4] * 2 + c[5] * 3 - (S.priceMult - 1) * 35;
    quality = clamp(quality, 10, 100);

    var traffic = Math.round((S.rep - 20) * 1.4 + seats * 2.6 + c[4] * EQUIP[4].charm + c[5] * EQUIP[5].vibe + (Math.random() - 0.5) * 10);
    traffic = clamp(traffic, 2, seats * 5);
    if (S.boost > 0) traffic = Math.round(traffic * 1.5);
    var demand = Math.min(traffic, cap);

    var wsum = listed.reduce(function (a, x) { return a + x.d.weight; }, 0);
    var sold = 0, income = 0, material = 0;
    listed.forEach(function (x) {
      var n = Math.round(demand * x.d.weight / wsum);
      var unitCost = S.beanCrisis ? Math.round(x.d.cost * 1.3) : x.d.cost;
      income += n * effPrice(x.d);
      material += n * unitCost;
      sold += n;
    });
    var upkeep = c.reduce(function (a, n, i) { return a + n * EQUIP[i].upkeep; }, 0);
    var profit = income - material - upkeep;
    S.coins += profit;
    S.cups += sold;
    S.revenue += income;
    S.profit += profit;

    var repDelta = Math.round((quality - 65) / 9 + (sold >= demand ? 1 : -1) + (Math.random() - 0.5) * 2);
    repDelta = clamp(repDelta, -5, 5);
    S.rep = clamp(S.rep + repDelta, 0, 100);

    log('📅 <b>第 ' + S.day + ' 天</b>：客流 ' + traffic + '，售出 <b>' + sold + '</b> 杯（品质 ' + Math.round(quality) + '），营收 ¥' + income + ' − 原料 ¥' + material + ' − 维护 ¥' + upkeep + ' = <b>' + (profit >= 0 ? '+' : '') + '¥' + profit + '</b>，口碑 ' + (repDelta >= 0 ? '+' : '') + repDelta);

    var ev = YG.randInt(12);
    S.beanCrisis = false;
    if (S.boost > 0) S.boost--;
    if (ev === 0) { S.boost = 3; log('🔥 网红探店！接下来 <b>3 天</b>客流大增'); }
    else if (ev === 1) { S.beanCrisis = true; log('📈 咖啡豆涨价，明日原料成本上升 30%'); }
    else if (ev === 2) { S.coins += 160; log('🏢 企业团单到账 <b>¥160</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep + 3, 0, 100); log('⭐ 顾客好评如潮，口碑 <b>+3</b>'); }
    else if (ev === 4) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有顾客投诉等待太久，口碑 <b>-2</b>'); }

    if (S.rep >= 60 && S.cups >= 250 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，解锁卡布奇诺与绿植！'); YG.good(); }
    else if (S.rep >= 80 && S.cups >= 800 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，解锁手冲与音响！'); YG.good(); }

    if (S.coins < 0) { finish('资金周转不灵', '咖啡馆无力支付原料与维护费，只好关门歇业。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 60 && S.profit >= 3000;
      finish(win ? '人气咖啡馆！' : '营业结束',
        win ? '回头客络绎不绝，你的小店成了街区的人气地标！' : '一个月过去，多添座位、提升品质、合理定价会更红火。', win);
      return;
    }
    render();
  }

  $('equipBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-e]'); if (b) select(Number(b.getAttribute('data-e')));
  });
  $('cafeGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
  });
  $('menuList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-d]'); if (b) toggleDrink(Number(b.getAttribute('data-d')));
  });
  $('priceDown').addEventListener('click', function () { adjustPrice(-1); });
  $('priceUp').addEventListener('click', function () { adjustPrice(1); });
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
    else if (k === 'q' || k === 'Q') toggleDrink(0);
    else if (k === 'w' || k === 'W') toggleDrink(1);
    else if (k === 'e' || k === 'E') toggleDrink(2);
    else if (k === 't' || k === 'T') toggleDrink(3);
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
    else if (k === 'n' || k === 'N') nextDay();
  });

  reset(false);
})();
