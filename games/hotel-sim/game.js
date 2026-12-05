/* 酒店大亨 · 客房建造 / 设施配套 / 房价调节 / 每日结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'hotel-sim';
  var FAC = [
    { name: '标准客房', icon: '🛏️', cost: 180, upkeep: 8,  lv: 1, beds: 4, appeal: 1, tag: '客房' },
    { name: '豪华套房', icon: '🛋️', cost: 340, upkeep: 18, lv: 2, beds: 3, appeal: 5, tag: '套房' },
    { name: '餐厅',     icon: '🍽️', cost: 240, upkeep: 12, lv: 1, beds: 0, appeal: 3, tag: '餐饮' },
    { name: '健身房',   icon: '🏋️', cost: 260, upkeep: 14, lv: 2, beds: 0, appeal: 4, tag: '健身' },
    { name: '泳池',     icon: '🏊', cost: 300, upkeep: 16, lv: 2, beds: 0, appeal: 5, tag: '泳池' },
    { name: '会议室',   icon: '🏢', cost: 360, upkeep: 20, lv: 3, beds: 0, appeal: 6, tag: '商务' }
  ];
  var SLOTS = 15, MAX_DAY = 30;
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effPrice() { return Math.round(120 * S.priceMult); }
  function counts() {
    var c = [0, 0, 0, 0, 0, 0];
    S.cells.forEach(function (b) { if (b >= 0) c[b]++; });
    return c;
  }
  function stars() {
    var c = counts();
    var pts = c[1] * 3 + c[3] + c[4] + c[5] * 2 + Math.floor(S.rep / 40);
    return clamp(1 + Math.floor(pts / 3), 1, 5);
  }

  function reset(started) {
    S = {
      coins: 1000, day: 1, rep: 45, guests: 0, revenue: 0, profit: 0, level: 1,
      sel: 0, cursor: 0, demo: false, cells: [], priceMult: 1, boost: 0,
      over: false, started: !!started
    };
    for (var i = 0; i < SLOTS; i++) S.cells.push(-1);
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🏨 <b>酒店开张</b>：先建客房与餐厅，再按「营业结算」。口碑与设施决定客流。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 12 + S.guests * 2 + (stars() - 1) * 300 + S.revenue * 0.2));
  }
  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（入住 ' + S.guests + ' 人次，' + stars() + ' 星）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep;
    $('guests').textContent = S.guests;
    $('stars').textContent = new Array(stars() + 1).join('★');
    $('best').textContent = YG.best(ID) || 0;

    $('facBar').innerHTML = FAC.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="fac-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-f="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 维护 ¥' + f.upkeep) + '</small></button>';
    }).join('');

    $('hotelGrid').innerHTML = S.cells.map(function (b, i) {
      var cls = 'hslot' + (i === S.cursor ? ' cursor' : '') + (b < 0 ? ' empty' : '');
      return '<div class="' + cls + '" data-i="' + i + '">' +
        (b < 0 ? '＋' : FAC[b].icon + '<span class="tag">' + FAC[b].tag + '</span>') + '</div>';
    }).join('');

    $('priceVal').textContent = Math.round(S.priceMult * 100) + '%';
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';

    var c = counts();
    var beds = c[0] * FAC[0].beds + c[1] * FAC[1].beds;
    var appeal = c.reduce(function (a, n, i) { return a + n * FAC[i].appeal; }, 0);
    var upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    $('status').innerHTML = '客房 <b>' + beds + '</b> 张床位 · 吸引力 <b>' + appeal + '</b> · 房价 <b>¥' + effPrice() + '</b> · 日维护 <b>¥' + upkeep + '</b>' +
      (S.boost > 0 ? ' · 🔥 <b>旅游旺季</b>（' + S.boost + ' 天）' : '');
  }

  function select(f) {
    if (!S.started || S.over) return;
    if (FAC[f].lv > S.level) return warn('该设施需要酒店 ' + FAC[f].lv + ' 级');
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
    if (cur >= 0) { log('ℹ️ 这里已有 <b>' + FAC[cur].name + '</b>，按 X 进入拆除模式可清空。'); YG.click(); render(); return; }
    var f = S.sel;
    if (FAC[f].lv > S.level) return warn('该设施需要酒店 ' + FAC[f].lv + ' 级');
    if (S.coins < FAC[f].cost) return warn('资金不足，建造需要 ¥' + FAC[f].cost);
    S.coins -= FAC[f].cost; S.cells[i] = f;
    log('🏗️ 建成 <b>' + FAC[f].name + '</b>，花费 ¥' + FAC[f].cost);
    YG.good(); render();
  }

  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.priceMult + d * 0.1) * 10) / 10;
    nv = clamp(nv, 0.5, 1.8);
    if (nv === S.priceMult) return warn(d > 0 ? '已达涨价上限' : '已达降价下限');
    S.priceMult = nv; YG.click(); render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    var c = counts();
    var beds = c[0] * FAC[0].beds + c[1] * FAC[1].beds;
    if (beds <= 0) return warn('请至少建一间客房再营业');
    var appeal = c.reduce(function (a, n, i) { return a + n * FAC[i].appeal; }, 0);
    var upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    var st = stars();

    var value = clamp(55 + appeal * 3 + st * 3 - (S.priceMult - 1) * 45, 10, 100);
    var demand = Math.round((S.rep - 18) * 1.4 + appeal * 3.5 + st * 4 + (Math.random() - 0.5) * 12);
    if (S.boost > 0) demand = Math.round(demand * 1.45);
    var rate = clamp(value / 70, 0.25, 1);
    var occ = Math.min(beds, Math.max(0, Math.round(demand * rate)));
    var income = occ * effPrice();
    var profit = income - upkeep;
    S.coins += profit;
    S.guests += occ;
    S.revenue += income;
    S.profit += profit;

    var repDelta = Math.round((value - 62) / 8 + (occ >= beds * 0.8 ? 1 : -1) + (Math.random() - 0.5) * 2);
    repDelta = clamp(repDelta, -5, 5);
    S.rep = clamp(S.rep + repDelta, 0, 100);

    log('📅 <b>第 ' + S.day + ' 天</b>：客流 ' + demand + '，入住 <b>' + occ + '/' + beds + '</b> 间，营收 ¥' + income + ' − 维护 ¥' + upkeep + ' = <b>' + (profit >= 0 ? '+' : '') + '¥' + profit + '</b>，口碑 ' + (repDelta >= 0 ? '+' : '') + repDelta);

    var ev = YG.randInt(12);
    if (S.boost > 0) S.boost--;
    if (ev === 0) { S.boost = 3; log('🎊 旅游旺季到来，接下来 <b>3 天</b>客流大增'); }
    else if (ev === 1) { S.coins += 200; log('🏢 企业团建包场，进账 <b>¥200</b>'); }
    else if (ev === 2) { S.rep = clamp(S.rep + 3, 0, 100); log('⭐ 客人好评如潮，口碑 <b>+3</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有客人投诉服务，口碑 <b>-2</b>'); }
    else if (ev === 4) { var fix = 80; S.coins -= fix; log('🔧 设施检修支出 <b>¥80</b>'); }

    if (S.rep >= 60 && S.guests >= 200 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，解锁豪华套房、健身房与泳池！'); YG.good(); }
    else if (S.rep >= 80 && S.guests >= 800 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，解锁会议室！'); YG.good(); }

    if (S.coins < 0) { finish('资金周转不灵', '酒店无力支付维护费，只好歇业转让。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 70 && S.profit >= 3000 && stars() >= 4;
      finish(win ? '五星级酒店！' : '营业结束',
        win ? '宾客盈门、口碑载道，你的酒店成了城市地标！' : '一个月过去，多配设施、提升口碑、合理定价会更出色。', win);
      return;
    }
    render();
  }

  $('facBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (b) select(Number(b.getAttribute('data-f')));
  });
  $('hotelGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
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
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
    else if (k === 'n' || k === 'N') nextDay();
  });

  reset(false);
})();
