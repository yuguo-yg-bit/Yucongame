/* 城市建造 · 地块规划 / 月度结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var BLD = [
    { name: '住宅', short: '住', icon: '🏠', cost: 60, upkeep: 2, income: 8, happy: 0, pop: 6, level: 1 },
    { name: '商铺', short: '商', icon: '🏪', cost: 90, upkeep: 4, income: 18, happy: -1, pop: 0, level: 1 },
    { name: '道路', short: '路', icon: '🛣️', cost: 15, upkeep: 1, income: 0, happy: 0, pop: 0, level: 1 },
    { name: '公园', short: '园', icon: '🌳', cost: 70, upkeep: 3, income: 0, happy: 6, pop: 0, level: 1 },
    { name: '工厂', short: '厂', icon: '🏭', cost: 140, upkeep: 8, income: 40, happy: -4, pop: 0, level: 2 }
  ];
  var SIZE = 8, MAX_MONTH = 24;
  var S = {}, cursor = 0;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function reset(started) {
    S = {
      coins: 600, month: 1, pop: 0, happy: 60, level: 1, sel: 0, demo: false,
      cells: [], over: false, started: !!started
    };
    for (var i = 0; i < SIZE * SIZE; i++) S.cells.push(-1);
    cursor = 0;
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🏙️ <b>规划局成立</b>：600 万资金、64 块空地。先修几条路，再沿路盖住宅和商铺。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 26) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }

  function score() {
    return Math.max(0, S.pop * 12 + S.coins + S.happy * 3 + (S.level - 1) * 120);
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best('city_best', sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（人口 ' + S.pop + '，幸福度 ' + S.happy + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('pop').textContent = S.pop;
    $('month').textContent = S.month + '/' + MAX_MONTH;
    $('happy').textContent = S.happy;
    $('best').textContent = YG.best('city_best') || 0;

    var btns = $('buildBar').children;
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('sel', i === S.sel);
      btns[i].classList.toggle('locked', BLD[i].level > S.level);
      btns[i].title = BLD[i].level > S.level ? '需要城市 ' + BLD[i].level + ' 级' : BLD[i].name;
    }

    $('cityGrid').innerHTML = S.cells.map(function (b, i) {
      var cls = 'cplot' + (b === 2 ? ' road' : '') + (i === cursor ? ' cursor' : '');
      var inner = b < 0 ? '' : BLD[b].icon + '<span class="tag">' + BLD[b].short + '</span>';
      return '<div class="' + cls + '" data-i="' + i + '">' + inner + '</div>';
    }).join('');

    $('status').innerHTML = (S.demo ? '<b>拆除模式</b>：点已建地块可返还原价一半 · ' : '当前建筑：<b>' + BLD[S.sel].name + '</b> · ') +
      '城市等级 <b>' + S.level + '</b> · 税收倍率 <b>' + (0.5 + S.happy / 100).toFixed(2) + 'x</b> · 目标人口 <b>100</b>';
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';
  }

  function select(i) {
    if (!S.started || S.over) return;
    if (BLD[i].level > S.level) return warn('该建筑需要城市 ' + BLD[i].level + ' 级');
    S.sel = i; S.demo = false; YG.click(); render();
  }

  function neighbors(i) {
    var x = i % SIZE, y = Math.floor(i / SIZE), out = [];
    if (x > 0) out.push(i - 1);
    if (x < SIZE - 1) out.push(i + 1);
    if (y > 0) out.push(i - SIZE);
    if (y < SIZE - 1) out.push(i + SIZE);
    return out;
  }

  function act(i) {
    if (!S.started || S.over) return;
    cursor = i;
    var cur = S.cells[i];
    if (S.demo) {
      if (cur < 0) return warn('这里是空地，没有可拆除的建筑');
      var refund = Math.floor(BLD[cur].cost / 2);
      S.coins += refund; S.cells[i] = -1;
      log('🧨 拆除 <b>' + BLD[cur].name + '</b>，返还 ¥' + refund);
      YG.click(); render(); return;
    }
    if (cur >= 0) {
      log('ℹ️ 这里已有 <b>' + BLD[cur].name + '</b>。按 X 进入拆除模式可清空地块。');
      YG.click(); render(); return;
    }
    var b = BLD[S.sel];
    if (b.level > S.level) return warn('该建筑需要城市 ' + b.level + ' 级');
    if (S.coins < b.cost) return warn('资金不足，需要 ¥' + b.cost);
    S.coins -= b.cost;
    S.cells[i] = S.sel;
    S.happy = clamp(S.happy + b.happy, 0, 100);
    S.pop += b.pop;
    log('🏗️ 建成 <b>' + b.name + '</b>，花费 ¥' + b.cost +
      (b.happy ? '，幸福度 ' + (b.happy > 0 ? '+' : '') + b.happy : ''));
    YG.good(); render();
  }

  function nextMonth() {
    if (!S.started || S.over) return;
    S.month++;
    var counts = [0, 0, 0, 0, 0], base = 0, upkeep = 0;
    for (var i = 0; i < S.cells.length; i++) {
      var b = S.cells[i];
      if (b < 0) continue;
      counts[b]++;
      upkeep += BLD[b].upkeep;
      var inc = BLD[b].income;
      if (b !== 2 && inc > 0) {
        var road = neighbors(i).some(function (n) { return S.cells[n] === 2; });
        if (road) inc = Math.round(inc * 1.5);
      }
      base += inc;
    }
    var income = Math.max(0, Math.round(base * (0.5 + S.happy / 100)));
    S.coins += income - upkeep;
    log('📅 <b>第 ' + S.month + ' 月</b>：税收 ¥' + income + '，维护 ¥' + upkeep + '，净收 ¥' + (income - upkeep));

    var drift = counts[3] - counts[4] * 2 + (counts[2] > 0 ? 1 : 0) - 1;
    S.happy = clamp(S.happy + drift, 0, 100);
    var growth = S.happy >= 50 ? Math.floor((S.happy - 45) / 5) + Math.floor(counts[0] / 2) : -2;
    S.pop = Math.max(0, S.pop + growth);
    log('👥 人口 ' + (growth >= 0 ? '+' : '') + growth + ' → <b>' + S.pop + '</b>，幸福度 ' + S.happy);

    var ev = YG.randInt(8);
    if (ev === 0) { var bonus = 60 + S.level * 20; S.coins += bonus; log('🎊 招商成功，企业入驻带来 <b>¥' + bonus + '</b>'); }
    else if (ev === 1) { S.pop += 6; log('🚚 一批新居民搬入城市，人口 <b>+6</b>'); }
    else if (ev === 2) { S.coins -= 45; log('🌧️ 连续暴雨，市政抢修支出 <b>¥45</b>'); }
    else if (ev === 3) { S.happy = clamp(S.happy - 6, 0, 100); log('📢 市民投诉增多，幸福度 <b>-6</b>'); }

    if (S.pop >= 75 && S.level < 3) { S.level = 3; log('🌟 城市晋升 <b>3 级</b>，商圈全面繁荣'); YG.good(); }
    else if (S.pop >= 30 && S.level < 2) { S.level = 2; log('🌟 城市晋升 <b>2 级</b>，工厂已解锁'); YG.good(); }

    if (S.coins < 0) {
      finish('财政破产', '城市无力支付维护费，第 ' + S.month + ' 月市政停摆。', false);
      return;
    }
    if (S.month > MAX_MONTH) {
      var win = S.pop >= 100;
      finish(win ? '百年名城！' : '任期结束',
        win ? '人口突破百万，一座幸福宜居的新城拔地而起！' : '任期届满，下次记得早点修路、多建住宅。', win);
      return;
    }
    render();
  }

  $('buildBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-b]');
    if (b) select(Number(b.getAttribute('data-b')));
  });
  $('cityGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]');
    if (c) act(Number(c.getAttribute('data-i')));
  });
  $('nextBtn').addEventListener('click', nextMonth);
  $('demoBtn').addEventListener('click', function () {
    if (!S.started || S.over) return;
    S.demo = !S.demo; YG.click(); render();
  });
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '5') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { cursor = Math.max(0, cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { cursor = Math.min(SIZE * SIZE - 1, cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { cursor = Math.max(0, cursor - SIZE); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { cursor = Math.min(SIZE * SIZE - 1, cursor + SIZE); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(cursor); e.preventDefault(); }
    else if (k === 'm' || k === 'M') nextMonth();
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
  });

  reset(false);
})();
