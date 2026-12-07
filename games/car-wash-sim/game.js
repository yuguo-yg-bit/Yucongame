/* 洗车店大亨 · 工位接单 / 设备损耗 / 定价 / 扩建 / 每日结算 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'car-wash-sim';
  var SRV = [
    { name: '快速冲洗', icon: '💦', cost: 100, upkeep: 6, lv: 1, appeal: 3, cap: 12, wear: 8, tag: '基础' },
    { name: '泡沫精洗', icon: '🫧', cost: 170, upkeep: 10, lv: 1, appeal: 5, cap: 14, wear: 9, tag: '精致' },
    { name: '内饰吸尘', icon: '🧹', cost: 210, upkeep: 12, lv: 2, appeal: 7, cap: 14, wear: 10, tag: '清洁' },
    { name: '打蜡上光', icon: '✨', cost: 240, upkeep: 14, lv: 2, appeal: 8, cap: 16, wear: 11, tag: '美容' },
    { name: '镀晶封釉', icon: '💎', cost: 360, upkeep: 22, lv: 3, appeal: 12, cap: 18, wear: 14, tag: '高端' }
  ];
  var MAX_DAY = 30, S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effPrice() { return Math.round(45 * S.priceMult); }
  function reset(started) {
    S = {
      coins: 1500, day: 1, rep: 45, cars: 0, revenue: 0, profit: 0, level: 1,
      sel: 0, cursor: 0, cells: [], dur: [], priceMult: 1, boost: 0, bays: 9,
      over: false, started: !!started
    };
    for (var i = 0; i < S.bays; i++) { S.cells.push(-1); S.dur.push(0); }
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden'); else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🚗 <b>洗车店开张</b>：先给工位安排服务，再按「营业结算」。设备会损耗，记得按 M 检修。');
    render();
  }
  function log(html) {
    var el = $('simLog'); el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function workingAppeal() { var a = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] > 0) a += SRV[b].appeal; }); return a; }
  function totalCap() { var c = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] > 0) c += SRV[b].cap; }); return c; }
  function builtCount() { return S.cells.filter(function (b) { return b >= 0; }).length; }
  function brokenCount() { var n = 0; S.cells.forEach(function (b, i) { if (b >= 0 && S.dur[i] <= 0) n++; }); return n; }
  function totalUpkeep() { var u = 0; S.cells.forEach(function (b) { if (b >= 0) u += SRV[b].upkeep; }); return u; }
  function rank() { return clamp(1 + Math.floor((workingAppeal() + S.rep / 8) / 14), 1, 5); }
  function score() { return Math.max(0, Math.round(S.coins + S.rep * 12 + S.cars * 2 + (rank() - 1) * 300 + S.revenue * .2)); }
  function finish(title, text, good) {
    if (S.over) return;
    S.over = true; var sc = score(), isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（洗车 ' + S.cars + ' 辆，' + rank() + ' 星）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden'); good ? YG.good() : YG.bad(); render();
  }
  function render() {
    $('coins').textContent = '¥' + S.coins; $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep; $('cars').textContent = S.cars;
    $('rank').textContent = new Array(rank() + 1).join('★'); $('best').textContent = YG.best(ID) || 0;
    $('srvBar').innerHTML = SRV.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="srv-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-r="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 吸引 ' + f.appeal) + '</small></button>';
    }).join('');
    $('washGrid').innerHTML = S.cells.map(function (b, i) {
      var empty = b < 0, broken = !empty && S.dur[i] <= 0;
      var cls = 'bay' + (i === S.cursor ? ' cursor' : '') + (empty ? ' empty' : '') + (broken ? ' broken' : '');
      var prog = empty ? '' : '<span class="prog"><i class="' + (S.dur[i] <= 30 ? 'low' : '') + '" style="width:' + S.dur[i] + '%"></i></span>';
      return '<div class="' + cls + '" data-i="' + i + '">' + (empty ? '＋ 空工位' : '<span class="car">' + SRV[b].icon + '</span>' + prog + '<span class="tag">' + SRV[b].tag + '</span>') + '</div>';
    }).join('');
    $('priceVal').textContent = Math.round(S.priceMult * 100) + '%';
    $('status').innerHTML = '工位 <b>' + builtCount() + '/' + S.bays + '</b> · 可用容量 <b>' + totalCap() + '</b> 辆 · 吸引力 <b>' + workingAppeal() + '</b> · 均价 <b>¥' + effPrice() + '</b> · 日维护 <b>¥' + totalUpkeep() + '</b>' +
      (brokenCount() ? ' · 🔧 <b class="warn">' + brokenCount() + ' 个工位停运</b>' : '') +
      (S.boost > 0 ? ' · 🎊 <b>车流高峰</b>（' + S.boost + ' 天）' : '');
  }
  function select(f) {
    if (!S.started || S.over) return;
    if (SRV[f].lv > S.level) return warn('该服务需要门店 ' + SRV[f].lv + ' 级');
    S.sel = f; YG.click(); render();
  }
  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i; var cur = S.cells[i];
    if (cur >= 0) { log('ℹ️ 工位已安排 <b>' + SRV[cur].name + '</b>，新增服务请点其他空位。'); YG.click(); render(); return; }
    var f = S.sel;
    if (SRV[f].lv > S.level) return warn('该服务需要门店 ' + SRV[f].lv + ' 级');
    if (S.coins < SRV[f].cost) return warn('资金不足，需要 ¥' + SRV[f].cost);
    S.coins -= SRV[f].cost; S.cells[i] = f; S.dur[i] = 100;
    log('🔧 工位配置 <b>' + SRV[f].name + '</b>，花费 ¥' + SRV[f].cost); YG.good(); render();
  }
  function adjustPrice(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.priceMult + d * .1) * 10) / 10; nv = clamp(nv, .5, 1.8);
    if (nv === S.priceMult) return warn(d > 0 ? '已达涨价上限' : '已达降价下限');
    S.priceMult = nv; YG.click(); render();
  }
  function repairAll() {
    if (!S.started || S.over) return;
    var need = 0; S.cells.forEach(function (b, i) { if (b >= 0) need += 100 - S.dur[i]; });
    if (need <= 0) return warn('所有设备都完好，无需检修');
    var cost = Math.ceil(need * 1.2);
    if (S.coins < cost) return warn('检修需要 ¥' + cost + '，资金不足');
    S.coins -= cost; S.cells.forEach(function (b, i) { if (b >= 0) S.dur[i] = 100; });
    log('🔧 全面检修，花费 <b>¥' + cost + '</b>，所有设备焕然一新'); YG.good(); render();
  }
  function expand() {
    if (!S.started || S.over) return;
    if (S.bays >= 15) return warn('场地已满，无法继续扩建');
    var cost = 260 + (S.bays - 9) * 120;
    if (S.coins < cost) return warn('扩建需要 ¥' + cost);
    S.coins -= cost; S.bays++; S.cells.push(-1); S.dur.push(0);
    log('🏗️ 扩建新工位，现有 <b>' + S.bays + '</b> 个工位，花费 ¥' + cost); YG.good(); render();
  }
  function nextDay() {
    if (!S.started || S.over) return;
    if (builtCount() === 0) return warn('请至少配置一个工位再营业');
    var appeal = workingAppeal(), cap = totalCap();
    if (appeal <= 0 || cap <= 0) log('🔧 所有设备停运，今日歇业，收入为 0，按 M 检修');
    var rk = rank();
    var value = clamp(50 + appeal * 2 + rk * 4 - (S.priceMult - 1) * 50 - brokenCount() * 5, 10, 100);
    var demand = Math.round((S.rep - 18) * 1.4 + appeal * 4 + rk * 5 + (Math.random() - .5) * 12);
    if (S.boost > 0) demand = Math.round(demand * 1.5);
    var rate = clamp(value / 70, .25, 1);
    var cars = Math.min(cap, Math.max(0, Math.round(demand * rate)));
    var income = cars * effPrice(), upkeep = totalUpkeep(), profit = income - upkeep;
    S.coins += profit; S.cars += cars; S.revenue += income; S.profit += profit;
    var repDelta = clamp(Math.round((value - 62) / 8 + (brokenCount() ? -2 : 1) + (Math.random() - .5) * 2), -5, 5);
    S.rep = clamp(S.rep + repDelta, 0, 100);
    log('📅 <b>第 ' + S.day + ' 天</b>：洗车 <b>' + cars + '/' + cap + '</b> 辆，收入 ¥' + income + ' − 维护 ¥' + upkeep + ' = <b>' + (profit >= 0 ? '+' : '') + '¥' + profit + '</b>，口碑 ' + (repDelta >= 0 ? '+' : '') + repDelta);
    var broke = 0, worn = 0;
    S.cells.forEach(function (b, i) {
      if (b < 0) return;
      S.dur[i] -= SRV[b].wear + YG.randInt(4);
      if (S.dur[i] <= 0) { S.dur[i] = 0; broke++; } else if (S.dur[i] <= 30) worn++;
    });
    if (broke) log('🔧 <b>' + broke + '</b> 个工位设备停运，按 M 检修');
    else if (worn) log('⚙️ <b>' + worn + '</b> 个工位设备损耗偏高');
    var ev = YG.randInt(12);
    if (S.boost > 0) S.boost--;
    if (ev === 0) { S.boost = 3; log('🎊 车流高峰来临，接下来 <b>3 天</b>生意火爆'); }
    else if (ev === 1) { S.coins += 220; log('🚙 团体洗车大单，进账 <b>¥220</b>'); }
    else if (ev === 2) { S.rep = clamp(S.rep + 3, 0, 100); log('⭐ 车主好评如潮，口碑 <b>+3</b>'); }
    else if (ev === 3) { S.rep = clamp(S.rep - 2, 0, 100); log('📢 有车主投诉洗不干净，口碑 <b>-2</b>'); }
    else if (ev === 4) { var idx = S.cells.findIndex(function (b) { return b >= 0; }); if (idx >= 0) { S.dur[idx] = Math.max(0, S.dur[idx] - 25); log('🌧️ 连续雨天加速了设备损耗'); } }
    if (S.rep >= 60 && S.cars >= 250 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，解锁内饰吸尘与打蜡！'); YG.good(); }
    else if (S.rep >= 80 && S.cars >= 1000 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，解锁镀晶封釉！'); YG.good(); }
    if (S.coins < 0) { finish('资金链断裂', '门店无力支付维护与运营费用，被迫关门。', false); return; }
    S.day++;
    if (S.day > MAX_DAY) {
      var win = S.rep >= 70 && S.profit >= 3500 && rank() >= 4;
      finish(win ? '五星级洗车名店！' : '营业结束', win ? '车主从四面八方赶来，你的店成了全城信赖的美容名店！' : '一个月过去，多开工位、及时检修、合理定价会更精彩。', win);
      return;
    }
    render();
  }
  $('srvBar').addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) select(Number(b.getAttribute('data-r'))); });
  $('washGrid').addEventListener('click', function (e) { var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i'))); });
  $('priceDown').addEventListener('click', function () { adjustPrice(-1); });
  $('priceUp').addEventListener('click', function () { adjustPrice(1); });
  $('repairBtn').addEventListener('click', repairAll);
  $('buildBtn').addEventListener('click', expand);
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
    else if (k === 'ArrowRight') { S.cursor = Math.min(S.bays - 1, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 3); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(S.bays - 1, S.cursor + 3); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === '[') { adjustPrice(-1); e.preventDefault(); }
    else if (k === ']') { adjustPrice(1); e.preventDefault(); }
    else if (k === 'm' || k === 'M') repairAll();
    else if (k === 'b' || k === 'B') expand();
    else if (k === 'n' || k === 'N') nextDay();
  });
  reset(false);
})();
