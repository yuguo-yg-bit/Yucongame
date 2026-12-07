/* 玉国游戏 · 餐厅经营：行情采购 / 库存保鲜 / 点单翻台 / 厨师疲劳 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  var PHASES = [
    { name: '街边小馆', target: 300, fameGoal: 48, tables: 2, spawn: 5.5, menu: 2 },
    { name: '人气餐馆', target: 700, fameGoal: 88, tables: 4, spawn: 4.2, menu: 4 },
    { name: '星级酒楼', target: 1400, fameGoal: 140, tables: 6, spawn: 3.2, menu: 6 },
    { name: '米其林传奇', target: 2600, fameGoal: 205, tables: 8, spawn: 2.6, menu: 8 }
  ];
  var DISHES = [
    { name: '阳春面', ic: '🍜', price: 18, cx: 2, need: { flour: 1 } },
    { name: '清炒时蔬', ic: '🥬', price: 24, cx: 2, need: { veg: 1 } },
    { name: '红烧牛肉面', ic: '🍲', price: 40, cx: 3, need: { flour: 1, meat: 1 } },
    { name: '招牌红烧肉', ic: '🥩', price: 54, cx: 3, need: { meat: 1, spice: 1 } },
    { name: '香辣鸡腿', ic: '🍗', price: 64, cx: 4, need: { meat: 1, spice: 2 } },
    { name: '海鲜浓汤', ic: '🥣', price: 56, cx: 3, need: { veg: 2, spice: 1 } },
    { name: '佛跳墙', ic: '🍯', price: 126, cx: 5, need: { meat: 2, spice: 2, veg: 1 } },
    { name: '玉国宴', ic: '🍱', price: 188, cx: 6, need: { flour: 2, meat: 2, veg: 2, spice: 2 } }
  ];
  var ING = {
    flour: { name: '面粉', ic: '🌾', base: 2, life: 2, pack: 3 },
    veg:   { name: '蔬菜', ic: '🥬', base: 3, life: 1, pack: 3 },
    meat:  { name: '肉类', ic: '🥩', base: 6, life: 2, pack: 2 },
    spice: { name: '香料', ic: '🧂', base: 5, life: 3, pack: 2 }
  };
  var COOKS = ['王厨师', '李厨师', '陈厨师', '赵厨师', '周厨师', '吴厨师'];
  var GUESTS = ['食客', '阿玉', '小国', '陈先生', '李阿姨', '王同学', '张师傅', '刘奶奶', '赵大叔', '美食博主', '评论家'];
  var AV = ['👨‍🍳', '👩‍🍳', '🧑‍🍳'];
  var S = {}, timer = null, tid = 0, cid = 0, bannerTimer = null;

  function fresh() {
    S = {
      money: 500, fame: 20, phase: 0, day: 1, hour: 0, tick: 0,
      tables: [], cooks: [], batches: { flour: [], veg: [], meat: [], spice: [] },
      prices: { flour: 2, veg: 3, meat: 6, spice: 5 },
      menu: 2, revenue: 0, dayRevenue: 0, served: 0, bad: 0,
      equip: 0, selected: null, running: false, over: false,
      pendingNext: false, spawnAcc: 0, stars: []
    };
    tid = 0; cid = 0;
    S.cooks.push(newCook());
    rollPrices();
    for (var i = 0; i < PHASES[0].tables; i++) S.tables.push({ id: ++tid, state: 'empty', guest: null, eat: 0 });
    $('simLog').innerHTML = '';
    log('<b>开张</b>：两张桌、一位厨师，玉国美食街的传奇从这碗面开始。');
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(tick, 1000);
    hud(); render();
  }
  function newCook() {
    var i = cid++;
    return { id: i, name: COOKS[i % COOKS.length], av: AV[i % AV.length],
      skill: 2 + (i > 2 ? 1 : 0), fatigue: 0, busy: 0, dish: 0, table: null, served: 0 };
  }
  function ph() { return PHASES[S.phase]; }
  function crisis() { return S.day % 3 === 0; }
  function stock(k) { return S.batches[k].reduce(function (a, b) { return a + b.q; }, 0); }
  function have(need) {
    for (var k in need) if (stock(k) < need[k]) return false;
    return true;
  }
  function consume(need) {
    for (var k in need) {
      var left = need[k];
      S.batches[k].forEach(function (b) {
        var take = Math.min(b.q, left); b.q -= take; left -= take;
      });
      S.batches[k] = S.batches[k].filter(function (b) { return b.q > 0; });
    }
  }
  function rollPrices() {
    ['flour', 'veg', 'meat', 'spice'].forEach(function (k) {
      var f = .78 + Math.random() * .48;
      S.prices[k] = Math.max(1, Math.round(ING[k].base * f));
    });
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 40) el.removeChild(el.lastChild);
  }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt;
    d.style.color = color || '#a3e635';
    d.style.left = (window.innerWidth * (.2 + Math.random() * .6)) + 'px';
    d.style.top = (window.innerHeight * (.35 + Math.random() * .25)) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 950);
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1500);
  }

  function hud() {
    $('money').textContent = '¥' + Math.floor(S.money);
    $('fame').textContent = Math.floor(S.fame);
    $('level').textContent = (S.phase + 1) + ' · ' + ph().name;
    $('day').textContent = S.day + (crisis() ? ' ⚠' : '');
    $('best').textContent = YG.best('restaurant_best') || 1;
    $('phaseTag').textContent = ph().name + (crisis() ? ' · 满座危机日' : '');
    $('kpiText').innerHTML = '今日营业额 <b>¥' + Math.floor(S.dayRevenue) + '/' + ph().target + '</b>' +
      '　·　今日接待 ' + S.served + '　·　差评 ' + S.bad;
    $('kpiBar').style.width = Math.min(100, S.dayRevenue / ph().target * 100) + '%';
    $('clock').textContent = String(10 + S.hour).padStart(2, '0') + ':00';
    $('tableInfo').textContent = S.tables.length + ' 张桌';
    ['flour', 'veg', 'meat', 'spice'].forEach(function (k) {
      $('p' + k.charAt(0).toUpperCase() + k.slice(1)).textContent = '¥' + S.prices[k] + ' / 份';
    });
    $('costHire').textContent = '¥' + (220 + S.cooks.length * 100);
    $('costTrain').textContent = '¥' + (200 + S.cooks.length * 40);
    $('costEquip').textContent = '¥' + (380 + S.equip * 300);
  }
  function render() {
    $('tables').innerHTML = S.tables.map(function (t) {
      var g = t.guest;
      var cls = 'table' + (S.selected === t.id ? ' sel' : '') +
        (t.state === 'dirty' ? ' dirty' : t.state === 'eating' ? ' eating' : '');
      var head = '<div class="t-top"><span>桌 ' + t.id + '</span><span>' +
        (t.state === 'empty' ? '空位' : t.state === 'dirty' ? '待清理' : t.state === 'eating' ? '用餐中' : '待出餐') + '</span></div>';
      var body = '';
      if (!g) body = '<div class="t-name" style="color:var(--muted)">暂无食客</div>';
      else {
        var d = DISHES[g.dish];
        var barColor = g.patience > 55 ? '#4ade80' : g.patience > 28 ? '#fbbf24' : '#f87171';
        body = '<div class="t-name">' + g.name + (g.vip ? ' ⭐' : '') + '</div>' +
          '<div class="t-order">' + d.ic + ' ' + d.name + (t.state === 'cooking' ? ' · 制作中' : '') + '</div>' +
          '<div class="t-bar"><i style="width:' + Math.max(0, t.state === 'eating' ? t.eat / 4 * 100 : g.patience) + '%;background:' + (t.state === 'eating' ? '#a3e635' : barColor) + '"></i></div>';
      }
      return '<div class="' + cls + '" data-t="' + t.id + '">' + head + body + '</div>';
    }).join('');

    $('chefs').innerHTML = S.cooks.map(function (c) {
      var busy = c.busy > 0;
      var fc = c.fatigue > 85 ? '#f87171' : c.fatigue > 65 ? '#fbbf24' : 'linear-gradient(90deg,#4ade80,#a3e635)';
      return '<div class="chef' + (busy ? ' busy' : '') + (c.fatigue > 70 ? ' tired' : '') + '" data-c="' + c.id + '">' +
        '<div class="c-av">' + c.av + '</div><div class="c-meta">' +
        '<div class="c-name">' + c.name + ' <span style="color:var(--lime)">Lv.' + c.skill + '</span></div>' +
        '<div class="c-info">' + (busy ? '制作 ' + DISHES[c.dish].name + ' · ' + c.busy + ' 秒' : '空闲 · 出餐 ' + c.served + ' 份') + '</div>' +
        '<div class="c-bar"><i style="width:' + Math.max(0, 100 - c.fatigue) + '%;background:' + fc + '"></i></div>' +
        '</div><button class="d-rest" data-rest="' + c.id + '">休 ' + Math.floor(c.fatigue) + '</button></div>';
    }).join('');

    var orders = S.tables.filter(function (t) { return t.state === 'waiting' && t.guest; });
    $('orders').innerHTML = '<b>待处理订单 ' + orders.length + ' 单</b>（点桌位选中后点厨师）' +
      (orders.length ? '<br>' + orders.map(function (t) {
        var d = DISHES[t.guest.dish];
        return '· 桌' + t.id + ' ' + d.name + ' ¥' + d.price + (have(d.need) ? '' : ' <span style="color:#fca5a5">缺食材</span>');
      }).join('') : '<br>暂无订单');

    $('inv').innerHTML = ['flour', 'veg', 'meat', 'spice'].map(function (k) {
      var x = ING[k], q = stock(k), trend = S.prices[k] > x.base ? 'up' : S.prices[k] < x.base ? 'down' : '';
      var arrow = trend === 'up' ? ' ▲' : trend === 'down' ? ' ▼' : '';
      return '<div class="inv-cell">' + x.ic + ' ' + x.name + '<b>' + q + '</b><i class="' + trend + '">¥' + S.prices[k] + arrow + ' · ' + x.life + '天</i></div>';
    }).join('');

    $('menu').innerHTML = '<b>菜单</b>：' + DISHES.slice(0, S.menu).map(function (d, i) {
      return d.ic + d.name + '(¥' + d.price + ')';
    }).join('　') + (S.menu < DISHES.length ? '<br><span style="color:var(--muted)">可研发下一道：<b>' +
      DISHES[S.menu].name + '</b>（点右侧研发按钮）</span>' : '<br><span style="color:var(--gold)">菜谱图鉴已集齐！</span>');
    hud();
  }

  function spawnGuest(force) {
    var empty = S.tables.filter(function (t) { return t.state === 'empty'; });
    if (!empty.length) {
      S.fame = Math.max(0, S.fame - 2); S.bad++;
      log('<span class="bad">门口排队太长，有食客转身走了（人气 -2）</span>');
      YG.bad(); return;
    }
    var t = empty[YG.randInt(empty.length)];
    var vip = force && Math.random() < .55;
    var name = vip ? '评论家' : GUESTS[YG.randInt(GUESTS.length - 1)];
    var idx = YG.randInt(S.menu);
    var g = { name: name, dish: idx, patience: ph().spawn >= 4 ? 100 : 85, vip: vip };
    if (vip) { g.patience = 65; g.dish = Math.min(S.menu - 1, S.menu - 1); }
    t.guest = g; t.state = 'waiting'; t.eat = 0;
    log((vip ? '⭐ <b>评论家到店！</b>差评惩罚翻倍 · ' : '🚶 ') + name + ' 点了 <b>' + DISHES[g.dish].name + '</b>');
    YG.tone(540, .06, 'triangle', .03);
  }

  function cook(chefId) {
    var c = S.cooks.filter(function (x) { return x.id === chefId; })[0];
    if (!c || c.busy > 0 || S.selected == null) return;
    var t = S.tables.filter(function (x) { return x.id === S.selected && x.state === 'waiting'; })[0];
    if (!t) return;
    var d = DISHES[t.guest.dish];
    if (!have(d.need)) {
      log('<span class="bad">食材不足，无法制作 ' + d.name + '（先去采购）</span>');
      YG.bad(); return;
    }
    consume(d.need);
    var speed = (1 + (c.skill - 1) * .2) * (1 + S.equip * .15) - (c.fatigue > 70 ? .3 : 0);
    c.busy = Math.max(1, Math.round(d.cx / Math.max(.5, speed)));
    c.dish = t.guest.dish; c.table = t.id;
    t.state = 'cooking';
    S.selected = null;
    log('🔥 <b>' + c.name + '</b> 开始制作 ' + d.name + '（' + c.busy + ' 秒）');
    YG.click(); render();
  }

  function finishCook(c) {
    var t = S.tables.filter(function (x) { return x.id === c.table; })[0];
    c.table = null;
    if (!t || !t.guest) return;
    var d = DISHES[c.dish];
    var wrong = c.fatigue > 85 && Math.random() < .2;
    if (wrong) {
      S.fame = Math.max(0, S.fame - (t.guest.vip ? 8 : 4)); S.bad++;
      log('<span class="bad">😖 ' + c.name + ' 疲劳过度做错菜，' + t.guest.name + ' 给了差评！</span>');
      floatText('差评', '#f87171'); YG.bad();
      t.guest = null; t.state = 'dirty'; t.eat = 0;
    } else {
      t.state = 'eating'; t.eat = 4;
      var pat = t.guest.patience;
      var tip = Math.floor(d.price * Math.max(0, pat) / 100 * .25);
      t.guest.tip = tip;
      log('🍽️ 上菜 <b>' + d.name + '</b>，' + t.guest.name + ' 开始用餐');
      YG.tone(680, .08, 'sine', .05);
    }
    c.fatigue = Math.min(100, c.fatigue + d.cx * 4 + 6);
    render();
  }
  function cleanTable(id) {
    var t = S.tables.filter(function (x) { return x.id === id; })[0];
    if (!t || t.state !== 'dirty') return;
    t.state = 'empty'; t.guest = null; t.eat = 0;
    log('🧹 清理桌 ' + t.id + '，可以接待新食客了');
    YG.click(); render();
  }
  function restCook(id) {
    var c = S.cooks.filter(function (x) { return x.id === id; })[0];
    if (!c || c.busy > 0) return;
    c.fatigue = Math.max(0, c.fatigue - 36);
    log('☕ <b>' + c.name + '</b> 休息，疲劳降至 ' + Math.floor(c.fatigue));
    YG.click(); render();
  }

  function endDay() {
    var ok = S.dayRevenue >= ph().target;
    var bonus = ok ? 30 + S.phase * 40 + Math.floor(S.dayRevenue * .1) : 0;
    if (ok) { S.money += bonus; S.fame += 4; } else S.fame = Math.max(0, S.fame - 7);
    log(ok ? '<b>📅 第 ' + S.day + ' 天达标</b>，奖金 ¥' + Math.floor(bonus) :
      '<span class="warn">📅 第 ' + S.day + ' 天营业额不足，人气 -7</span>');
    banner(ok ? '第 ' + S.day + ' 天达标 ★' : '第 ' + S.day + ' 天未达标');
    // 食材过期
    var wasted = 0;
    ['flour', 'veg', 'meat', 'spice'].forEach(function (k) {
      S.batches[k].forEach(function (b) { if (b.exp <= S.day) wasted += b.q; });
      S.batches[k] = S.batches[k].filter(function (b) { return b.exp > S.day; });
    });
    if (wasted) log('<span class="warn">🥀 ' + wasted + ' 份食材过期报废</span>');
    if (S.money < 0 || S.fame <= 0) { fail(S.money < 0 ? '资金周转不灵，餐厅被迫关门。' : '口碑崩盘，食客不再上门。'); return; }
    if (S.day % 3 === 0) { endPhase(); return; }
    S.day++; S.dayRevenue = 0; S.served = 0; S.hour = 0;
    rollPrices(); render();
  }

  function score() {
    return Math.max(0, Math.floor(S.phase * 1400 + S.revenue / 8 + S.fame * 2 +
      S.stars.reduce(function (a, b) { return a + b * 160; }, 0) - S.bad * 18));
  }
  function endPhase() {
    S.running = false;
    var oldName = ph().name;
    var stars = 1 + (S.dayRevenue >= ph().target * 1.15 ? 1 : 0) + (S.fame >= ph().fameGoal ? 1 : 0);
    stars = Math.max(1, Math.min(3, stars));
    S.stars.push(stars);
    var total = score();
    if (S.phase >= PHASES.length - 1) { win(stars, total); return; }
    var next = PHASES[S.phase + 1];
    $('ovTitle').textContent = '星级达成 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('ovText').innerHTML = '你把「' + oldName + '」经营出了名气。<br>累计营业额 <b>¥' + Math.floor(S.revenue) +
      '</b> · 人气 <b>' + Math.floor(S.fame) + '</b> · 差评 ' + S.bad +
      ' 条<br>下一阶段：<b>' + next.name + '</b>（更多桌位与菜谱）';
    $('ovAgain').textContent = '升级餐厅';
    $('overlay').classList.remove('hidden');
    S.pendingNext = true;
    S.phase++;
    S.day = 1; S.dayRevenue = 0; S.served = 0; S.hour = 0;
    S.money += 200 * S.phase;
    var need = ph().tables - S.tables.length;
    for (var i = 0; i < need; i++) S.tables.push({ id: ++tid, state: 'empty', guest: null, eat: 0 });
    S.menu = ph().menu;
    S.tables.forEach(function (t) { if (t.state === 'waiting' || t.state === 'cooking') { t.guest = null; t.state = 'empty'; } });
    rollPrices(); hud(); render(); YG.good();
  }
  function nextPhase() {
    S.pendingNext = false;
    $('overlay').classList.add('hidden');
    S.running = true;
    log('🏆 餐厅升级为 <b>' + ph().name + '</b>，新菜单与新食客来了！');
    banner('新阶段 · ' + ph().name); render();
  }
  function fail(reason) {
    S.over = true; S.running = false; S.pendingNext = false; clearInterval(timer);
    var sc = score(), isNew = YG.best('restaurant_best', sc);
    $('ovTitle').textContent = '餐厅歇业';
    $('ovText').innerHTML = reason + '<br>坚持第 <b>' + S.day + '</b> 天 · ' + ph().name +
      ' · 累计营业额 <b>¥' + Math.floor(S.revenue) + '</b> · 总分 <b>' + sc + '</b>' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新开业';
    $('overlay').classList.remove('hidden'); YG.bad(); hud();
  }
  function win(stars, total) {
    S.over = true; S.running = false; S.pendingNext = false; clearInterval(timer);
    var isNew = YG.best('restaurant_best', total);
    $('ovTitle').textContent = '🏆 米其林传奇 · ' + '★'.repeat(stars);
    $('ovText').innerHTML = '你从街边面馆起家，终于把「玉国味道」写进了美食圣经！<br>累计营业额 <b>¥' +
      Math.floor(S.revenue) + '</b> · 人气 <b>' + Math.floor(S.fame) + '</b> · 差评 ' + S.bad +
      ' 条 · 总分 <b>' + total + '</b>' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden'); YG.good(); hud();
  }

  function tick() {
    if (!S.running || S.over) return;
    S.tick++; S.hour++;
    var wage = S.cooks.reduce(function (a, c) { return a + c.skill * .9 * (1 + S.phase * .25); }, 0);
    var rent = 8 + S.tables.length * 2.5 + S.equip * 1.2;
    S.money -= wage + rent;

    // 食客耐心 / 用餐计时
    S.tables.forEach(function (t) {
      if (!t.guest) return;
      if (t.state === 'eating') {
        t.eat--;
        if (t.eat <= 0) {
          var g = t.guest, d = DISHES[g.dish];
          var income = d.price + (g.tip || 0);
          S.money += income; S.revenue += income; S.dayRevenue += income; S.served++;
          var fs = g.patience > 60 ? 2 : g.vip ? -6 : g.patience > 30 ? 1 : -2;
          S.fame = Math.max(0, S.fame + fs);
          if (fs < 0) S.bad++;
          log('💰 桌 ' + t.id + ' 结账 <b>¥' + income + '</b>' + (fs < 0 ? ' <span class="bad">差评！</span>' : ''));
          floatText('+¥' + income, '#f4c95d'); YG.tone(780, .09, 'sine', .06);
          t.guest = null; t.state = 'dirty'; t.eat = 0;
        }
      } else if (t.state === 'waiting') {
        t.guest.patience -= t.guest.vip ? 5 : ph().spawn >= 4 ? 2.5 : 3.5;
        if (t.guest.patience <= 0) {
          log('<span class="bad">😡 ' + t.guest.name + ' 等不及走了（人气 -' + (t.guest.vip ? 6 : 2) + '）</span>');
          S.fame = Math.max(0, S.fame - (t.guest.vip ? 6 : 2)); S.bad++;
          YG.bad(); t.guest = null; t.state = 'dirty';
        }
      }
    });

    S.cooks.forEach(function (c) {
      if (c.busy > 0) { c.busy--; if (c.busy === 0) finishCook(c); }
      else if (c.fatigue > 40) c.fatigue = Math.max(0, c.fatigue - 1.2);
    });

    S.spawnAcc += 1;
    var interval = ph().spawn * (crisis() ? .62 : 1);
    if (S.spawnAcc >= interval) {
      S.spawnAcc = 0; spawnGuest(crisis() && Math.random() < .3);
      if (crisis() && Math.random() < .18) spawnGuest(false);
    }

    if (S.money < 0) { fail('房租与工资都付不起了，餐厅被迫关门。'); return; }
    if (S.fame <= 0) { fail('差评如潮，再也没有人愿意来吃饭。'); return; }
    if (S.hour >= 12) endDay();
    render();
  }

  var ACT = {
    hire: function () {
      var c = 220 + S.cooks.length * 100;
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; S.cooks.push(newCook());
      log('👨‍🍳 <b>招募厨师</b>，现有 ' + S.cooks.length + ' 位'); YG.good();
    },
    train: function () {
      var c = 200 + S.cooks.length * 40;
      var cook = S.cooks.slice().sort(function (a, b) { return a.skill - b.skill; })[0];
      if (!cook || cook.skill >= 6) return no('厨师手艺已满级');
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; cook.skill++;
      log('📖 <b>' + cook.name + '</b> 培训完成，手艺升至 Lv.' + cook.skill); YG.good();
    },
    equip: function () {
      var c = 380 + S.equip * 300;
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; S.equip++;
      log('🔥 <b>厨具升级</b>至 ' + S.equip + ' 级，出餐更快'); YG.good();
    },
    ad: function () {
      if (S.money < 100) return no('资金不足 ¥100');
      S.money -= 100; S.fame += 8;
      log('📣 发传单，人气 +8'); YG.click();
    },
    research: function () {
      if (S.menu >= DISHES.length) return no('菜谱图鉴已集齐');
      var c = 180 + S.menu * 90;
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c;
      var d = DISHES[S.menu]; S.menu++;
      log('📜 研发成功：<b>' + d.name + '</b> 加入菜单！'); YG.good();
      banner('新菜 · ' + d.name);
    }
  };
  ['flour', 'veg', 'meat', 'spice'].forEach(function (k) {
    ACT['buy_' + k] = function () {
      var x = ING[k], cost = S.prices[k] * x.pack;
      if (S.money < cost) return no('资金不足 ¥' + cost);
      S.money -= cost;
      S.batches[k].push({ q: x.pack, exp: S.day + x.life });
      log('🛒 采购 ' + x.name + ' ×' + x.pack + '（¥' + cost + '，' + x.life + ' 天内保鲜）');
      YG.click();
    };
  });
  function no(msg) {
    $('simLog').insertAdjacentHTML('afterbegin', '<div style="color:#fca5a5">⚠ ' + msg + '</div>');
    YG.bad();
  }

  $('tables').addEventListener('click', function (e) {
    var el = e.target.closest('[data-t]'); if (!el) return;
    var id = +el.dataset.t;
    var t = S.tables.filter(function (x) { return x.id === id; })[0];
    if (!t || !S.running) return;
    if (t.state === 'dirty') { cleanTable(id); return; }
    if (t.state !== 'waiting') return;
    S.selected = S.selected === id ? null : id;
    YG.click(); render();
  });
  $('chefs').addEventListener('click', function (e) {
    var rest = e.target.closest('[data-rest]');
    if (rest) { restCook(+rest.dataset.rest); return; }
    var el = e.target.closest('[data-c]'); if (!el || !S.running) return;
    cook(+el.dataset.c);
  });
  $('shop').addEventListener('click', function (e) {
    var buy = e.target.closest('[data-buy]');
    if (buy && S.running) { ACT['buy_' + buy.dataset.buy](); render(); return; }
    var b = e.target.closest('[data-act]');
    if (b && S.running && ACT[b.dataset.act]) { ACT[b.dataset.act](); render(); }
  });
  $('newBtn').addEventListener('click', function () { fresh(); S.running = true; banner('开门营业'); });
  $('ovAgain').addEventListener('click', function () {
    if (S.over) { fresh(); S.running = true; banner('重新开业'); }
    else if (S.pendingNext) nextPhase();
    else { fresh(); S.running = true; banner('开门营业'); }
  });

  fresh();
  $('ovTitle').textContent = '玉国美食街';
  $('ovText').innerHTML = '你盘下了一间快倒闭的面馆。看行情买食材、给食客安排座位、点订单让厨师做菜、吃完要清台翻台。<br>点桌位订单 → 点厨师做菜；点脏桌可清理；食材会过期，评论家只在危机日出现。';
  $('ovAgain').textContent = '开门营业';
  $('overlay').classList.remove('hidden');
})();
