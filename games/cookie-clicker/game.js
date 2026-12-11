/* 玉国游戏 · 点击大师：烘焙工坊帝国
 * 30 天经营 / 原料行情 / 配方排产 / 顾客排队 / 定价决策 / 设备雇员 / 口碑 / 破产结局 */
(function () {
  'use strict';
  var ID = 'cookie-clicker';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = ID + '_meta';

  // ---------- 永久存档（跨局） ----------
  var meta = (function () {
    var m = { total: 0, bestDay: 0, ach: {}, recipes: { original: 1 } };
    try { var p = JSON.parse(localStorage.getItem('yuconfin_' + KEY)); if (p) {
      m.total = p.total || 0; m.bestDay = p.bestDay || 0; m.ach = p.ach || {}; m.recipes = p.recipes || { original: 1 };
    } } catch (e) {}
    return m;
  })();
  function saveMeta() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var ING = [
    { k: 'flour', n: '面粉', e: '🌾', base: 3 }, { k: 'sugar', n: '糖', e: '🍬', base: 2 },
    { k: 'butter', n: '黄油', e: '🧈', base: 5 }, { k: 'egg', n: '鸡蛋', e: '🥚', base: 4 }
  ];
  var RECIPES = [
    { k: 'original', n: '原味饼干', e: '🍪', cost: { flour: 2, sugar: 1 }, price: 14, time: 4, yield: 3, unlock: 0 },
    { k: 'choco', n: '巧克力脆', e: '🍫', cost: { flour: 2, sugar: 1, butter: 1 }, price: 22, time: 6, yield: 3, unlock: 300 },
    { k: 'jam', n: '果酱酥', e: '🍓', cost: { flour: 2, egg: 1, sugar: 1 }, price: 28, time: 7, yield: 3, unlock: 800 },
    { k: 'festival', n: '节日礼盒', e: '🎁', cost: { flour: 2, sugar: 1, butter: 1, egg: 1 }, price: 40, time: 9, yield: 2, unlock: 1500 }
  ];
  var TIERS = [
    { k: 'low', n: '低价走量', m: .75, patience: 1.2 }, { k: 'fair', n: '平价经营', m: 1, patience: 1 },
    { k: 'high', n: '高价利润', m: 1.45, patience: .75 }
  ];
  var ACH = [
    { k: 'first', n: '开张大吉', d: '完成第一天营业' }, { k: 'day10', n: '渐入佳境', d: '经营到第 10 天' },
    { k: 'rich', n: '日进斗金', d: '单日营收 ≥300' }, { k: 'rep80', n: '街坊称赞', d: '口碑达到 80' },
    { k: 'allrecipe', n: '配方大师', d: '解锁全部配方' }, { k: 'survive', n: '烘焙帝国', d: '撑过第 30 天' }
  ];
  var EVENTS = [
    { n: '美食博主探店', d: '口碑 +8', f: function (S) { S.rep += 8; } },
    { n: '黄油供应商涨价', d: '黄油明日 ×1.5', f: function (S) { S.shock.butter = 1.5; } },
    { n: '烤箱故障', d: '维修 −¥60', f: function (S) { S.cash -= 60; } },
    { n: '社区节日', d: '明日客流 +4', f: function (S) { S.extraFlow = 4; } },
    { n: '同行竞争', d: '口碑 −5', f: function (S) { S.rep -= 5; } },
    { n: '原料丰收', d: '面粉明日 ×0.7', f: function (S) { S.shock.flour = .7; } }
  ];

  var S = null, raf = 0, last = 0, customerT = 0, toastT = 0, running = false, phase = 'menu';

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; saveMeta();
    toast('🏅 成就：' + ACH.filter(function (x) { return x.k === k; })[0].n); YG.good();
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }

  function checkUnlocks() {
    RECIPES.forEach(function (r) {
      if (meta.total >= r.unlock && !meta.recipes[r.k]) { meta.recipes[r.k] = 1; saveMeta(); toast('📖 解锁配方：' + r.n); YG.good(); }
    });
    if (RECIPES.every(function (r) { return meta.recipes[r.k]; })) ach('allrecipe');
  }

  function priceOf(k) { return Math.max(1, Math.round(ING.filter(function (x) { return x.k === k; })[0].base * (S.prices[k] || 1))); }
  function targetOf(day) { return day <= 5 ? 90 : day <= 12 ? 160 : day <= 20 ? 260 : day <= 29 ? 380 : 500; }
  function rentOf(day) { return day <= 5 ? 40 : day <= 12 ? 70 : day <= 20 ? 110 : day <= 29 ? 160 : 200; }
  function flowOf(day) { return Math.min(18, 5 + Math.floor(day * .5)) + (S ? S.extraFlow : 0); }

  function newGame() {
    S = {
      day: 1, cash: 200, rep: 50, todayRevenue: 0, todayCost: 0,
      inv: { flour: 0, sugar: 0, butter: 0, egg: 0 },
      prices: { flour: 1, sugar: 1, butter: 1, egg: 1 }, shock: {},
      stock: [], oven: [], customers: [], served: 0, happy: 0, tier: 1,
      extraFlow: 0, ovenCap: 1, displayCap: 12, baker: 0, cashier: 0,
      log: [], target: targetOf(1), phaseTime: 0, event: null, gross: 0, missed: 0
    };
    checkUnlocks();
    setPrices();
    showPhase('morning');
  }

  function setPrices() {
    ING.forEach(function (x) {
      var p = (.6 + Math.random() * .8);
      if (S.shock[x.k]) { p *= S.shock[x.k]; delete S.shock[x.k]; }
      S.prices[x.k] = p;
    });
  }

  // ---------- 阶段切换 ----------
  function showPhase(p) {
    phase = p;
    ['morning', 'production', 'sales', 'dayend'].forEach(function (x) { $('phase-' + x).classList.toggle('hidden', x !== p); });
    $('menu').classList.add('hidden');
    updateHud();
    if (p === 'morning') renderMorning();
    if (p === 'production') renderProduction();
    if (p === 'sales') renderSales();
    if (p === 'dayend') renderDayend();
  }
  function updateHud() {
    if (!S) return;
    $('day').textContent = S.day + '/30';
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('revenue').textContent = '¥' + Math.round(S.todayRevenue) + '/' + S.target;
    $('best').textContent = YG.best(ID) || '--';
  }

  // ---------- 采购 ----------
  function renderMorning() {
    var html = '<div class="sub">清晨行情 · 价格每天波动 0.6~1.4 倍。囤货抗涨价，但压资金、隔夜损耗。</div>';
    html += '<div class="inglist">' + ING.map(function (x) {
      var pr = priceOf(x.k), trend = S.prices[x.k] >= 1 ? '🔴涨' : '🟢跌';
      return '<div class="ing"><span>' + x.e + ' ' + x.n + '</span><b>¥' + pr + ' <small>' + trend + '</small></b>' +
        '<span class="hold">库存 ' + S.inv[x.k] + '</span>' +
        '<button data-buy="' + x.k + '" data-n="1">+1</button><button data-buy="' + x.k + '" data-n="5">+5</button></div>';
    }).join('') + '</div>';
    html += '<div class="sub">今日目标营收 ¥' + S.target + ' · 租金 ¥' + rentOf(S.day) + ' · 预计客流 ' + flowOf(S.day) + ' 人</div>';
    $('morningBody').innerHTML = html;
  }
  function buyIng(k, n) {
    var pr = priceOf(k), cost = pr * n;
    if (S.cash < cost) { toast('现金不足，需要 ¥' + cost); YG.bad(); return; }
    S.cash -= cost; S.todayCost += cost; S.inv[k] += n; YG.click(); updateHud(); renderMorning();
  }

  // ---------- 生产排程 ----------
  function renderProduction() {
    var avail = RECIPES.filter(function (r) { return meta.recipes[r.k]; });
    var html = '<div class="sub">选择配方开炉。每炉需「和面→烘焙→冷却」，烤箱数决定并行上限。原料不足或烤箱满时无法开炉。</div>';
    html += '<div class="reclist">' + avail.map(function (r) {
      var costStr = ING.filter(function (x) { return r.cost[x.k]; }).map(function (x) { return x.e + r.cost[x.k]; }).join(' ');
      return '<button class="rec" data-rec="' + r.k + '"><b>' + r.e + ' ' + r.n + '</b><small>耗 ' + costStr + ' · 售 ¥' + r.price + ' · ' + r.time + 's · 出 ' + r.yield + ' 份</small></button>';
    }).join('') + '</div>';
    html += '<div class="sub">烤箱 ' + S.oven.length + '/' + S.ovenCap + ' · 橱窗 ' + S.stock.length + '/' + S.displayCap + '</div>';
    html += '<div class="ovenlist">' + (S.oven.length ? S.oven.map(function (b) {
      var r = RECIPES.filter(function (x) { return x.k === b.k; })[0];
      var pct = Math.min(100, Math.round(b.t / r.time * 100));
      return '<div class="oven">' + r.e + ' ' + r.n + ' <div class="bar"><i style="width:' + pct + '%"></i></div>' + pct + '%</div>';
    }).join('') : '<div class="sub">烤箱空着，选个配方开炉吧</div>') + '</div>';
    html += '<div class="bigcookie" id="kneadBtn">🥣<small>点我揉面 · 所有烤箱加速 1 秒</small></div>';
    $('productionBody').innerHTML = html;
  }
  function bake(k) {
    var r = RECIPES.filter(function (x) { return x.k === k; })[0];
    if (S.oven.length >= S.ovenCap) { toast('烤箱全占满了，等出炉或升级烤箱'); YG.bad(); return; }
    for (var key in r.cost) if (S.inv[key] < r.cost[key]) { toast(ING.filter(function (x) { return x.k === key; })[0].n + '不足'); YG.bad(); return; }
    for (var key2 in r.cost) S.inv[key2] -= r.cost[key2];
    S.oven.push({ k: k, t: 0 }); YG.click(); toast('🔥 ' + r.n + ' 入炉'); renderProduction();
  }
  function knead() {
    if (!running || phase !== 'production') return;
    S.oven.forEach(function (b) { b.t += 1; });
    YG.tone(280, .06, 'triangle', .04);
    renderProduction();
  }

  // ---------- 营业售卖 ----------
  function renderSales() {
    var html = '<div class="sub">设定定价档位，点击顾客服务。口味对、定价合理、够新鲜才成交；顾客等太久会离店并扣口碑。</div>';
    html += '<div class="tiers">' + TIERS.map(function (t, i) {
      return '<button class="tier' + (i === S.tier ? ' on' : '') + '" data-tier="' + i + '">' + t.n + '<small>售价 ×' + t.m + ' · 耐心 ×' + t.patience + '</small></button>';
    }).join('') + '</div>';
    html += '<div class="sub">橱窗现烤 ' + S.stock.length + ' 份 · 已服务 ' + S.served + ' 人 · 满意 ' + S.happy + '</div>';
    html += '<div class="customers">' + (S.customers.length ? S.customers.map(function (c, i) {
      var want = RECIPES.filter(function (x) { return x.k === c.want; })[0];
      return '<button class="cust" data-cust="' + i + '"><span class="face">' + c.face + '</span>' +
        '<span>想要 ' + want.e + ' ' + want.n + '<br><small>预算 ¥' + c.budget + ' · 耐心</small></span>' +
        '<span class="pat"><i style="width:' + Math.max(0, Math.round(c.pat / c.patMax * 100)) + '%"></i></span></button>';
    }).join('') : '<div class="sub">还没有顾客，稍候……</div>') + '</div>';
    $('salesBody').innerHTML = html;
  }
  function spawnCustomer() {
    var avail = RECIPES.filter(function (r) { return meta.recipes[r.k]; });
    var want = avail[YG.randInt(avail.length)];
    var tier = TIERS[S.tier];
    var budget = Math.round(want.price * tier.m * (1.15 + Math.random() * .5));
    var faces = ['😀', '😊', '🧑', '👩', '👨', '🧓', '👧', '🧑‍🎓'];
    S.customers.push({ face: faces[YG.randInt(faces.length)], want: want.k, budget: budget, pat: 100, patMax: 100 });
    renderSales();
  }
  function serve(i) {
    if (!running || phase !== 'sales' || !S.customers[i]) return;
    var c = S.customers[i], want = RECIPES.filter(function (x) { return x.k === c.want; })[0];
    var tier = TIERS[S.tier], price = Math.round(want.price * tier.m);
    if (price > c.budget) { toast('顾客嫌贵，预算只有 ¥' + c.budget); YG.bad(); c.pat -= 22; renderSales(); return; }
    var best = -1, fresh = -1;
    for (var j = 0; j < S.stock.length; j++) if (S.stock[j].k === c.want && S.stock[j].fresh > fresh) { fresh = S.stock[j].fresh; best = j; }
    if (best < 0) { toast('橱窗没有 ' + want.n + ' 了'); YG.bad(); c.pat -= 12; renderSales(); return; }
    var item = S.stock[best];
    var bonus = item.fresh > 70 ? 1.15 : item.fresh > 45 ? 1 : .8;
    var earn = Math.round(price * bonus);
    S.cash += earn; S.todayRevenue += earn; S.gross += earn;
    S.served++; if (bonus > 1) S.happy++;
    S.rep = Math.min(100, S.rep + (bonus > 1 ? 1.5 : .6));
    S.stock.splice(best, 1); S.customers.splice(i, 1);
    YG.good(); toast('成交 +¥' + earn + (bonus > 1 ? ' 新鲜好评！' : ''));
    updateHud(); renderSales();
  }

  // ---------- 日终结算 ----------
  function settleDay() {
    var rent = rentOf(S.day);
    S.cash -= rent; S.todayCost += rent;
    var spoiled = 0;
    S.stock = S.stock.filter(function (it) { if (it.fresh < 40) { spoiled++; return false; } return true; });
    var wage = S.baker * 25 + S.cashier * 20;
    S.cash -= wage; S.todayCost += wage;
    S.rep = Math.max(0, Math.min(100, S.rep));
    var evt = EVENTS[YG.randInt(EVENTS.length)];
    evt.f(S); S.event = evt;
    var profit = S.todayRevenue - S.todayCost;
    meta.total += Math.max(0, Math.round(S.todayRevenue * .1));
    checkUnlocks(); saveMeta();
    if (S.day === 1) ach('first');
    if (S.day >= 10) ach('day10');
    if (S.todayRevenue >= 300) ach('rich');
    if (S.rep >= 80) ach('rep80');
    S.log.push({ day: S.day, rev: Math.round(S.todayRevenue), cost: Math.round(S.todayCost), profit: Math.round(profit) });
    meta.bestDay = Math.max(meta.bestDay, S.day); saveMeta();
    var score = Math.round(meta.total + S.cash * .3 + S.rep * 5 + S.day * 20);
    YG.best(ID, score);
    var bankrupt = S.cash < 0;
    var final = S.day >= 30 && !bankrupt;
    if (final) ach('survive');
    S.settle = { rent: rent, spoiled: spoiled, wage: wage, profit: Math.round(profit), bankrupt: bankrupt, final: final, score: score, event: evt };
    showPhase('dayend');
  }

  function renderDayend() {
    var d = S.settle;
    var html = '<div class="settle">';
    html += '<div class="srow"><span>营业收入</span><b>¥' + Math.round(S.todayRevenue) + '</b></div>';
    html += '<div class="srow"><span>原料 + 租金 + 薪水</span><b>−¥' + Math.round(S.todayCost) + '</b></div>';
    html += '<div class="srow"><span>本日盈亏</span><b style="color:' + (d.profit >= 0 ? 'var(--lime)' : '#f87171') + '">' + (d.profit >= 0 ? '+' : '') + '¥' + d.profit + '</b></div>';
    html += '<div class="srow"><span>隔夜损耗</span><b>' + d.spoiled + ' 份报废</b></div>';
    html += '<div class="srow"><span>口碑</span><b>' + Math.round(S.rep) + '</b></div>';
    html += '<div class="event">📰 ' + d.event.n + '：' + d.event.d + '</div>';
    if (d.bankrupt) html += '<div class="event" style="color:#f87171">💥 现金为负，工坊破产！</div>';
    else if (d.final) html += '<div class="event" style="color:var(--lime)">🏆 撑过 30 天，烘焙帝国初具规模！</div>';
    else if (S.todayRevenue < S.target) html += '<div class="event" style="color:#fbbf24">⚠️ 未达今日营收目标 ¥' + S.target + '，口碑 −2。</div>';
    html += '</div>';
    $('dayendBody').innerHTML = html;
    $('nextDayBtn').textContent = d.bankrupt || d.final ? '查看结算' : '进入第 ' + (S.day + 1) + ' 天';
  }

  function nextDay() {
    var d = S.settle;
    if (d.bankrupt || d.final) { showResult(d.bankrupt, d.final); return; }
    if (S.todayRevenue < S.target) S.rep = Math.max(0, S.rep - 2);
    S.day++;
    S.todayRevenue = 0; S.todayCost = 0; S.served = 0; S.happy = 0;
    S.customers = []; S.extraFlow = 0;
    S.target = targetOf(S.day);
    setPrices(); showPhase('morning');
    toast('🌅 第 ' + S.day + ' 天开始');
  }

  function showResult(bankrupt, final) {
    var score = S.settle.score;
    var isNew = YG.best(ID, score);
    showOverlay(bankrupt ? '💥 工坊破产' : final ? '🏆 烘焙帝国' : '📊 经营结算',
      '经营到第 <b>' + S.day + '</b> 天 · 累计金币 ¥' + meta.total + ' · 口碑 ' + Math.round(S.rep) +
      '<br><small>本局评分 ' + score + (isNew ? ' 🎉 新纪录！' : '') + '</small>' +
      '<br><small>解锁配方 ' + RECIPES.filter(function (r) { return meta.recipes[r.k]; }).length + '/4 · 成就 ' + Object.keys(meta.ach).length + '/' + ACH.length + '</small>',
      '再开一局', function () { $('overlay').classList.add('hidden'); newGame(); },
      '返回大厅', function () { location.href = '../../index.html'; });
  }

  // ---------- 通用循环（生产 + 营业） ----------
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    if (!running) return;
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (phase === 'production' || phase === 'sales') {
      for (var i = S.oven.length - 1; i >= 0; i--) {
        var b = S.oven[i], r = RECIPES.filter(function (x) { return x.k === b.k; })[0];
        b.t += dt * (1 + S.baker * .35);
        if (b.t >= r.time) {
          for (var y = 0; y < r.yield && S.stock.length < S.displayCap; y++) S.stock.push({ k: b.k, fresh: 100 });
          S.oven.splice(i, 1); YG.tone(520, .1, 'sine', .05);
          if (phase === 'production') renderProduction();
        }
      }
    }
    if (phase === 'production' && S.oven.length) {
      S.oven.forEach(function (b, idx) {
        var r = RECIPES.filter(function (x) { return x.k === b.k; })[0];
        var el = document.querySelectorAll('.oven .bar i')[idx];
        if (el) el.style.width = Math.min(100, Math.round(b.t / r.time * 100)) + '%';
      });
    }
    if (phase === 'sales') {
      S.phaseTime += dt;
      S.stock.forEach(function (it) { it.fresh = Math.max(0, it.fresh - dt * 3.5); });
      var patSpeed = 100 / (14 * TIERS[S.tier].patience) * (S.cashier ? .75 : 1);
      for (var c = S.customers.length - 1; c >= 0; c--) {
        S.customers[c].pat -= patSpeed * dt;
        if (S.customers[c].pat <= 0) {
          S.rep = Math.max(0, S.rep - 4); S.customers.splice(c, 1);
          toast('😠 顾客等不及走了，口碑 −4'); YG.bad();
        }
      }
      customerT -= dt;
      if (customerT <= 0 && S.customers.length < 4 && S.phaseTime < 26) {
        spawnCustomer(); customerT = 2.6 + Math.random() * 1.6;
      }
      S.customers.forEach(function (c, idx) {
        var el = document.querySelectorAll('.cust .pat i')[idx];
        if (el) el.style.width = Math.max(0, Math.round(c.pat / c.patMax * 100)) + '%';
      });
      if (S.phaseTime >= 30) settleDay();
    }
  }

  function showOverlay(title, html, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }

  // ---------- 事件绑定 ----------
  $('morningBody').addEventListener('click', function (e) {
    var b = e.target.closest('[data-buy]'); if (b) buyIng(b.getAttribute('data-buy'), Number(b.getAttribute('data-n')));
  });
  $('productionBody').addEventListener('click', function (e) {
    var r = e.target.closest('[data-rec]'); if (r) { bake(r.getAttribute('data-rec')); return; }
    if (e.target.closest('#kneadBtn')) knead();
  });
  $('salesBody').addEventListener('click', function (e) {
    var t = e.target.closest('[data-tier]');
    if (t) { S.tier = Number(t.getAttribute('data-tier')); YG.click(); renderSales(); return; }
    var c = e.target.closest('[data-cust]'); if (c) serve(Number(c.getAttribute('data-cust')));
  });
  $('toProdBtn').addEventListener('click', function () { YG.click(); showPhase('production'); });
  $('toSalesBtn').addEventListener('click', function () {
    YG.click(); S.phaseTime = 0; customerT = 1;
    showPhase('sales'); toast('🔔 开门营业！');
  });
  $('nextDayBtn').addEventListener('click', function () { YG.click(); nextDay(); });
  $('hireBtn').addEventListener('click', function () {
    var cost = 200;
    if (meta.total < cost) { toast('需要 ¥200 累计金币'); YG.bad(); return; }
    if (S.baker >= 2 && S.cashier >= 2) { toast('雇员已满'); return; }
    meta.total -= cost; saveMeta();
    if (S.baker < 2) { S.baker++; toast('👨‍🍳 招募面包师，烘焙提速'); }
    else { S.cashier++; toast('💁 招募收银员，顾客更有耐心'); }
    YG.good();
  });
  $('upBtn').addEventListener('click', function () {
    var cost = 150;
    if (meta.total < cost) { toast('需要 ¥150 累计金币'); YG.bad(); return; }
    if (S.ovenCap >= 4 && S.displayCap >= 24) { toast('设备已满级'); return; }
    meta.total -= cost; saveMeta();
    if (S.ovenCap < 4) S.ovenCap++; else S.displayCap += 4;
    toast('🔧 设备升级完成'); YG.good();
  });
  $('newBtn').addEventListener('click', function () {
    YG.click();
    showOverlay('🍪 烘焙工坊帝国',
      '30 天经营一家烘焙坊：清晨看行情进货 → 排产烤饼干 → 开门按定价卖顾客 → 日终结算。' +
      '<br>原料价格波动、顾客耐心有限、新鲜度会衰减，现金为负即破产。' +
      '<br>金币永久解锁新配方、升级设备、雇佣员工。撑过第 30 天成就烘焙帝国。',
      '开始经营', function () { $('overlay').classList.add('hidden'); newGame(); });
  });

  running = true; last = performance.now(); raf = requestAnimationFrame(loop);
  showOverlay('🍪 烘焙工坊帝国',
    '30 天经营一家烘焙坊：清晨看行情进货 → 排产烤饼干 → 开门按定价卖顾客 → 日终结算。' +
    '<br>原料价格波动、顾客耐心有限、新鲜度会衰减，现金为负即破产。' +
    '<br>金币永久解锁新配方、升级设备、雇佣员工。撑过第 30 天成就烘焙帝国。',
    '开始经营', function () { $('overlay').classList.add('hidden'); newGame(); });
})();
