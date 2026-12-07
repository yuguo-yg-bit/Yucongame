(function () {
  'use strict';
  var ID = 'gas-station-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 15, COLS = 5, ROWS = 3;

  var BUILDS = [
    { n: '加油机', icon: '⛽', cost: 400, cap: 18, appeal: 4, extra: 0, up: 30, tag: '运力+18' },
    { n: '柴油泵', icon: '🛢️', cost: 460, cap: 14, appeal: 3, extra: 1, up: 34, tag: '货车客源' },
    { n: '便利店', icon: '🏪', cost: 320, cap: 0, appeal: 5, extra: 2.5, up: 24, tag: '人均消费+' },
    { n: '洗车房', icon: '🚿', cost: 520, cap: 0, appeal: 7, extra: 4, up: 38, tag: '洗车收入' },
    { n: '充电桩', icon: '🔌', cost: 580, cap: 8, appeal: 9, extra: 2, up: 42, tag: '新能源客' },
    { n: '修车铺', icon: '🔧', cost: 480, cap: 0, appeal: 3, extra: 3, up: 36, tag: '维修收入' },
    { n: '广告牌', icon: '📢', cost: 260, cap: 0, appeal: 12, extra: 0, up: 18, tag: '客流+' }
  ];
  var PRICES = [
    { n: '亲民', price: 7.5, pull: 1.4 },
    { n: '标准', price: 9.0, pull: 1.0 },
    { n: '高价', price: 11.0, pull: 0.68 }
  ];
  var MARKET = [
    { n: '工作日', icon: '🚗', pull: .92, cap: 1, rep: 0 },
    { n: '周末出行', icon: '🚙', pull: 1.25, cap: 1, rep: 0 },
    { n: '高速免费', icon: '🎉', pull: 1.5, cap: 1.1, rep: 1 },
    { n: '油价上涨', icon: '📈', pull: .82, cap: 1, rep: 0, high: true },
    { n: '暴雨天气', icon: '🌧️', pull: .76, cap: .85, rep: 0 },
    { n: '电动车潮', icon: '🔋', pull: 1.16, cap: 1, rep: 0, ev: true },
    { n: '物流高峰', icon: '🚚', pull: 1.18, cap: 1, rep: 1, truck: true },
    { n: '社区活动', icon: '🎊', pull: 1.34, cap: 1, rep: 1 }
  ];
  var POOL = [0, 1, 1, 2, 3, 4, 5, 6, 7];

  var grid = [], sel = 0, price = 1, cursor = 0, demo = false;
  var market = 1, forecast = 0, staff = 0, promo = 0;
  var coins = 2400, day = 1, rep = 50, cars = 0, started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function capacity() { var c = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) c += BUILDS[grid[k]].cap; return c; }
  function appeal() { var a = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) a += BUILDS[grid[k]].appeal; return a; }
  function upkeep() { var u = 120; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u + staff * 90; }
  function nextMarket() { return POOL[YG.randInt(POOL.length)]; }

  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('cars').textContent = cars;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderPrice() {
    $('priceBar').innerHTML = '';
    for (var i = 0; i < PRICES.length; i++) {
      (function (idx) {
        var p = PRICES[idx], el = document.createElement('div');
        el.className = 'price-btn' + (idx === price ? ' sel' : '');
        el.textContent = p.n + ' ¥' + p.price.toFixed(1) + ' · 客流×' + p.pull.toFixed(2);
        el.addEventListener('click', function () { price = idx; renderPrice(); renderStatus(); YG.click(); });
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
    var m = MARKET[market], f = MARKET[forecast];
    $('marketVal').textContent = '今日 ' + m.icon + m.n;
    $('forecastVal').textContent = '明日 ' + f.icon + f.n;
    $('staffVal').textContent = '员工 ' + staff;
    $('promoVal').textContent = '促销 ' + promo + ' 天';
    $('hireBtn').classList.toggle('locked', coins < 500 || staff >= 5);
    $('promoBtn').classList.toggle('locked', coins < 300 || promo > 0);
    $('demoBtn').classList.toggle('on', demo);
    $('status').innerHTML = '吸引力 <b>' + appeal() + '</b> · 基础运力 <b>' + (6 + capacity() + staff * 10) + '</b> · 今日油价 <b>' + PRICES[price].n + ' ¥' + PRICES[price].price.toFixed(1) + '</b> · 加油机 <b>' + count(0) + '</b> · 充电桩 <b>' + count(4) + '</b> · 累计车次 <b>' + cars + '</b> · 待结算第 <b>' + day + '</b> 天';
  }
  function refresh() { hud(); renderPrice(); renderBuild(); renderGrid(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; price = 1; cursor = 0; demo = false; staff = 0; promo = 0;
    market = 1; forecast = nextMarket();
    coins = 2400; day = 1; rep = 50; cars = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('⛽ 油站开张，先建加油机与便利店，留意每日行情。');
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
    if (staff >= 5) { log('<span class="warn">员工已达上限 5 人。</span>'); YG.bad(); return; }
    if (coins < 500) { log('<span class="warn">资金不足，聘不起收银员。</span>'); YG.bad(); return; }
    coins -= 500; staff++;
    log('聘请收银员，现有 <b>' + staff + '</b> 人，每天工资 ¥' + (staff * 90) + '。');
    YG.good(); refresh();
  }
  function promote() {
    if (!started || over) return;
    if (promo > 0) { log('<span class="warn">促销活动还在进行中。</span>'); YG.bad(); return; }
    if (coins < 300) { log('<span class="warn">资金不足，搞不起促销。</span>'); YG.bad(); return; }
    coins -= 300; promo = 2;
    log('开始 <b>促销引流</b>：两日内客流 +30%，但每车收入 -10%。');
    YG.good(); refresh();
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PRICES.length - 1, price + d));
    YG.click(); renderPrice(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    var m = MARKET[market], p = PRICES[price];
    var pull = m.pull * p.pull, note = m.n;
    if (m.high && price === 2) { pull *= 1.28; note += ' · 涨价日高价更赚'; }
    if (m.ev && count(4) > 0) { pull *= 1 + Math.min(.4, count(4) * .1); note += ' · 充电桩受追捧'; }
    if (m.truck && count(1) > 0) { pull *= 1 + Math.min(.4, count(1) * .1); note += ' · 柴油泵排队'; }
    if (promo > 0) { pull *= 1.3; note += ' · 促销中'; }
    var want = Math.max(0, Math.round((12 + rep * .28 + appeal() * .55) * pull * (.85 + Math.random() * .3)));
    var cap = Math.round((6 + capacity() + staff * 10) * m.cap);
    var served = Math.min(want, cap);
    var extra = served * (count(2) * 2.5 + count(3) * 4 + count(4) * 2 + count(5) * 3);
    var margin = promo > 0 ? .9 : 1;
    var revenue = Math.round(served * p.price * margin + extra * (.6 + Math.random() * .4));
    var cost = upkeep();
    rep += served > 0 ? (m.rep >= 1 ? 2 : 1) : -2;
    rep += m.rep;
    if (count(0) === 0 && served > 10) { rep -= 3; note += ' · <span class="warn">无加油机，车主不满</span>'; }
    rep = Math.max(0, Math.min(100, rep));
    coins += revenue - cost; cars += served;
    if (promo > 0) promo--;
    log('第' + day + '天（' + note + '）：来车 <b>' + want + '</b>，接待 <b>' + served + '</b> 辆（运力 ' + cap + '）；收入 ¥' + revenue + ' · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep));
    day++;
    market = forecast; forecast = nextMarket();
    if (revenue - cost >= 0) YG.good(); else YG.bad();
    refresh();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + cars * 1.2 + staff * 60));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天经营结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计接待 ' + cars + ' 车次 · 口碑 ' + Math.round(rep) + ' · 员工 ' + staff + ' 人 · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
  }

  $('startBtn').addEventListener('click', begin);
  $('hireBtn').addEventListener('click', hire);
  $('promoBtn').addEventListener('click', promote);
  $('demoBtn').addEventListener('click', function () { demo = !demo; renderBuild(); renderGrid(); renderStatus(); YG.click(); });
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) build(Number(cell.getAttribute('data-i'))); });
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
    else if (e.key === 'h' || e.key === 'H') { hire(); return; }
    else if (e.key === 'p' || e.key === 'P') { promote(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderGrid(); renderStatus(); YG.click(); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
