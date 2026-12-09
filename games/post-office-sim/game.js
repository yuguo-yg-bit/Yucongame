/* 玉国游戏 · 邮局大亨：驿路风云
 * 30 天经营 / 分拣工时与体力 / 五条航线与动态运价 / 天气与事件抉择 / 成就与评级 */
(function () {
  'use strict';
  var ID = 'post-office-sim';
  var $ = function (id) { return document.getElementById(id); };
  var META = ID + '_meta';
  var meta = (function () {
    var m = { ach: {}, maxDay: 0 };
    try { var r = localStorage.getItem('yuconfin_' + META); if (r) { var p = JSON.parse(r); m.ach = p.ach || {}; m.maxDay = p.maxDay || 0; } } catch (e) {}
    return m;
  })();
  function saveMeta() { try { localStorage.setItem('yuconfin_' + META, JSON.stringify(meta)); } catch (e) {} }

  var WEATHER = [
    { n: '晴空', ic: '☀️', rate: 1.0, note: '航班正常' },
    { n: '小雨', ic: '🌧️', rate: 1.05, note: '陆运慢 10%' },
    { n: '台风', ic: '🌀', rate: 1.35, note: '空运停飞，包裹 +3' },
    { n: '霜冻', ic: '❄️', rate: 1.15, note: '冷链需求大增' },
    { n: '集市', ic: '🎪', rate: 0.85, note: '同城包裹爆满' }
  ];
  var ROUTES = [
    { k: 'local', n: '同城急送', ic: '🛵', rate: 14, fuel: 1, days: 0, need: 0, cap: function (s) { return s.vans * 6; } },
    { k: 'cross', n: '跨省干线', ic: '🚚', rate: 26, fuel: 3, days: 1, need: 4, cap: function (s) { return s.trucks * 5; } },
    { k: 'intl', n: '国际空运', ic: '✈️', rate: 44, fuel: 6, days: 1, need: 9, cap: function (s) { return s.planes * 3; } },
    { k: 'cold', n: '冷链专送', ic: '🧊', rate: 38, fuel: 4, days: 1, need: 14, cap: function (s) { return s.cold * 4; } },
    { k: 'night', n: '夜间直达', ic: '🌙', rate: 34, fuel: 2, days: 0, need: 20, cap: function (s) { return s.night ? 8 : 0; } }
  ];
  var TYPES = {
    normal: { n: '平信', ic: '✉️', mul: 1 },
    express: { n: '急件', ic: '⚡', mul: 1.6 },
    fragile: { n: '易碎', ic: '🥚', mul: 1.3 },
    cold: { n: '生鲜', ic: '🧊', mul: 1.5 },
    bulk: { n: '大宗', ic: '📦', mul: 0.8 }
  };
  var ACH = [
    { k: 'firstS', n: '金字招牌', d: '拿到一次 S 级日评' },
    { k: 'rich', n: '日进斗金', d: '现金突破 ¥10000' },
    { k: 'rep90', n: '街坊信赖', d: '口碑达到 90' },
    { k: 'perfectDay', n: '零延误', d: '一整天没有延误' },
    { k: 'routes', n: '四通八达', d: '解锁全部 5 条航线' },
    { k: 'tech', n: '科技邮政', d: '分拣机升到 2 级' },
    { k: 'finish', n: '群岛枢纽', d: '完成 30 天经营' },
    { k: 'champion', n: '邮政大臣', d: '终局总分 ≥ 12000' }
  ];
  var EVENTS = [
    { t: '🎪 节日爆单', d: '邻岛庆典，明天包裹暴涨。接下这波生意吗？', a: ['接下大单（广告 +2）', '稳妥起见（口碑 -3）'], f: function (s, i) { if (i === 0) s.ads += 2; else s.rep = Math.max(0, s.rep - 3); } },
    { t: '🌀 台风预警', d: '气象台说夜里会有台风，空运恐停飞。', a: ['加固机库 ¥400', '硬扛过去'], f: function (s, i) { if (i === 0) s.cash -= 400; else { s.stormNext = true; s.rep = Math.max(0, s.rep - 4); } } },
    { t: '🤝 大客户合同', d: '商会想签长期寄件合约：先付 ¥600，但生鲜件会变多。', a: ['签约', '婉拒'], f: function (s, i) { if (i === 0) { s.cash += 600; s.contracts++; s.contractDays = 5; } } },
    { t: '⛽ 油荒', d: '油价飞涨，今天燃油单价额外 +¥3。', a: ['花钱囤油 ¥500', '硬着头皮运营'], f: function (s, i) { if (i === 0) s.cash -= 500; else s.fuelPrice += 3; } },
    { t: '🔧 设备故障', d: '分拣机卡住了，维修要 ¥350，否则暂停一天。', a: ['立刻维修', '凑合一天'], f: function (s, i) { if (i === 0) s.cash -= 350; else s.sorterBroken = 1; } },
    { t: '🧑‍🏫 学徒应聘', d: '年轻人愿意免费帮忙，但一开始容易疲劳。', a: ['录用他', '婉拒'], f: function (s, i) { if (i === 0) s.staff.push({ name: '学徒', fatigue: 45, skill: 0 }); } }
  ];

  var S = null, running = false, selectedStaff = 0, selectedLoad = -1;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; saveMeta();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function toast(msg) {
    $('msg').textContent = msg;
    $('msg').classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { $('msg').classList.remove('show'); }, 2600);
  }
  function unlockedRoutes() { return ROUTES.filter(function (r) { return S.day >= r.need; }).length; }
  function rank() {
    if (!S.stars) return '--';
    var n = S.stars.filter(function (x) { return x === 3; }).length;
    return n >= 20 ? '群岛邮政大臣' : n >= 12 ? '区域枢纽' : n >= 5 ? '社区名局' : '见习驿站';
  }
  function hud() {
    $('score').textContent = finalScore();
    $('extra').textContent = '¥' + (S ? S.cash : 5000);
    $('best').textContent = YG.best(ID) || '--';
  }
  function finalScore() {
    if (!S) return 0;
    return Math.max(0, Math.round(S.cash + S.rep * 20 + unlockedRoutes() * 150 + S.contracts * 120 +
      ACH.filter(function (a) { return meta.ach[a.k]; }).length * 100));
  }
  function makeParcels(count) {
    var arr = [];
    for (var i = 0; i < count; i++) {
      var r = Math.random();
      var t = r < .42 ? 'normal' : r < .62 ? 'express' : r < .76 ? 'fragile' : r < .9 ? 'cold' : 'bulk';
      if (S.day < 5 && (t === 'cold' || t === 'fragile')) t = 'normal';
      if (S.contractDays > 0 && Math.random() < .35) t = 'cold';
      arr.push({ id: i + '_' + S.day, t: t, w: 1 + YG.randInt(t === 'bulk' ? 6 : 5), due: S.day + (t === 'express' ? 0 : YG.randInt(3)) });
    }
    return arr;
  }
  function newDay() {
    S.h = 8 + S.staff.length;
    S.w = YG.randInt(S.day < 6 ? 2 : WEATHER.length);
    if (S.stormNext) { S.w = 2; S.stormNext = false; }
    S.market = .8 + Math.random() * .6;
    S.fuelPrice = 4 + YG.randInt(6);
    S.staged = []; S.shipped = []; selectedLoad = -1;
    S.dayIncome = 0; S.lateToday = 0; S.delivered = 0;
    var n = 5 + YG.randInt(5) + Math.floor(S.rep / 30) + S.ads + (S.w === 4 ? 2 : 0) + (S.w === 2 ? 3 : 0);
    S.parcels = makeParcels(Math.min(22, n));
    if (S.day === 30) { S.parcels = S.parcels.concat(makeParcels(4)); toast('🏁 终局日：群岛邮政大赛！'); }
    S.event = null;
    if (S.day > 2 && Math.random() < .45) {
      var e = EVENTS[YG.randInt(EVENTS.length)];
      S.event = { t: e.t, d: e.d, a: e.a, f: e.f };
    }
    render();
  }
  function start() {
    S = {
      day: 1, cash: 5000, rep: 50, stars: [], staff: [
        { name: '老张', fatigue: 10, skill: 0 }, { name: '小美', fatigue: 5, skill: 0 }
      ],
      vans: 1, trucks: 0, planes: 0, cold: 0, night: false, sorter: 0, sorterBroken: 0,
      ads: 0, contracts: 0, contractDays: 0, stormNext: false,
      parcels: [], staged: [], shipped: [], event: null, dayIncome: 0, lateToday: 0, delivered: 0,
      h: 10, w: 0, market: 1, fuelPrice: 5
    };
    selectedStaff = 0; running = true;
    $('overlay').classList.add('hidden');
    newDay(); hud();
    toast('📮 第 1 天开工！点员工 → 点包裹分拣，再点航线装车。');
  }
  function finish(reason) {
    if (!running) return;
    running = false;
    var score = finalScore();
    var isNew = YG.best(ID, score);
    if (S.day > meta.maxDay) { meta.maxDay = S.day; saveMeta(); }
    if (score >= 12000) ach('champion');
    $('ovTitle').textContent = reason ? '💥 邮局破产' : '🏆 30 天经营结算';
    $('ovText').innerHTML = (reason ? reason + '　' : '') +
      '坚持 ' + S.day + ' 天 · 口碑 ' + S.rep + ' · ' + rank() +
      '<br>总资产 ¥' + S.cash + '　终局得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一间邮局';
    $('overlay').classList.remove('hidden'); YG.bad(); hud();
  }
  function sortParcel(i) {
    if (!running || S.event) return;
    var p = S.parcels[i]; if (!p) return;
    var st = S.staff[selectedStaff];
    if (!st || st.fatigue >= 100) { toast('😓 ' + st.name + ' 太累了，换一位员工或让他休息。'); YG.bad(); return; }
    if (S.h < 1) { toast('⏰ 今日工时用完，请结束当天。'); YG.bad(); return; }
    S.h--; S.parcels.splice(i, 1);
    var cost = Math.max(1, 3 + p.w * 2 - (S.sorterBroken ? 0 : S.sorter * 2));
    st.fatigue = Math.min(100, st.fatigue + cost);
    p.by = selectedStaff;
    S.staged.push(p);
    selectedLoad = S.staged.length - 1;
    YG.click(); render();
  }
  function dispatch(ri) {
    if (!running || S.event) return;
    var route = ROUTES[ri];
    if (S.day < route.need) { toast('🔒 第 ' + route.need + ' 天解锁「' + route.n + '」。'); YG.bad(); return; }
    var p = S.staged[selectedLoad >= 0 ? selectedLoad : S.staged.length - 1];
    if (!p) { toast('装车区是空的，先分拣一件包裹。'); return; }
    var cap = route.cap(S);
    if (route.k === 'intl' && S.w === 2) { toast('🌀 台风天国际航班停飞！'); YG.bad(); return; }
    if (route.k === 'cold' && p.t !== 'cold' && p.t !== 'fragile') { toast('🧊 冷链专送只接生鲜和易碎件。'); return; }
    var used = 0;
    S.shipped.forEach(function (x) { if (x.ri === ri) used += x.w; });
    if (used + p.w > cap) { toast('🚛 ' + route.n + ' 运力不足（' + used + '/' + cap + '），需要买车。'); YG.bad(); return; }
    var st = S.staff[p.by];
    var eff = st.fatigue > 80 ? .8 : 1;
    var rate = route.rate * S.market * WEATHER[S.w].rate * TYPES[p.t].mul * (1 + st.skill * .12) * eff;
    var income = Math.round(p.w * rate);
    var oil = Math.round(p.w * route.fuel * S.fuelPrice * .5);
    S.cash += income - oil; S.dayIncome += income - oil;
    var arrive = S.day + route.days;
    var late = arrive > p.due;
    var damaged = (p.t === 'cold' || p.t === 'fragile') && route.k !== 'cold';
    if (late) { S.rep = Math.max(0, S.rep - 6); S.lateToday++; S.cash -= Math.round(income * .5); }
    if (damaged) { S.rep = Math.max(0, S.rep - 4); S.cash -= Math.round(income * .4); }
    if (p.t === 'express' && !late) S.rep = Math.min(100, S.rep + 1);
    S.rep = Math.min(100, S.rep + (late ? 0 : 1));
    S.shipped.push({ ri: ri, w: p.w, income: income, oil: oil, late: late });
    S.delivered++;
    S.staged.splice(selectedLoad >= 0 ? selectedLoad : S.staged.length - 1, 1);
    selectedLoad = -1;
    YG.click();
    toast((late ? '⏰ 延误！' : damaged ? '🥚 破损！' : '✅ 已发出 ') + route.n + '　运费 ¥' + income + '　油费 ¥' + oil);
    if (S.cash >= 10000) ach('rich');
    if (S.rep >= 90) ach('rep90');
    render(); hud();
  }
  function buy(k) {
    if (!running || S.event) return;
    var price = { hire: 600, train: 450, van: 900, truck: 1800, plane: 2600, cold: 1500, night: 2200, sorter: 1200, ads: 400, repair: 350 }[k];
    if (k === 'rest') { rest(selectedStaff); return; }
    if (S.cash < price) { toast('💰 现金不足，需要 ¥' + price); YG.bad(); return; }
    if (k === 'hire') { if (S.staff.length >= 5) { toast('员工最多 5 位。'); return; } S.staff.push({ name: '员工' + (S.staff.length + 1), fatigue: 10, skill: 0 }); }
    else if (k === 'train') { var t = S.staff[selectedStaff]; if (t.skill >= 3) { toast('这位员工已培训到顶。'); return; } if (S.h < 1) { toast('工时不足，培训暂停。'); return; } S.h--; t.skill++; }
    else if (k === 'van') S.vans++;
    else if (k === 'truck') S.trucks++;
    else if (k === 'plane') S.planes++;
    else if (k === 'cold') S.cold++;
    else if (k === 'night') S.night = true;
    else if (k === 'sorter') { S.sorter++; if (S.sorter >= 2) ach('tech'); }
    else if (k === 'ads') S.ads++;
    else if (k === 'repair') { S.sorterBroken = 0; }
    S.cash -= price; YG.good(); toast('🛠️ 操作成功，花费 ¥' + price);
    if (unlockedRoutes() >= 5) ach('routes');
    render(); hud();
  }
  function rest(i) {
    if (!running || S.event) return;
    var st = S.staff[i];
    if (!st || S.h < 2) { toast('休息需要 2 工时。'); return; }
    S.h -= 2; st.fatigue = Math.max(0, st.fatigue - 45);
    YG.click(); toast(st.name + ' 休息了一下，体力恢复。'); render();
  }
  function endDay() {
    if (!running || S.event) return;
    if (S.staged.length) { toast('装车区还有 ' + S.staged.length + ' 件未发出，会算延误！'); S.lateToday += S.staged.length; S.rep = Math.max(0, S.rep - S.staged.length * 3); }
    var wages = S.staff.reduce(function (a, s) { return a + 90 + s.skill * 40; }, 0);
    var overhead = 120 + S.vans * 30 + S.trucks * 60 + S.planes * 100 + S.cold * 55;
    S.cash -= wages + overhead;
    if (S.lateToday === 0) { S.rep = Math.min(100, S.rep + 1); ach('perfectDay'); }
    var rate = S.lateToday === 0 ? (S.dayIncome >= 500 ? 'S' : 'A') : S.lateToday <= 2 ? 'B' : 'C';
    S.stars.push(rate === 'S' ? 3 : rate === 'A' ? 2 : rate === 'B' ? 1 : 0);
    if (rate === 'S') { S.cash += 300; ach('firstS'); }
    toast('📊 第 ' + S.day + ' 天结算：' + rate + ' 级 · 收入 ¥' + S.dayIncome + ' · 工资 ¥' + wages + ' · 管理费 ¥' + overhead);
    YG.note(rate === 'S' ? 6 : 3);
    if (S.cash < 0) { finish('现金流断裂'); return; }
    if (S.rep <= 0) { finish('口碑彻底崩塌'); return; }
    if (S.day >= 30) { ach('finish'); finish(); return; }
    S.day++;
    if (S.contractDays > 0) S.contractDays--;
    S.staff.forEach(function (t) { t.fatigue = Math.max(0, t.fatigue - 25); });
    newDay(); hud();
  }
  function chooseEvent(i) {
    if (!S.event) return;
    var e = S.event; S.event = null; e.f(S, i);
    YG.good(); toast('📰 ' + e.t + '：' + e.a[i]); render(); hud();
  }
  function render() {
    var w = WEATHER[S.w];
    $('dayLine').innerHTML = '第 <b>' + S.day + '</b> / 30 天　' + w.ic + ' ' + w.n +
      '　行情 <b>×' + S.market.toFixed(2) + '</b>　油价 <b>¥' + S.fuelPrice + '</b>';
    $('dayNote').textContent = w.note + '　·　' + (S.h > 0 ? '今日工时 ' + S.h : '工时已用尽') + '　·　' + rank();
    var sh = '';
    S.staff.forEach(function (t, i) {
      var lv = t.fatigue > 80 ? '累' : t.fatigue > 60 ? '疲' : '佳';
      sh += '<button class="staff' + (i === selectedStaff ? ' sel' : '') + '" data-i="' + i + '">' +
        '<b>' + esc(t.name) + '</b><small>体力 ' + t.fatigue + '% · 技能 ' + t.skill + ' · ' + lv + '</small>' +
        '<i style="width:' + t.fatigue + '%"></i></button>';
    });
    $('staffList').innerHTML = sh;
    $('waitList').innerHTML = S.parcels.length ? S.parcels.map(function (p, i) {
      var t = TYPES[p.t];
      return '<button class="pkg" data-i="' + i + '">' + t.ic + ' <b>' + t.n + '</b> ' + p.w + 'kg' +
        (p.due === S.day ? '<em>今日必须送达</em>' : '') + '</button>';
    }).join('') : '<div class="empty">今日包裹已全部分拣</div>';
    $('loadList').innerHTML = S.staged.length ? S.staged.map(function (p, i) {
      return '<button class="pkg load' + (i === selectedLoad ? ' sel' : '') + '" data-i="' + i + '">' +
        TYPES[p.t].ic + ' ' + TYPES[p.t].n + ' ' + p.w + 'kg · ' + S.staff[p.by].name + '</button>';
    }).join('') : '<div class="empty">装车区空 · 点包裹分拣</div>';
    $('routeList').innerHTML = ROUTES.map(function (r, i) {
      var lock = S.day < r.need;
      var used = 0; S.shipped.forEach(function (x) { if (x.ri === i) used += x.w; });
      var cap = r.cap(S);
      var rate = Math.round(r.rate * S.market * w.rate);
      return '<button class="route' + (lock ? ' lock' : '') + '" data-i="' + i + '">' +
        '<b>' + r.ic + ' ' + r.n + '</b><span>¥' + rate + '/kg · ' + (lock ? '第' + r.need + '天解锁' : '运力 ' + used + '/' + cap) + '</span>' +
        '<small>' + (r.days ? '次日送达' : '当日送达') + (r.fuel >= 4 ? ' · 耗油高' : '') + '</small></button>';
    }).join('');
    var eb = $('eventBox');
    if (S.event) {
      eb.innerHTML = '<b>' + S.event.t + '</b><p>' + S.event.d + '</p><div class="row">' +
        S.event.a.map(function (a, i) { return '<button class="gbtn" data-e="' + i + '">' + a + '</button>'; }).join('') + '</div>';
      eb.classList.remove('hidden');
    } else { eb.classList.add('hidden'); eb.innerHTML = ''; }
    $('achLine').textContent = '🏅 ' + ACH.filter(function (a) { return meta.ach[a.k]; }).length + '/' + ACH.length +
      ' 成就　·　' + S.shipped.length + ' 件已发运　·　今日 ' + S.delivered + ' 件';
    hud();
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  $('staffList').addEventListener('click', function (e) {
    var b = e.target.closest('.staff'); if (!b) return;
    selectedStaff = Number(b.getAttribute('data-i')); render();
  });
  $('waitList').addEventListener('click', function (e) {
    var b = e.target.closest('.pkg'); if (!b) return;
    sortParcel(Number(b.getAttribute('data-i')));
  });
  $('loadList').addEventListener('click', function (e) {
    var b = e.target.closest('.pkg'); if (!b) return;
    selectedLoad = Number(b.getAttribute('data-i')); render();
  });
  $('routeList').addEventListener('click', function (e) {
    var b = e.target.closest('.route'); if (b) dispatch(Number(b.getAttribute('data-i')));
  });
  $('eventBox').addEventListener('click', function (e) {
    var b = e.target.closest('[data-e]'); if (b) chooseEvent(Number(b.getAttribute('data-e')));
  });
  $('shop').addEventListener('click', function (e) {
    var b = e.target.closest('[data-b]'); if (!b) return;
    var k = b.getAttribute('data-b');
    if (k === 'rest') rest(selectedStaff); else buy(k);
  });
  $('endBtn').addEventListener('click', endDay);
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k >= '1' && k <= '5') { dispatch(Number(k) - 1); e.preventDefault(); }
    else if (k.toLowerCase() === 'n') { endDay(); e.preventDefault(); }
    else if (k.toLowerCase() === 'r') { rest(selectedStaff); e.preventDefault(); }
  });
  $('ovText').innerHTML = '30 天把社区小邮局做成群岛枢纽。<br>点员工 → 点包裹分拣（耗工时与体力）→ 点航线装车。<br>' +
    '急件当日必达、生鲜要走冷链、台风天停飞、行情与油价每天波动。<br>' +
    '现金 &lt; 0 或口碑归零即破产。成就与最佳记录会永久保留。';
  hud();
})();
