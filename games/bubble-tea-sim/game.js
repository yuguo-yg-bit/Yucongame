(function () {
  'use strict';
  var ID = 'bubble-tea-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30;

  var BASES = [
    { n: '红茶', icon: '🫖' }, { n: '绿茶', icon: '🍵' },
    { n: '乌龙', icon: '🍶' }, { n: '芋泥', icon: '🍠' }
  ];
  var TOPS = [
    { n: '珍珠', icon: '⚫' }, { n: '椰果', icon: '🥥' },
    { n: '布丁', icon: '🍮' }, { n: '奶盖', icon: '🥛' }
  ];
  var SUGARS = [ { n: '无糖' }, { n: '半糖' }, { n: '全糖' } ];

  /* 配方：b=茶底 t=配料 s=甜度，day=解锁天数，price=基础售价 */
  var MENUS = [
    { n: '招牌珍珠奶茶', icon: '🧋', b: 0, t: 0, s: 1, price: 22, day: 1 },
    { n: '茉莉椰果绿茶', icon: '🍵', b: 1, t: 1, s: 1, price: 24, day: 1 },
    { n: '乌龙海盐奶盖', icon: '🍶', b: 2, t: 3, s: 0, price: 28, day: 1 },
    { n: '芋泥布丁奶', icon: '🍠', b: 3, t: 2, s: 2, price: 30, day: 3 },
    { n: '经典红茶奶盖', icon: '🥛', b: 0, t: 3, s: 1, price: 26, day: 5 },
    { n: '黑糖珍珠绿', icon: '🧋', b: 1, t: 0, s: 2, price: 25, day: 7 },
    { n: '清香乌龙椰果', icon: '🍶', b: 2, t: 1, s: 0, price: 27, day: 9 },
    { n: '芋泥珍珠波波', icon: '🍠', b: 3, t: 0, s: 1, price: 32, day: 11 },
    { n: '绿意布丁奶', icon: '🍵', b: 1, t: 2, s: 2, price: 29, day: 13 },
    { n: '乌龙珍奶', icon: '🧋', b: 2, t: 0, s: 1, price: 30, day: 15 },
    { n: '芋泥椰椰', icon: '🥥', b: 3, t: 1, s: 0, price: 34, day: 18 },
    { n: '至尊奶盖红', icon: '👑', b: 0, t: 3, s: 2, price: 36, day: 21 }
  ];

  var coins, day, rep, served, correct, wrong, qi, queue;
  var selB, selT, selS, staffLv, equipLv, adLv, menuLv;
  var started = false, over = false;

  function unlockDay() { return day + menuLv * 4; }
  function availMenus() {
    var a = [], lim = unlockDay();
    for (var i = 0; i < MENUS.length; i++) if (MENUS[i].day <= lim) a.push(i);
    return a;
  }
  function unitPrice(m) { return Math.round(m.price * (1 + equipLv * 0.18)); }
  function upkeep() { return 130 + staffLv * 95 + equipLv * 70 + adLv * 65 + menuLv * 40; }
  function upCost(k) {
    if (k === 'staff') return 480 * (staffLv + 1);
    if (k === 'equip') return 420 * (equipLv + 1);
    if (k === 'ad') return 360 * (adLv + 1);
    return 600 * (menuLv + 1);
  }
  function maxLv(k) { return k === 'menu' ? 3 : 5; }
  function lvOf(k) { return k === 'staff' ? staffLv : k === 'equip' ? equipLv : k === 'ad' ? adLv : menuLv; }

  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('served').textContent = served;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderPicks() {
    var rows = [
      { box: 'baseRow', list: BASES, key: 'b' },
      { box: 'topRow', list: TOPS, key: 't' },
      { box: 'sugarRow', list: SUGARS, key: 's' }
    ];
    var keys = ['1', '2', '3', '4', 'Q', 'W', 'E', 'T', 'A', 'S', 'D'];
    var n = 0;
    for (var r = 0; r < rows.length; r++) {
      (function (cfg, ri) {
        var box = $(cfg.box); box.innerHTML = '';
        for (var i = 0; i < cfg.list.length; i++) {
          (function (idx) {
            var it = cfg.list[idx];
            var chosen = ri === 0 ? selB : ri === 1 ? selT : selS;
            var el = document.createElement('div');
            el.className = 'pick' + (chosen === idx ? ' sel' : '');
            var head = (it.icon ? it.icon + ' ' : '') + it.n;
            el.textContent = head;
            var s = document.createElement('small');
            s.textContent = keys[n + idx]; el.appendChild(s);
            el.addEventListener('click', function () { pick(ri, idx); });
            box.appendChild(el);
          })(i);
        }
        n += cfg.list.length;
      })(rows[r], r);
    }
  }
  function renderMix() {
    $('mix').innerHTML = '你的调制：<b>' + BASES[selB].icon + BASES[selB].n + '</b> + <b>' +
      TOPS[selT].icon + TOPS[selT].n + '</b> + <b>' + SUGARS[selS].n + '</b>';
  }
  function renderOrder() {
    var card = $('orderCard');
    if (!started || over) {
      card.classList.remove('done');
      $('oDrink').textContent = '🧋'; $('oName').textContent = started ? '今日收工' : '等待开张';
      $('oRecipe').textContent = '选择茶底 · 配料 · 甜度，照单出杯';
      $('oPrice').textContent = ''; $('oProg').textContent = '0 / 0';
      return;
    }
    if (qi >= queue.length) {
      card.classList.add('done');
      $('oDrink').textContent = '✅'; $('oName').textContent = '今日订单已全部处理';
      $('oRecipe').textContent = '可以按「结算一天」进入下一天';
      $('oPrice').textContent = ''; $('oProg').textContent = queue.length + ' / ' + queue.length;
      return;
    }
    card.classList.remove('done');
    var m = MENUS[queue[qi]];
    $('oDrink').textContent = m.icon;
    $('oName').textContent = m.n;
    $('oRecipe').innerHTML = '<span>' + BASES[m.b].icon + ' ' + BASES[m.b].n + '</span> + <span>' +
      TOPS[m.t].icon + ' ' + TOPS[m.t].n + '</span> + <span>' + SUGARS[m.s].n + '</span>';
    $('oPrice').textContent = '售价 ¥' + unitPrice(m);
    $('oProg').textContent = '第 ' + (qi + 1) + ' / ' + queue.length + ' 单';
  }
  function renderUpgrades() {
    $('upBar').innerHTML = '';
    var list = [
      { k: 'staff', icon: '👨‍💼', n: '聘员工（自动出杯）', key: 'H' },
      { k: 'equip', icon: '⚙️', n: '升级设备（提单价）', key: 'F' },
      { k: 'ad',    icon: '📣', n: '打广告（增客流）', key: 'G' },
      { k: 'menu',  icon: '📖', n: '研发新品（解锁高价）', key: 'U' }
    ];
    for (var i = 0; i < list.length; i++) {
      (function (u) {
        var lv = lvOf(u.k), mx = maxLv(u.k), c = upCost(u.k);
        var locked = lv >= mx || coins < c;
        var el = document.createElement('div');
        el.className = 'up-btn' + (locked ? ' locked' : '');
        el.textContent = u.icon + ' ' + u.n;
        var s = document.createElement('small');
        s.textContent = lv >= mx ? '已满级' : ('Lv' + lv + ' → ' + (lv + 1) + ' · ¥' + c + ' · ' + u.key);
        el.appendChild(s);
        el.addEventListener('click', function () { upgrade(u.k); });
        $('upBar').appendChild(el);
      })(list[i]);
    }
  }
  function renderStatus() {
    $('status').innerHTML = '已解锁 <b>' + availMenus().length + '</b> 款饮品 · 员工 <b>' + staffLv +
      '</b> 人 · 单价加成 <b>+' + (equipLv * 18) + '%</b> · 客流加成 <b>+' + adLv +
      '</b> · 日运营 <b>¥' + upkeep() + '</b> · 做对 <b>' + correct + '</b> / 失误 <b>' + wrong + '</b>';
  }
  function refresh() { hud(); renderPicks(); renderMix(); renderOrder(); renderUpgrades(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function genDay() {
    var avail = availMenus();
    var count = Math.min(9, 3 + Math.floor(rep / 25) + adLv);
    queue = [];
    for (var i = 0; i < count; i++) queue.push(avail[YG.randInt(avail.length)]);
    qi = 0;
  }
  function reset() {
    coins = 1200; day = 1; rep = 50; served = 0; correct = 0; wrong = 0;
    selB = 0; selT = 0; selS = 1; staffLv = 0; equipLv = 0; adLv = 0; menuLv = 0;
    queue = []; qi = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden');
    genDay();
    log('奶茶店开张！今天有 <b>' + queue.length + '</b> 位顾客，照单出杯吧。');
    YG.good(); refresh();
  }
  function pick(row, idx) {
    if (!started || over) return;
    if (row === 0) selB = idx; else if (row === 1) selT = idx; else selS = idx;
    YG.click(); renderPicks(); renderMix();
  }
  function autoServe(n) {
    var done = 0, gain = 0;
    while (n > 0 && qi < queue.length) {
      var m = MENUS[queue[qi]];
      var e = Math.round(unitPrice(m) * 0.55);
      coins += e; gain += e; served++; correct++; qi++; n--; done++;
    }
    if (done) log('员工自动服务 <b>' + done + '</b> 单，收入 ¥' + gain + '。');
  }
  function serve() {
    if (!started || over) return;
    if (qi >= queue.length) { log('今日订单已处理完，按 <b>N</b> 结算进入下一天。'); YG.click(); return; }
    var m = MENUS[queue[qi]];
    if (selB === m.b && selT === m.t && selS === m.s) {
      var earn = unitPrice(m);
      coins += earn; rep += 1.6; served++; correct++;
      log('做对 <b>' + m.n + '</b>，收入 ¥' + earn + '，口碑 +1.6。');
      YG.good();
    } else {
      rep -= 2.5; wrong++;
      log('<span class="warn">配方不对！顾客要「' + BASES[m.b].n + '+' + TOPS[m.t].n + '+' + SUGARS[m.s].n +
        '」，你做的是「' + BASES[selB].n + '+' + TOPS[selT].n + '+' + SUGARS[selS].n + '」，口碑 -2.5。</span>');
      YG.bad();
    }
    qi++;
    rep = Math.max(0, Math.min(100, rep));
    if (staffLv > 0 && qi < queue.length) autoServe(staffLv);
    refresh();
  }
  function skip() {
    if (!started || over || qi >= queue.length) return;
    rep = Math.max(0, rep - 1); wrong++; qi++;
    log('<span class="warn">跳过一单，口碑 -1。</span>');
    YG.bad(); refresh();
  }
  function upgrade(k) {
    if (!started || over) return;
    var lv = lvOf(k), mx = maxLv(k);
    if (lv >= mx) return;
    var c = upCost(k);
    if (coins < c) { log('<span class="warn">资金不足，¥' + c + ' 不够升级。</span>'); YG.bad(); return; }
    coins -= c;
    if (k === 'staff') { staffLv++; log('聘请员工，现有 <b>' + staffLv + '</b> 人（每次自动服务 ' + staffLv + ' 单）。'); }
    else if (k === 'equip') { equipLv++; log('设备升级到 Lv' + equipLv + '，单价 +' + (equipLv * 18) + '%.'); }
    else if (k === 'ad') { adLv++; log('投放广告到 Lv' + adLv + '，客流 +' + adLv + '。'); }
    else { menuLv++; log('研发新品到 Lv' + menuLv + '，解锁更多高价饮品。'); }
    YG.good(); refresh();
  }
  function settle() {
    if (!started || over) return;
    var left = queue.length - qi;
    if (left > 0) { rep = Math.max(0, rep - left * 1.2); log('<span class="warn">' + left + ' 位顾客没等到饮品，口碑 -' + (left * 1.2).toFixed(1) + '。</span>'); }
    var cost = upkeep();
    coins -= cost;
    log('第 ' + day + ' 天结算：收入已计入 · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep) + '。');
    YG.click();
    day++;
    if (day > MAXDAY) { endGame(); return; }
    genDay(); refresh();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 8 + served * 6 - wrong * 2 +
      staffLv * 40 + equipLv * 35 + adLv * 30 + menuLv * 50));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天奶茶店结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计出杯 ' + served + ' 杯 · 做对 ' + correct +
      ' / 失误 ' + wrong + ' · 口碑 ' + Math.round(rep) + ' · 员工Lv' + staffLv + ' · 设备Lv' + equipLv +
      ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    if (isNew) YG.good();
  }

  $('startBtn').addEventListener('click', begin);
  $('serveBtn').addEventListener('click', serve);
  $('skipBtn').addEventListener('click', skip);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    var k = e.key;
    if (k >= '1' && k <= '4') { pick(0, Number(k) - 1); e.preventDefault(); return; }
    var lk = k.toLowerCase();
    if (lk === 'q') { pick(1, 0); return; }
    if (lk === 'w') { pick(1, 1); return; }
    if (lk === 'e') { pick(1, 2); return; }
    if (lk === 't') { pick(1, 3); return; }
    if (lk === 'a') { pick(2, 0); return; }
    if (lk === 's') { pick(2, 1); return; }
    if (lk === 'd') { pick(2, 2); return; }
    if (k === ' ' || k === 'Enter') { serve(); e.preventDefault(); return; }
    if (lk === 'x') { skip(); return; }
    if (lk === 'h') { upgrade('staff'); return; }
    if (lk === 'f') { upgrade('equip'); return; }
    if (lk === 'g') { upgrade('ad'); return; }
    if (lk === 'u') { upgrade('menu'); return; }
    if (lk === 'n') { settle(); return; }
    if (lk === 'r') { reset(); return; }
  });
  reset();
})();
