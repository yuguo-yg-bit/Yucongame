(function () {
  'use strict';
  var ID = 'wedding-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 15, COLS = 5, ROWS = 3;

  var BUILDS = [
    { n: '宴会厅', icon: '💃', cost: 620, quality: 14, up: 45 },
    { n: '梦想舞台', icon: '🎤', cost: 460, quality: 12, up: 30 },
    { n: '花艺布置', icon: '💐', cost: 340, quality: 10, up: 22 },
    { n: '摄影摄像', icon: '📷', cost: 400, quality: 11, up: 28 },
    { n: '美妆造型', icon: '💄', cost: 300, quality: 9, up: 20 },
    { n: '婚车车队', icon: '🚗', cost: 500, quality: 12, up: 36 },
    { n: '甜品酒会', icon: '🎂', cost: 280, quality: 7, up: 18 }
  ];
  var TIERS = [
    { n: '亲民', factor: .8, expect: .8, label: '好说话' },
    { n: '精致', factor: 1, expect: 1, label: '主流' },
    { n: '奢华', factor: 1.15, expect: 1.3, label: '眼光高' }
  ];
  var NAMES = ['林先生 & 陈小姐', '王家少爷 & 李家千金', '赵先生 & 周小姐', '刘先生 & 吴小姐', '黄家公子 & 郑小姐', '徐先生 & 孙小姐', '何先生 & 马小姐', '高家少爷 & 罗小姐', '梁先生 & 宋小姐', '谢先生 & 唐小姐'];
  var NEED_KEYS = ['宴会厅', '舞台', '花艺', '摄影', '美妆', '婚车', '甜品'];

  var grid = [], sel = 0, tier = 1, cursor = 0, demo = false;
  var staff = 0, coins = 2000, day = 1, rep = 50, done = 0, guestsDone = 0;
  var orders = [], chosen = -1, started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function upkeep() { var u = 170; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u + staff * 140; }
  function cap() { return 20 + count(0) * 18 + count(5) * 6 + staff * 4; }

  function makeOrders() {
    var pool = [];
    for (var i = 0; i < NAMES.length; i++) pool.push(i);
    YG.shuffle(pool);
    orders = [];
    for (var j = 0; j < 3; j++) {
      var guests = 60 + YG.randInt(21) * 10;
      var needCount = 2 + (Math.random() < .45 ? 1 : 0);
      var needs = [];
      var tmp = [0, 1, 2, 3, 4, 5, 6];
      YG.shuffle(tmp);
      for (var n = 0; n < needCount; n++) needs.push(tmp[n]);
      var diff = Math.round(38 + guests * .12 + needCount * 9 + YG.randInt(14));
      var budget = Math.round((250 + guests * 3.2 + needCount * 130) * (.85 + Math.random() * .3));
      orders.push({ name: NAMES[pool[j]], guests: guests, needs: needs, diff: diff, budget: budget });
    }
    chosen = -1;
  }
  function diffLabel(d) { return d < 55 ? '轻松' : d < 75 ? '标准' : d < 95 ? '讲究' : '苛刻'; }

  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('done').textContent = done;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderOrders() {
    $('orders').innerHTML = '';
    for (var i = 0; i < orders.length; i++) {
      (function (idx) {
        var o = orders[idx], el = document.createElement('div');
        el.className = 'order' + (idx === chosen ? ' sel' : '');
        var needIcons = '';
        for (var k = 0; k < o.needs.length; k++) needIcons += BUILDS[o.needs[k]].icon;
        el.innerHTML = '<div class="who">' + o.name + '</div>' +
          '<div class="meta">' + o.guests + ' 位宾客 · 要求 ' + diffLabel(o.diff) + ' · ' + o.needs.length + ' 项需求</div>' +
          '<div class="budget">预算 ¥' + o.budget + '</div>' +
          '<div class="needs">' + needIcons + '</div>';
        el.addEventListener('click', function () { choose(idx); });
        $('orders').appendChild(el);
      })(i);
    }
  }
  function renderPrice() {
    $('priceBar').innerHTML = '';
    for (var i = 0; i < TIERS.length; i++) {
      (function (idx) {
        var t = TIERS[idx], el = document.createElement('div');
        el.className = 'price-btn' + (idx === tier ? ' sel' : '');
        el.textContent = t.n + ' · 报价×' + t.factor.toFixed(2) + ' · 期待×' + t.expect.toFixed(2);
        el.addEventListener('click', function () { tier = idx; renderPrice(); renderStatus(); YG.click(); });
        $('priceBar').appendChild(el);
      })(i);
    }
  }
  function renderBuild() {
    $('buildBar').innerHTML = '';
    for (var i = 0; i < BUILDS.length; i++) {
      (function (idx) {
        var b = BUILDS[idx], el = document.createElement('div');
        el.className = 'build-btn' + (idx === sel && !demo ? ' sel' : '') + (coins < b.cost ? ' locked' : '');
        el.innerHTML = b.icon + ' ' + b.n + '<small>¥' + b.cost + ' · 品质+' + b.quality + '</small>';
        el.addEventListener('click', function () { sel = idx; demo = false; renderBuild(); renderGrid(); YG.click(); });
        $('buildBar').appendChild(el);
      })(i);
    }
  }
  function renderGrid() {
    $('simGrid').innerHTML = '';
    for (var i = 0; i < SLOTS; i++) {
      var d = document.createElement('div');
      if (grid[i] < 0) { d.className = 'slot empty'; d.textContent = '+'; }
      else {
        d.className = 'slot'; d.textContent = BUILDS[grid[i]].icon;
        var t = document.createElement('span'); t.className = 'tag'; t.textContent = BUILDS[grid[i]].n; d.appendChild(t);
      }
      if (i === cursor) d.className += ' cursor';
      d.setAttribute('data-i', i);
      $('simGrid').appendChild(d);
    }
  }
  function renderStatus() {
    var t = TIERS[tier];
    $('tierVal').textContent = t.n + ' ' + t.label;
    $('staffVal').textContent = '策划师 ' + staff;
    $('hireBtn').classList.toggle('locked', coins < 650 || staff >= 5);
    $('demoBtn').classList.toggle('on', demo);
    var pick = chosen >= 0 ? orders[chosen].name : '尚未接单';
    $('status').innerHTML = '当前套餐 <b>' + t.n + '</b> · 场地容量 <b>' + cap() + '</b> 人 · 策划师 <b>' + staff + '</b> 人 · 今日日运营约 <b>¥' + upkeep() + '</b> · 已接 <b>' + pick + '</b> · 累计 <b>' + done + '</b> 场婚礼';
  }
  function refresh() { hud(); renderOrders(); renderPrice(); renderBuild(); renderGrid(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; tier = 1; cursor = 0; demo = false; staff = 0;
    coins = 2000; day = 1; rep = 50; done = 0; guestsDone = 0; over = false; started = false;
    makeOrders();
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('💒 工作室开张，今天先看三封喜帖的需求，再动手建设。');
  }
  function choose(i) {
    if (!started || over || i < 0 || i >= orders.length) return;
    chosen = i;
    renderOrders(); renderStatus(); YG.click();
    log('接下 <b>' + orders[i].name + '</b> 的婚礼，' + orders[i].guests + ' 位宾客，预算 ¥' + orders[i].budget + '。');
  }
  function build(i) {
    if (!started || over) return;
    cursor = i;
    if (demo) {
      if (grid[i] < 0) return;
      coins += Math.round(BUILDS[grid[i]].cost * .5);
      log('拆除 <b>' + BUILDS[grid[i]].n + '</b>，回收一半成本。');
      grid[i] = -1; YG.click(); refresh(); return;
    }
    if (grid[i] >= 0) return;
    var b = BUILDS[sel];
    if (coins < b.cost) { log('<span class="warn">资金不足，无法建造' + b.n + '。</span>'); YG.bad(); return; }
    coins -= b.cost; grid[i] = sel;
    log('建成 <b>' + b.n + '</b>，花费 ¥' + b.cost + '。');
    YG.tone(560, .08, 'sine', .05); refresh();
  }
  function hire() {
    if (!started || over) return;
    if (staff >= 5) { log('<span class="warn">策划师已达上限 5 人。</span>'); YG.bad(); return; }
    if (coins < 650) { log('<span class="warn">资金不足，聘不起策划师。</span>'); YG.bad(); return; }
    coins -= 650; staff++;
    log('聘请策划师，现有 <b>' + staff + '</b> 人，每天工资 ¥' + (staff * 140) + '。');
    YG.good(); refresh();
  }
  function rate(d) {
    if (!started || over) return;
    tier = Math.max(0, Math.min(TIERS.length - 1, tier + d));
    YG.click(); renderPrice(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    if (chosen < 0) { log('<span class="warn">先点一封喜帖接单，再结算当天。</span>'); YG.bad(); return; }
    var o = orders[chosen], t = TIERS[tier];
    var q = 22 + rep * .22 + staff * 6;
    var missing = [];
    for (var k = 0; k < o.needs.length; k++) {
      var ni = o.needs[k], c = count(ni);
      if (c > 0) q += BUILDS[ni].quality * Math.min(2, c) * .8;
      else { q -= 14; missing.push(NEED_KEYS[ni]); }
    }
    if (o.guests > cap()) { q -= (o.guests - cap()) * .7; missing.push('场地容量不足'); }
    var expect = o.diff * t.expect;
    var sat = Math.max(.2, Math.min(1.5, q / expect));
    var pay = Math.round(o.budget * t.factor * sat * (.9 + Math.random() * .2));
    var cost = upkeep();
    if (sat >= 1.15) rep += 4;
    else if (sat >= .9) rep += 2;
    else if (sat >= .65) rep += 0;
    else rep -= 5;
    rep = Math.max(0, Math.min(100, rep));
    coins += pay - cost; done++; guestsDone += o.guests;
    var note = missing.length ? '<span class="warn">缺 ' + missing.join('、') + '</span>' : '需求全部满足';
    log('第' + day + '天 · ' + o.name + '：' + note + '，品质 ' + Math.round(q) + '/' + Math.round(expect) + '，满意度 ' + Math.round(sat * 100) + '%；收入 ¥' + pay + ' · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep));
    if (sat >= .9) YG.good(); else YG.bad();
    day++;
    if (day > MAXDAY) { refresh(); endGame(); return; }
    makeOrders(); refresh();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 12 + done * 80 + guestsDone * 1.2 + staff * 50));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天经营结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 承办 ' + done + ' 场婚礼 · 服务 ' + guestsDone + ' 位宾客 · 口碑 ' + Math.round(rep) + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
  }

  $('startBtn').addEventListener('click', begin);
  $('hireBtn').addEventListener('click', hire);
  $('demoBtn').addEventListener('click', function () { demo = !demo; renderBuild(); renderGrid(); renderStatus(); YG.click(); });
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) build(Number(cell.getAttribute('data-i'))); });
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 7) { sel = k - 1; demo = false; renderBuild(); renderGrid(); YG.click(); return; }
    var key = e.key.toLowerCase();
    if (key === 'a') { choose(0); return; }
    if (key === 's') { choose(1); return; }
    if (key === 'd') { choose(2); return; }
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { build(cursor); e.preventDefault(); return; }
    else if (key === 'h') { hire(); return; }
    else if (key === 'x') { demo = !demo; renderBuild(); renderGrid(); renderStatus(); YG.click(); return; }
    else if (key === 'q') { rate(-1); return; }
    else if (key === 'e') { rate(1); return; }
    else if (key === 'n') { settle(); return; }
    else if (key === 'r') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
