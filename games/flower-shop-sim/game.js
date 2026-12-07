/* 花店大亨 · 扎花束 / 保鲜度损耗 / 定价 / 清理 / 每日结算 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'flower-shop-sim';
  var BQ = [
    { name: '单支玫瑰', icon: '🌹', cost: 60, upkeep: 4, lv: 1, appeal: 3, cap: 14, wear: 10, tag: '入门' },
    { name: '康乃馨束', icon: '🌸', cost: 110, upkeep: 7, lv: 1, appeal: 5, cap: 14, wear: 11, tag: '温情' },
    { name: '向日葵束', icon: '🌻', cost: 150, upkeep: 9, lv: 2, appeal: 7, cap: 16, wear: 12, tag: '阳光' },
    { name: '混搭花束', icon: '💐', cost: 220, upkeep: 13, lv: 2, appeal: 9, cap: 18, wear: 13, tag: '人气' },
    { name: '进口花礼', icon: '🌷', cost: 320, upkeep: 19, lv: 3, appeal: 13, cap: 20, wear: 16, tag: '高端' }
  ];
  var MAX_DAY = 30, S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effPrice() { return Math.round(42 * S.priceMult); }
  function reset(started) {
    S = {
      coins: 1200, day: 1, rep: 45, sold: 0, revenue: 0, profit: 0, level: 1,
      sel: 0, cursor: 0, cells: [], fresh: [], priceMult: 1, boost: 0,
      over: false, started: !!started
    };
    for (var i = 0; i < 12; i++) { S.cells.push(-1); S.fresh.push(0); }
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden'); else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('💐 <b>花店开张</b>：先在花架扎花束，再按「营业结算」。鲜花每天掉保鲜度，枯萎就卖不出去，记得按 W 保鲜。');
    render();
  }
  function log(html) {
    var el = $('simLog'); el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function workingAppeal() { var a = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.fresh[i] > 0) a += BQ[b].appeal; }); return a; }
  function totalCap() { var c = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.fresh[i] > 0) c += BQ[b].cap; }); return c; }
  function builtCount() { return S.cells.filter(function (b) { return b >= 0; }).length; }
  function wiltCount() { var n = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.fresh[i] <= 0) n++; }); return n; }
  function totalUpkeep() { var u = 0; S.cells.forEach(function (b) { if (b >= 0) u += BQ[b].upkeep; }); return u; }
  function rank() { return clamp(1 + Math.floor((workingAppeal() + S.rep / 8) / 14), 1, 5); }
  function score() { return Math.max(0, Math.round(S.coins + S.rep * 12 + S.sold * 2 + (rank() - 1) * 300 + S.revenue * .2)); }
  function finish(title, text, good) {
    if (S.over) return;
    S.over = true; var sc = score(), isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（售出 ' + S.sold + ' 束，' + rank() + ' 星）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden'); good ? YG.good() : YG.bad(); render();
  }
  function render() {
    $('coins').textContent = '¥' + S.coins; $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep; $('sold').textContent = S.sold;
    $('rank').textContent = new Array(rank() + 1).join('★'); $('best').textContent = YG.best(ID) || 0;
    $('flBar').innerHTML = BQ.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="fl-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-r="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 吸引 ' + f.appeal) + '</small></button>';
    }).join('');
    $('shopGrid').innerHTML = S.cells.map(function (b, i) {
      var empty = b < 0, wilt = !empty && S.fresh[i] <= 0;
      var cls = 'vase' + (i === S.cursor ? ' cursor' : '') + (empty ? ' empty' : '') + (wilt ? ' wilt' : '');
      var fresh = empty ? '' : '<span class="fresh"><i class="' + (S.fresh[i] <= 30 ? 'low' : '') + '" style="width:' + S.fresh[i] + '%"></i></span>';
      return '<div class="' + cls + '" data-i="' + i + '">' + (empty ? '＋ 空架' : '<span>' + BQ[b].icon + '</span>' + fresh + '<span class="tag">' + BQ[b].tag + '</span>') + '</div>';
    }).join('');
    $('priceVal').textContent = Math.round(S.priceMult * 100) + '%';
    $('status').innerHTML = '花束 <b>' + builtCount() + '/12</b> · 可售容量 <b>' + totalCap() + '</b> 束 · 吸引力 <b>' + workingAppeal() + '</b> · 均价 <b>¥' + effPrice() + '</b> · 日养护 <b>¥' + totalUpkeep() + '</b>' +
      (wiltCount() ? ' · 🥀 <b class="warn">' + wiltCount() + ' 束枯萎</b>' : '') +
      (S.boost > 0 ? ' · 🎊 <b>节日旺季</b>（' + S.boost + ' 天）' : '');
  }
  function select(f) {
    if (!S.started || S.over) return;
    if (BQ[f].lv > S.level) return warn('该花束需要花店 ' + BQ[f].lv + ' 级');
    S.sel = f; YG.click(); render();
  }
  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i; var cur = S.cells[i];
    if (cur >= 0 && S.fresh[i] > 0) { log('ℹ️ 花架已有 <b>' + BQ[cur].name + '</b>，点空花架扎新花束。'); YG.click(); render(); return; }
    var f = S.sel;
    if (BQ[f].lv > S.level) return warn('该花束需要花店 ' + BQ[f].lv + ' 级');
    if (S.coins < BQ[f].cost) return warn('资金不足，需要 ¥' + BQ[f].cost);
    S.coins -= BQ[f].cost; S.cells[i] = f; S.fresh[i] = 100;
    log('💐 扎好 <b>' + BQ[f].name + '</b>，花费 ¥' + BQ[f].cost); YG.good(); render();
  }
  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.priceMult + d * .1) * 10) / 10; nv = clamp(nv, .5, 1.8);
    if (nv === S.priceMult) return warn(d > 0 ? '已达涨价上限' : '已达降价下限');
    S.priceMult = nv; YG.click(); render();
  }
  function waterAll() {
    if (!S.started || S.over) return;
    var need = 0; S.cells.forEach(function (b, i) { if (b >= 0) need += 100 - S.fresh[i]; });
    if (need <= 0) return warn('所有花束都很新鲜，无需保鲜');
    var cost = Math.ceil(need * .9);
    if (S.coins < cost) return warn('保鲜需要 ¥' + cost + '，资金不足');
    S.coins -= cost; S.cells.forEach(function (b, i) { if (b >= 0) S.fresh[i] = 100; });
    log('💧 全面保鲜，花费 <b>¥' + cost + '</b>，花束重新鲜活'); YG.good(); render();
  }
  function clearWilt() {
    if (!S.started || S.over) return;
    var n = wiltCount(); if (!n) return warn('没有枯萎的花束需要清理');
    S.cells.forEach(function (b, i) { if (b >= 0 && S.fresh[i] <= 0) { S.cells[i] = -1; S.fresh[i] = 0; } });
    log('🧹 清理了 <b>' + n + '</b> 束枯萎鲜花，腾出花架'); YG.click(); render();
  }
  function nextDay() {
    if (!S.started || S.over) return;
    if (builtCount() === 0) return warn('请至少扎一束花再营业');
    var appeal = workingAppeal(), cap = totalCap();
    if (appeal <= 0 || cap <= 0) log('🥀 所有花束枯萎，今日无货可卖，按 C 清理后重新扎花');
    var rk = rank();
    var value = clamp(50 + appeal * 2 + rk * 4 - (S.priceMult - 1) * 50 - wiltCount() * 5, 10, 100);
    var demand = Math.round((S.rep - 18) * 1.4 + appeal * 4 + rk * 5 + (Math.random() - .5) * 12);
    if (S.boost > 0) demand = Math.round(demand * 1.5);
    var rate = clamp(value / 70, .25, 1);
    var sold = Math.min(cap, Math.max(0, Math.round(demand * rate)));
    var income = sold * effPrice(), upkeep = totalUpkeep(), profit = income - upkeep;
    S.coins += profit; S.sold += sold; S.revenue += income; S.profit += profit;
    var repDelta = clamp(Math.round((value - 62) / 8 + (wiltCount() ? -2 : 1) + (Math.random() - .5) * 2), -5, 5);
    S.rep = clamp(S.rep + repDelta, 0, 100);
    log('📅 <b>第 ' + S.day + ' 天</b>：售出 <b>' + sold + '/' + cap + '</b> 束，收入 ¥' + income + ' − 养护 ¥' + upkeep + ' = <b>' + (profit >= 0 ? '+' : '') + '¥' + profit + '</b>，口碑 ' + (repDelta >= 0 ? '+' : '') + repDelta);
    var wilt = 0, low = 0;
    S.cells.forEach(function (b, i) {
      if (b < 0) return;
      S.fresh[i] -= BQ[b].wear + YG.randInt(4);
      if (S.fresh[i] <= 0) { S.fresh[i] = 0; wilt++; } else if (S.fresh[i] <= 30) low++;
    });
    if (wilt) log('🥀 <b>' + wilt + '</b> 束鲜花枯萎，按 C 清理、W 保鲜');
    else if (low) log('💧 <b>' + low + '</b> 束鲜花保鲜度偏低');
    var ev = YG.randInt(12);
    if (S.boost > 0) S.boost--;
    if (ev === 0) { S.boost = 3; log('🎊 节日旺季来临，接下来 <b>3 天</b>鲜花大卖'); }
    else if (ev === 1) { S.coins += 200; log('💐 企业订花大单，进账 <b>¥200</b>'); }
    else if (ev === 2) { S.rep = clamp(S.rep + 3, 0, 100); log('⭐ 客人好评如潮，口碑 <b>+3</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有客人嫌花不新鲜，口碑 <b>-2</b>'); }
    else if (ev === 4) { var idx = S.cells.findIndex(function (b) { return b >= 0; }); if (idx >= 0) { S.fresh[idx] = Math.max(0, S.fresh[idx] - 25); log('☀️ 高温加速了鲜花枯萎'); } }
    if (S.rep >= 60 && S.sold >= 250 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，解锁向日葵束与混搭花束！'); YG.good(); }
    else if (S.rep >= 80 && S.sold >= 1000 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，解锁进口花礼！'); YG.good(); }
    if (S.coins < 0) { finish('资金链断裂', '花店无力支付养护与运营费用，被迫关门。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 70 && S.profit >= 3500 && rank() >= 4;
      finish(win ? '全城花艺名店！' : '营业结束', win ? '客人从四面八方赶来，你的小店成了全城最浪漫的花艺地标！' : '一个月过去，多扎花束、及时保鲜、合理定价会更精彩。', win);
      return;
    }
    render();
  }
  $('flBar').addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) select(Number(b.getAttribute('data-r'))); });
  $('shopGrid').addEventListener('click', function (e) { var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i'))); });
  $('priceDown').addEventListener('click', function () { adjustPrice(-1); });
  $('priceUp').addEventListener('click', function () { adjustPrice(1); });
  $('waterBtn').addEventListener('click', waterAll);
  $('clearBtn').addEventListener('click', clearWilt);
  $('nextBtn').addEventListener('click', nextDay);
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });
  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '5') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { S.cursor = Math.max(0, S.cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { S.cursor = Math.min(11, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 4); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(11, S.cursor + 4); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'w' || k === 'W') waterAll();
    else if (k === 'c' || k === 'C') clearWilt();
    else if (k === 'n' || k === 'N') nextDay();
  });
  reset(false);
})();
