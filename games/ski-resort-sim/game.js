(function () {
  'use strict';
  var ID = 'ski-resort-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20, COLS = 5, ROWS = 4;
  var BUILDS = [
    { n: '初级雪道', icon: '⛷️', cost: 380, cap: 14, appeal: 6, up: 26, tag: '运力+14' },
    { n: '高级雪道', icon: '🎿', cost: 620, cap: 12, appeal: 12, up: 40, tag: '客单价+' },
    { n: '缆车', icon: '🚡', cost: 520, cap: 16, appeal: 8, up: 34, tag: '运力+16·抗暴雪' },
    { n: '雪具租赁', icon: '🎒', cost: 280, cap: 0, appeal: 2, up: 16, tag: '人均消费+' },
    { n: '山间小屋', icon: '🏔️', cost: 360, cap: 0, appeal: 4, up: 22, tag: '人均消费++' },
    { n: '造雪机', icon: '❄️', cost: 440, cap: 0, appeal: 2, up: 30, tag: '抗暖冬' },
    { n: '夜间照明', icon: '💡', cost: 320, cap: 0, appeal: 8, up: 20, tag: '夜场收入+' }
  ];
  var PRICES = [
    { n: '经济', price: 50, pull: 1.35 },
    { n: '标准', price: 95, pull: 1.0 },
    { n: '豪华', price: 180, pull: .65 }
  ];
  var WEATHER = [
    { n: '大雪纷飞', icon: '🌨️', pull: 1.45, cap: 1, rep: 1, warm: false, storm: false },
    { n: '晴朗冬日', icon: '☀️', pull: 1.0, cap: 1, rep: 0, warm: false, storm: false },
    { n: '暖冬融雪', icon: '🌤️', pull: .72, cap: .65, rep: 0, warm: true, storm: false },
    { n: '暴风雪', icon: '❄️', pull: .82, cap: .8, rep: -1, warm: false, storm: true },
    { n: '节假日', icon: '🎊', pull: 1.4, cap: 1, rep: 2, warm: false, storm: false },
    { n: '粉雪季', icon: '✨', pull: 1.25, cap: 1, rep: 1, warm: false, storm: false }
  ];
  var WPOOL = [0, 1, 1, 1, 2, 3, 4, 5];
  var grid = [], sel = 0, price = 1, cursor = 0, demo = false;
  var weather = 1, forecast = 0, coaches = 0;
  var coins = 2200, day = 1, rep = 50, guests = 0, started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function capacity() { var c = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) c += BUILDS[grid[k]].cap; return c; }
  function appeal() { var a = coaches * 2; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) a += BUILDS[grid[k]].appeal; return a; }
  function upkeep() { var u = 140; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u + coaches * 120; }
  function nextWeather() { return WPOOL[YG.randInt(WPOOL.length)]; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('guests').textContent = guests;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderPrice() {
    $('priceBar').innerHTML = '';
    for (var i = 0; i < PRICES.length; i++) {
      (function (idx) {
        var p = PRICES[idx], el = document.createElement('div');
        el.className = 'price-btn' + (idx === price ? ' sel' : '');
        el.textContent = p.n + ' ¥' + p.price + ' · 客流×' + p.pull.toFixed(1);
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
    var w = WEATHER[weather], f = WEATHER[forecast];
    $('weatherVal').textContent = '今日 ' + w.icon + w.n;
    $('forecastVal').textContent = '明日 ' + f.icon + f.n;
    $('coachVal').textContent = '教练 ' + coaches;
    $('hireBtn').classList.toggle('locked', coins < 600 || coaches >= 5);
    $('demoBtn').classList.toggle('on', demo);
    $('status').innerHTML = '吸引力 <b>' + appeal() + '</b> · 基础运力 <b>' + (4 + capacity() + coaches * 8) + '</b> · 今日票价 <b>' + PRICES[price].n + ' ¥' + PRICES[price].price + '</b> · 造雪机 <b>' + count(5) + '</b> · 缆车 <b>' + count(2) + '</b> · 累计滑雪客 <b>' + guests + '</b> 人 · 待结算第 <b>' + day + '</b> 天';
  }
  function refresh() { hud(); renderPrice(); renderBuild(); renderGrid(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; price = 1; cursor = 0; demo = false; coaches = 0;
    weather = 1; forecast = nextWeather();
    coins = 2200; day = 1; rep = 50; guests = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🎿 雪场开张，先修雪道和缆车，留意每日天气预告。');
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
    if (coaches >= 5) { log('<span class="warn">教练已达上限 5 人。</span>'); YG.bad(); return; }
    if (coins < 600) { log('<span class="warn">资金不足，聘不起教练。</span>'); YG.bad(); return; }
    coins -= 600; coaches++;
    log('聘请教练，现有 <b>' + coaches + '</b> 人，每天工资 ¥' + (coaches * 120) + '。');
    YG.good(); refresh();
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PRICES.length - 1, price + d));
    YG.click(); renderPrice(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    var w = WEATHER[weather], p = PRICES[price];
    var capFactor = w.cap, note = w.n;
    if (w.warm && count(5) > 0) { capFactor = Math.min(1, capFactor + count(5) * .18); note += ' · 造雪机保住雪道'; }
    if (w.storm && count(2) > 0) { capFactor = Math.min(1, capFactor + count(2) * .12); note += ' · 缆车照常运转'; }
    var want = Math.max(0, Math.round((6 + rep * .2 + appeal() * .45) * p.pull * w.pull * (.85 + Math.random() * .3)));
    var cap = Math.round((4 + capacity() + coaches * 8) * capFactor);
    var served = Math.min(want, cap);
    var nightBonus = Math.min(.3, count(6) * .08);
    var revenue = Math.round(served * p.price * (1 + count(1) * .12 + nightBonus) + served * (count(3) * 10 + count(4) * 12) * (.6 + Math.random() * .4));
    var cost = upkeep();
    rep += served > 0 ? (w.rep >= 1 ? 2 : 1) : -1;
    rep += w.rep;
    if (coaches === 0 && Math.random() < .1) { rep -= 6; note += ' · <span class="warn">发生摔伤事故</span>'; }
    rep = Math.max(0, Math.min(100, rep));
    coins += revenue - cost; guests += served;
    log('第' + day + '天（' + note + '）：客流 <b>' + want + '</b>，接待 <b>' + served + '</b> 人（运力 ' + cap + '）；收入 ¥' + revenue + ' · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep));
    day++;
    weather = forecast; forecast = nextWeather();
    if (revenue - cost >= 0) YG.good(); else YG.bad();
    refresh();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + guests * 1.5 + coaches * 50));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天雪季结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计滑雪客 ' + guests + ' 人 · 口碑 ' + Math.round(rep) + ' · 教练 ' + coaches + ' 人 · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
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
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { build(cursor); e.preventDefault(); return; }
    else if (e.key === 'h' || e.key === 'H') { hire(); return; }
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
