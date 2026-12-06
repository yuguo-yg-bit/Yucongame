(function () {
  'use strict';
  var ID = 'auto-repair-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20, COLS = 5, ROWS = 4;
  var BUILDS = [
    { n: '维修工位', icon: '🔧', cost: 340, bays: 2, up: 14, tag: '产能+2' },
    { n: '钣金喷漆', icon: '🎨', cost: 520, bays: 1, up: 20, tag: '高价单' },
    { n: '检测设备', icon: '🖥️', cost: 420, bays: 0, up: 12, tag: '修复率+' },
    { n: '洗车区', icon: '🚿', cost: 240, bays: 1, up: 8, tag: '快单' },
    { n: '配件仓库', icon: '📦', cost: 320, bays: 0, up: 10, tag: '配件降价' },
    { n: '接待前台', icon: '☎️', cost: 220, bays: 0, up: 6, tag: '来单+' },
    { n: '休息室', icon: '🛋️', cost: 300, bays: 0, up: 8, tag: '效率+' }
  ];
  var PLANS = [
    { n: '快修', price: 120, pull: 1.4 },
    { n: '标准', price: 260, pull: 1.0 },
    { n: '精品', price: 480, pull: 0.6 }
  ];
  var grid = [], sel = 0, cursor = 0, demo = false;
  var coins = 1800, day = 1, rep = 50, done = 0, techs = 0, price = 1;
  var started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function bays() { var b = 2; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) b += BUILDS[grid[k]].bays; return b; }
  function techCap() { return 1 + techs * 2; }
  function upkeep() { var u = 60; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u + techs * 70; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('jobs').textContent = done;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderService() {
    $('serviceBar').innerHTML = '';
    for (var i = 0; i < PLANS.length; i++) {
      (function (idx) {
        var p = PLANS[idx], el = document.createElement('div');
        el.className = 'service-btn' + (idx === price ? ' sel' : '');
        el.innerHTML = p.n + '<small>¥' + p.price + ' · 客流×' + p.pull.toFixed(1) + '</small>';
        el.addEventListener('click', function () { price = idx; renderService(); renderStatus(); YG.click(); });
        $('serviceBar').appendChild(el);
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
    $('priceVal').textContent = PLANS[price].n + ' ¥' + PLANS[price].price;
    $('techVal').textContent = '技师 ' + techs;
    $('hireBtn').classList.toggle('locked', coins < 550 || techs >= 5);
    $('demoBtn').classList.toggle('on', demo);
    $('status').innerHTML = '产能 <b>' + Math.min(bays(), techCap()) + '</b>（工位 ' + bays() + ' / 技师上限 ' + techCap() + '）· 技师 <b>' + techs + '</b> · 今日定位 <b>' + PLANS[price].n + '</b> · 累计完工 <b>' + done + '</b> 单 · 待结算第 <b>' + day + '</b> 天';
  }
  function log(html) {
    var el = $('simLog');
    el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
  }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; cursor = 0; demo = false; coins = 1800; day = 1; rep = 50; done = 0; techs = 0; price = 1;
    over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderService(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🔧 修理厂开张，先建工位并招聘技师吧。');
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
    if (techs >= 5) { log('<span class="warn">技师已达上限 5 人。</span>'); YG.bad(); return; }
    if (coins < 550) { log('<span class="warn">资金不足，招不起技师。</span>'); YG.bad(); return; }
    coins -= 550; techs++;
    log('聘请技师，现有 <b>' + techs + '</b> 人，每天工资 ¥' + (techs * 70) + '。');
    YG.good(); hud(); renderBuild(); renderStatus();
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PLANS.length - 1, price + d));
    YG.click(); renderService(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    var plan = PLANS[price];
    var event = '', pull = 1, partsMul = 1, repAdd = 0;
    var r = Math.random();
    if (r < .10) { pull = 1.45; event = '暴雨连环追尾，事故车激增'; }
    else if (r < .20) { pull = .75; event = '<span class="warn">淡季来临，来单减少</span>'; }
    else if (r < .30) { pull = 1.35; event = '节假日自驾高峰，订单爆满'; }
    else if (r < .38) { partsMul = 1.5; event = '<span class="warn">配件涨价，成本上升</span>'; }
    else if (r < .46) { repAdd = 5; event = '老客户推荐，口碑上升'; }
    var orders = Math.max(0, Math.round((5 + rep * .14 + count(5) * 2) * plan.pull * pull * (.8 + Math.random() * .4)));
    var capacity = Math.min(bays(), techCap());
    var jobs = Math.min(orders, capacity);
    var successRate = Math.min(.98, .76 + count(2) * .05 + count(6) * .02 + techs * .01);
    var success = Math.round(jobs * successRate);
    var revenue = Math.round(success * plan.price * (.9 + Math.random() * .2) * (1 + count(1) * .08));
    var parts = Math.round(success * Math.max(12, 48 - count(4) * 7) * partsMul);
    var cost = parts + upkeep();
    var profit = revenue - cost;
    coins += profit; done += success;
    var before = rep;
    rep += jobs > 0 ? (success >= jobs ? 2 : -1) : 0;
    rep += repAdd;
    rep = Math.max(0, Math.min(100, rep));
    log('第' + day + '天：来单 <b>' + orders + '</b>，接单 ' + jobs + '，完工 <b>' + success + '</b>（修复率 ' + Math.round(successRate * 100) + '%）；收入 ¥' + revenue + ' · 配件 ¥' + parts + ' · 工资维护 ¥' + upkeep() + (event ? ' · ' + event : '') + (rep > before ? ' · 口碑+' + Math.round(rep - before) : rep < before ? ' · 口碑' + Math.round(rep - before) : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderService(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + done * 6 + techs * 40));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 完工 ' + done + ' 单 · 口碑 ' + Math.round(rep) + ' · 技师 ' + techs + ' 人 · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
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
    else if (e.key === 'q' || e.key === 'Q' || e.key === 'e' || e.key === 'E' || e.key === 't' || e.key === 'T') { rate(e.key === 'q' || e.key === 'Q' ? -1 : 1); return; }
    else if (e.key === 'h' || e.key === 'H') { hire(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
