(function () {
  'use strict';
  var ID = 'gym-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20, COLS = 5, ROWS = 4;
  var BUILDS = [
    { n: '跑步机区', icon: '🏃', cost: 320, cap: 18, up: 12, tag: '容量+18' },
    { n: '力量区', icon: '🏋️', cost: 460, cap: 24, up: 16, tag: '容量+24' },
    { n: '瑜伽室', icon: '🧘', cost: 380, cap: 8, up: 10, tag: '口碑+' },
    { n: '泳池', icon: '🏊', cost: 720, cap: 30, up: 24, tag: '高端引流' },
    { n: '前台接待', icon: '🛎️', cost: 220, cap: 0, up: 6, tag: '减少流失' },
    { n: '能量吧', icon: '🥤', cost: 260, cap: 0, up: 8, tag: '饮品收入' },
    { n: '私教室', icon: '🧑‍🏫', cost: 540, cap: 6, up: 14, tag: '私教收入' }
  ];
  var CLASSES = [
    { n: '有氧操', icon: '🔥', heat: 82, price: 60 },
    { n: '瑜伽课', icon: '🧘', heat: 74, price: 70 },
    { n: '动感单车', icon: '🚴', heat: 78, price: 65 },
    { n: '搏击操', icon: '🥊', heat: 86, price: 78 }
  ];
  var PLANS = [
    { n: '体验', monthly: 99, pull: 1.35 },
    { n: '标准', monthly: 168, pull: 1.0 },
    { n: '尊享', monthly: 288, pull: 0.62 }
  ];
  var grid = [], heats = [], sel = 0, cursor = 0, demo = false;
  var coins = 2000, day = 1, rep = 50, members = 0, coaches = 0, price = 1, klass = 0;
  var started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function capacity() { var c = 20; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) c += BUILDS[grid[k]].cap; return c; }
  function upkeep() { var u = 70; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u + coaches * 60; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('members').textContent = members;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderClass() {
    $('classBar').innerHTML = '';
    for (var i = 0; i < CLASSES.length; i++) {
      (function (idx) {
        var c = CLASSES[idx], el = document.createElement('div');
        el.className = 'class-btn' + (idx === klass ? ' sel' : '');
        el.innerHTML = c.icon + ' ' + c.n + '<small>热度 ' + Math.round(heats[idx]) + ' · ¥' + c.price + '</small>';
        el.addEventListener('click', function () { klass = idx; renderClass(); renderStatus(); YG.click(); });
        $('classBar').appendChild(el);
      })(i);
    }
  }
  function renderBuild() {
    $('buildBar').innerHTML = '';
    for (var i = 0; i < BUILDS.length; i++) {
      (function (idx) {
        var b = BUILDS[idx], el = document.createElement('div');
        el.className = 'build-btn' + (idx === sel && !demo ? ' sel' : '') + (coins < b.cost ? ' locked' : '');
        el.innerHTML = b.icon + ' ' + b.n + '<small>¥' + b.cost + ' · ' + b.tag + '</small>';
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
    $('priceVal').textContent = PLANS[price].n + ' ¥' + PLANS[price].monthly;
    $('coachVal').textContent = '教练 ' + coaches;
    $('hireBtn').classList.toggle('locked', coins < 600 || coaches >= 5);
    $('demoBtn').classList.toggle('on', demo);
    $('status').innerHTML = '容量 <b>' + capacity() + '</b> · 会员 <b>' + members + '</b> · 教练 <b>' + coaches + '</b> · 今日课程 <b>' + CLASSES[klass].n + '</b> · 待结算第 <b>' + day + '</b> 天';
  }
  function log(html) {
    var el = $('simLog');
    el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
  }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    heats = CLASSES.map(function (c) { return c.heat; });
    sel = 0; cursor = 0; demo = false; coins = 2000; day = 1; rep = 50; members = 0; coaches = 0; price = 1; klass = 0;
    over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderClass(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🏋️ 健身房开张，先建器械并选好主推课程吧。');
  }
  function build(i) {
    if (!started || over) return;
    cursor = i;
    if (demo) {
      if (grid[i] >= 0) { coins += Math.round(BUILDS[grid[i]].cost * .5); log('拆除 ' + BUILDS[grid[i]].n + '，回收一半成本。'); grid[i] = -1; YG.click(); }
      renderBuild(); renderGrid(); renderStatus(); hud(); return;
    }
    if (grid[i] >= 0) return;
    var b = BUILDS[sel];
    if (coins < b.cost) { log('<span class="warn">资金不足，无法建造' + b.n + '。</span>'); YG.bad(); return; }
    coins -= b.cost; grid[i] = sel;
    log('建成 <b>' + b.n + '</b>，花费 ¥' + b.cost + '。');
    YG.tone(560, .08, 'sine', .05);
    hud(); renderBuild(); renderGrid(); renderStatus();
  }
  function hire() {
    if (!started || over) return;
    if (coaches >= 5) { log('<span class="warn">教练已达上限 5 人。</span>'); YG.bad(); return; }
    if (coins < 600) { log('<span class="warn">资金不足，招不起教练。</span>'); YG.bad(); return; }
    coins -= 600; coaches++;
    log('聘请教练，现有 <b>' + coaches + '</b> 人，每天工资 ¥' + (coaches * 60) + '。');
    YG.good(); hud(); renderBuild(); renderStatus();
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PLANS.length - 1, price + d));
    YG.click(); renderStatus();
  }
  function nextClass() {
    if (!started || over) return;
    klass = (klass + 1) % CLASSES.length;
    renderClass(); renderStatus(); YG.click();
  }
  function settle() {
    if (!started || over) return;
    var cls = CLASSES[klass], cap = capacity();
    var event = '', pull = 1, repAdd = 0;
    var r = Math.random();
    if (r < .10) { pull = 1.45; event = '全民健身日，客流爆棚'; }
    else if (r < .20) { pull = .75; event = '<span class="warn">连续阴雨，来客减少</span>'; }
    else if (r < .30) { pull = 1.25; repAdd = 3; event = '网红打卡，口碑上升'; }
    else if (r < .38) { repAdd = -6; event = '<span class="warn">私教投诉，口碑下滑</span>'; }
    else if (r < .46) { repAdd = 5; event = '社区联名活动，口碑上升'; }
    var appeal = heats[klass] * (1 + count(3) * .10 + count(6) * .06 + count(4) * .04) + rep * .4 + coaches * 4;
    var join = Math.round(appeal * PLANS[price].pull * (.7 + Math.random() * .6) * pull / 10);
    join = Math.min(Math.max(0, cap - members), Math.max(0, join));
    var churn = Math.max(0, Math.round(members * Math.max(.01, .05 - count(4) * .006)));
    members = Math.max(0, members - churn + join);
    var attend = Math.min(members, Math.round(members * (.55 + Math.random() * .3)));
    var dues = Math.round(members * PLANS[price].monthly / 10 * (.9 + Math.random() * .2));
    var classIncome = Math.round(attend * cls.price * .35);
    var drink = Math.round(attend * count(5) * 4.5);
    var pt = Math.round(Math.min(coaches, count(6) * 2) * 85);
    var cost = upkeep();
    var income = dues + classIncome + drink + pt;
    var profit = income - cost;
    coins += profit;
    var fill = cap > 0 ? members / cap : 0;
    var before = rep;
    rep += fill > .85 ? 3 : fill < .35 ? -2 : 1;
    rep += count(2) * .5 + repAdd;
    rep = Math.max(0, Math.min(100, rep));
    for (var i = 0; i < CLASSES.length; i++) heats[i] = Math.max(25, heats[i] - 3);
    heats[klass] = Math.min(100, heats[klass] + 6);
    var newClass = '';
    if (day % 6 === 0) { var idx = YG.randInt(CLASSES.length); heats[idx] = 96; newClass = ' · 🔥新课《' + CLASSES[idx].n + '》上线'; }
    log('第' + day + '天：《' + cls.n + '》新会员 <b>' + join + '</b>，流失 ' + churn + '，共 ' + members + '/' + cap + ' 人；会费 ¥' + dues + ' · 课程 ¥' + classIncome + ' · 饮品 ¥' + drink + ' · 私教 ¥' + pt + ' · 支出 ¥' + cost + (event ? ' · ' + event : '') + newClass + (rep > before ? ' · 口碑+' + Math.round(rep - before) : rep < before ? ' · 口碑' + Math.round(rep - before) : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderClass(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + members * 6 + coaches * 40));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 会员 ' + members + ' 人 · 口碑 ' + Math.round(rep) + ' · 教练 ' + coaches + ' 人 · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden');
  }
  $('priceDown').addEventListener('click', function () { rate(-1); });
  $('priceUp').addEventListener('click', function () { rate(1); });
  $('hireBtn').addEventListener('click', hire);
  $('demoBtn').addEventListener('click', function () { demo = !demo; renderBuild(); renderStatus(); YG.click(); });
  $('simGrid').addEventListener('click', function (e) {
    var cell = e.target.closest('.slot'); if (cell) build(Number(cell.getAttribute('data-i')));
  });
  $('startBtn').addEventListener('click', begin);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 7) { sel = k - 1; demo = false; renderBuild(); renderGrid(); YG.click(); return; }
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { build(cursor); e.preventDefault(); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'c' || e.key === 'C') { nextClass(); return; }
    else if (e.key === 'h' || e.key === 'H') { hire(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
