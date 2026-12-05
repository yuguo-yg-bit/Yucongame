/* 超市经营 · 货架补货 / 定价 / 收银经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var PROD = [
    { name: '牛奶', icon: '🥛', cost: 2, price: 5, lv: 1 },
    { name: '面包', icon: '🍞', cost: 3, price: 7, lv: 1 },
    { name: '水果', icon: '🍎', cost: 4, price: 9, lv: 1 },
    { name: '饮料', icon: '🧃', cost: 5, price: 12, lv: 1 },
    { name: '零食', icon: '🍫', cost: 6, price: 15, lv: 2 },
    { name: '肉类', icon: '🍖', cost: 9, price: 22, lv: 2 },
    { name: '礼盒', icon: '🎁', cost: 14, price: 35, lv: 3 }
  ];
  var SLOTS = 12, CAP = 12, MAX_DAY = 30, KEY = 'supermarket_best';
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function reset(started) {
    S = {
      coins: 800, day: 1, rep: 50, level: 1, sel: 0, cursor: 0, cashiers: 1,
      shelves: [], revenue: 0, sold: 0, restockMult: 1, holiday: false,
      over: false, started: !!started
    };
    for (var i = 0; i < SLOTS; i++) S.shelves.push(null);
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🛒 <b>小店开张</b>：先选商品点空位开架，再点货架补货，然后营业下一天。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }

  function buildCost(p) { return 30 + PROD[p].cost * 3; }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 8 + S.revenue * 0.3 + S.sold * 2 + (S.level - 1) * 150));
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(KEY, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（累计营收 ¥' + S.revenue + '，口碑 ' + S.rep + '）' + (isNew ? ' 🎉 新纪录！' : '');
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

    $('prodBar').innerHTML = PROD.map(function (p, i) {
      var locked = p.lv > S.level;
      return '<button class="prod-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-p="' + i + '">' +
        p.icon + ' ' + p.name + '<small>' + (locked ? S.level + ' 级解锁' : '进价 ¥' + p.cost + ' · 建议 ¥' + p.price) + '</small></button>';
    }).join('');

    $('storeGrid').innerHTML = S.shelves.map(function (sh, i) {
      var cls = 'slot' + (i === S.cursor ? ' cursor' : '') + (sh ? '' : ' empty');
      if (!sh) return '<div class="' + cls + '" data-i="' + i + '">＋</div>';
      var p = PROD[sh.p];
      var pct = Math.round(sh.stock / CAP * 100);
      return '<div class="' + cls + '" data-i="' + i + '">' +
        '<span class="price">¥' + sh.price + '</span>' +
        '<span class="ico">' + p.icon + '</span>' +
        '<span class="num">' + sh.stock + ' 件</span>' +
        '<span class="stock"><i style="width:' + pct + '%"></i></span></div>';
    }).join('');

    var cur = S.shelves[S.cursor];
    $('priceVal').textContent = cur ? '¥' + cur.price : '—';
    var opened = S.shelves.filter(Boolean).length;
    $('status').innerHTML = '已开货架 <b>' + opened + '/' + SLOTS + '</b> · 收银员 <b>' + S.cashiers + '</b> 人（每日可接待 ' + (S.cashiers * 8) + ' 人）' +
      ' · 日均成本 <b>¥' + (25 + S.level * 15 + S.cashiers * 12) + '</b>' +
      (S.holiday ? ' · 🎊 <b>节假日客流翻倍</b>' : '') +
      (S.restockMult < 1 ? ' · 🏷️ <b>供应商折扣 补货 ' + Math.round(S.restockMult * 10) + ' 折</b>' : '');
    $('hireBtn').disabled = S.coins < 120;
  }

  function select(p) {
    if (!S.started || S.over) return;
    if (PROD[p].lv > S.level) return warn('该商品需要超市 ' + PROD[p].lv + ' 级');
    S.sel = p; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i;
    var sh = S.shelves[i];
    if (!sh) {
      var p = S.sel;
      if (PROD[p].lv > S.level) return warn('该商品需要超市 ' + PROD[p].lv + ' 级');
      var cost = buildCost(p);
      if (S.coins < cost) return warn('资金不足，开架需要 ¥' + cost);
      S.coins -= cost;
      S.shelves[i] = { p: p, stock: 0, price: PROD[p].price };
      log('🧱 新开 <b>' + PROD[p].name + '</b> 货架，花费 ¥' + cost + '。再点一次补货。');
      YG.good(); render(); return;
    }
    var need = CAP - sh.stock;
    if (need <= 0) return warn('货架已经满了');
    var unit = Math.max(1, Math.round(PROD[sh.p].cost * S.restockMult));
    var total = need * unit;
    if (S.coins < total) return warn('资金不足，补满需要 ¥' + total);
    S.coins -= total;
    sh.stock = CAP;
    log('📦 <b>' + PROD[sh.p].name + '</b> 补货 ' + need + ' 件，花费 ¥' + total);
    YG.good(); render();
  }

  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var sh = S.shelves[S.cursor];
    if (!sh) return warn('请先选中一个已开货架');
    var np = clamp(sh.price + d, 1, PROD[sh.p].price * 3);
    if (np === sh.price) return warn(d > 0 ? '已达最高定价' : '已达最低定价');
    sh.price = np; YG.click(); render();
  }

  function hire() {
    if (!S.started || S.over) return;
    if (S.coins < 120) return warn('雇收银需要 ¥120');
    S.coins -= 120; S.cashiers++;
    log('👩‍💼 新聘收银员，当前 <b>' + S.cashiers + '</b> 人，日接待上限 ' + S.cashiers * 8);
    YG.good(); render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    var stocked = S.shelves.map(function (sh, i) { return sh && sh.stock > 0 ? i : -1; }).filter(function (i) { return i >= 0; });
    var traffic = Math.round(4 + S.rep / 6 + S.level * 2 + YG.randInt(5));
    if (S.holiday) traffic = Math.round(traffic * 1.7);
    var capacity = S.cashiers * 8;
    var revenue = 0, served = 0, lost = 0;

    if (!stocked.length) {
      lost = traffic;
      log('😶 货架空空如也，' + traffic + ' 位顾客空手而归。');
    } else {
      var weights = stocked.map(function (i) {
        var sh = S.shelves[i], base = PROD[sh.p].price;
        return clamp(2 - sh.price / base, 0.08, 1.8);
      });
      var totalW = weights.reduce(function (a, b) { return a + b; }, 0);
      for (var c = 0; c < traffic; c++) {
        var r = Math.random() * totalW, pick = stocked[stocked.length - 1], acc = 0;
        for (var k = 0; k < stocked.length; k++) { acc += weights[k]; if (r <= acc) { pick = stocked[k]; break; } }
        if (served >= capacity) { lost++; continue; }
        var sh = S.shelves[pick];
        if (sh.stock <= 0) { lost++; continue; }
        sh.stock--; revenue += sh.price; served++; S.sold++;
        if (sh.stock === 0) {
          stocked.splice(stocked.indexOf(pick), 1);
          weights.splice(k, 1); totalW = weights.reduce(function (a, b) { return a + b; }, 0);
          if (!stocked.length) { lost += traffic - c - 1; break; }
        }
      }
    }

    var expenses = 25 + S.level * 15 + S.cashiers * 12;
    S.revenue += revenue;
    S.coins += revenue - expenses;

    var ratios = S.shelves.filter(Boolean).map(function (sh) { return sh.price / PROD[sh.p].price; });
    var avg = ratios.length ? ratios.reduce(function (a, b) { return a + b; }, 0) / ratios.length : 1;
    var delta = avg <= 1 ? 2 : (avg <= 1.3 ? 0 : -3);
    delta -= Math.min(4, Math.floor(lost / 2));
    S.rep = clamp(S.rep + delta, 0, 100);

    log('📅 <b>第 ' + S.day + ' 天</b>：客流 ' + traffic + '，成交 ' + served + ' 单，营收 <b>¥' + revenue + '</b>，支出 ¥' + expenses + '，口碑 ' + (delta >= 0 ? '+' : '') + delta);

    var ev = YG.randInt(10);
    S.holiday = false; S.restockMult = 1;
    if (ev === 0) { S.holiday = true; log('🎊 明天是节假日，客流将大幅增加！'); }
    else if (ev === 1) { S.restockMult = 0.6; log('🏷️ 供应商促销，明天补货 <b>6 折</b>！'); }
    else if (ev === 2) { var f = S.shelves.filter(Boolean); if (f.length) { var t = f[YG.randInt(f.length)]; var lostN = Math.min(t.stock, 3); t.stock -= lostN; log('🦹 商品被顺手牵羊，损失 <b>' + lostN + '</b> 件库存。'); } }
    else if (ev === 3) { S.rep = clamp(S.rep + 3, 0, 100); log('🌟 服务获顾客好评，口碑 <b>+3</b>'); }
    else if (ev === 4) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有顾客投诉价格偏高，口碑 <b>-2</b>'); }

    if (S.rep >= 65 && S.sold >= 30 && S.level < 2) { S.level = 2; log('🌟 升级 <b>2 级超市</b>，解锁零食与肉类！'); YG.good(); }
    else if (S.rep >= 82 && S.sold >= 110 && S.level < 3) { S.level = 3; log('🌟 升级 <b>3 级超市</b>，礼盒上架！'); YG.good(); }

    if (S.coins < 0) { finish('资金链断裂', '入不敷出，超市被迫停业。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 60 && S.coins >= 500;
      finish(win ? '连锁超市！' : '经营结束',
        win ? '口碑与利润双丰收，你的小铺已经小有名气！' : '一个月过去，试着多开货架、勤补货、控制定价。', win);
      return;
    }
    render();
  }

  $('prodBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (b) select(Number(b.getAttribute('data-p')));
  });
  $('storeGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
  });
  $('priceDown').addEventListener('click', function () { adjustPrice(-1); });
  $('priceUp').addEventListener('click', function () { adjustPrice(1); });
  $('stockBtn').addEventListener('click', function () { act(S.cursor); });
  $('hireBtn').addEventListener('click', hire);
  $('nextBtn').addEventListener('click', nextDay);
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '7') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { S.cursor = Math.max(0, S.cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { S.cursor = Math.min(SLOTS - 1, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 4); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(SLOTS - 1, S.cursor + 4); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'h' || k === 'H') hire();
    else if (k === 'n' || k === 'N') nextDay();
  });

  reset(false);
})();
