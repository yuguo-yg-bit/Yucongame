(function () {
  'use strict';
  var ID = 'logistics-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20;
  var BUILDS = [
    { n: '分拣线', icon: '🏭', cost: 400, tag: '运力+22' },
    { n: '货车队', icon: '🚚', cost: 520, tag: '运力+38' },
    { n: '快递站', icon: '🏠', cost: 300, tag: '订单+7' },
    { n: '客服中心', icon: '📞', cost: 340, tag: '护口碑' },
    { n: '仓储中心', icon: '📦', cost: 440, tag: '降损耗' },
    { n: '广告牌', icon: '📢', cost: 200, tag: '订单+6' }
  ];
  var PRICES = [
    { n: '经济', v: 8, mul: 1.3 },
    { n: '标准', v: 12, mul: 1.0 },
    { n: '加急', v: 18, mul: 0.65 }
  ];
  var grid = [], sel = 0, cursor = 0, demo = false;
  var coins = 1500, day = 1, rep = 50, delivered = 0, price = 1;
  var started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function built() { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) n++; return n; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('delivered').textContent = delivered;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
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
    $('priceVal').textContent = PRICES[price].n + ' ¥' + PRICES[price].v;
    $('demoBtn').classList.toggle('on', demo);
    var s = count(0), t = count(1);
    var cap = 12 + s * 22 + t * 38 + Math.floor(rep * .15);
    $('status').innerHTML = '运力 <b>' + cap + '</b> 件/天 · 设施 <b>' + built() + '</b> · 累计派送 <b>' + delivered + '</b> 件 · 待结算第 <b>' + day + '</b> 天';
  }
  function log(html) {
    var el = $('simLog');
    el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
  }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; cursor = 0; demo = false; coins = 1500; day = 1; rep = 50; delivered = 0; price = 1;
    over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🚚 物流站开张，先建分拣线提升运力吧。');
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
  function settle() {
    if (!started || over) return;
    var c = [], i;
    for (i = 0; i < BUILDS.length; i++) c[i] = count(i);
    var event = '', orderMul = 1, capMul = 1, fuelMul = 1, r = Math.random();
    if (r < .12) { orderMul = 2.1; event = '双十一爆单，包裹翻倍'; }
    else if (r < .24) { capMul = .65; event = '<span class="warn">暴雨天气，派送受阻</span>'; }
    else if (r < .34) { fuelMul = 2; event = '<span class="warn">油价上涨，运费成本增加</span>'; }
    else if (r < .44) { rep += 8; event = '客户好评如潮，口碑提升'; }
    else if (r < .54) { orderMul = .75; event = '对手促销，订单流失'; }
    var base = 18 + c[2] * 7 + c[5] * 6 + rep * .35;
    var orders = Math.max(1, Math.round(base * PRICES[price].mul * (.75 + Math.random() * .5) * orderMul));
    var cap = Math.max(1, Math.round((12 + c[0] * 22 + c[1] * 38 + rep * .15) * capMul));
    var done = Math.min(orders, cap);
    var lost = orders - done;
    var revenue = done * PRICES[price].v;
    var fuel = Math.round((c[1] * 45 * (.8 + Math.random() * .4) + done * .8) * fuelMul);
    var maintain = built() * 12;
    var profit = revenue - fuel - maintain;
    coins += profit;
    var before = rep;
    rep += lost === 0 ? 2 : -Math.min(8, Math.ceil(lost * .15)) + c[3] * 1.5 + c[4] * .5;
    rep = Math.max(0, Math.min(100, rep));
    delivered += done;
    log('第' + day + '天：订单 <b>' + orders + '</b> / 运力 <b>' + cap + '</b>，派送 <b>' + done + '</b>，收入 ¥' + revenue + '，支出 ¥' + (fuel + maintain) + (event ? ' · ' + event : '') + (rep > before ? ' · 口碑+' + Math.round(rep - before) : rep < before ? ' · 口碑' + Math.round(rep - before) : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 12 + delivered * 2));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 派送 ' + delivered + ' 件 · 口碑 ' + Math.round(rep) + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden');
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PRICES.length - 1, price + d));
    YG.click(); renderStatus();
  }
  $('priceDown').addEventListener('click', function () { rate(-1); });
  $('priceUp').addEventListener('click', function () { rate(1); });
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
    if (k >= 1 && k <= 6) { sel = k - 1; demo = false; renderBuild(); renderGrid(); YG.click(); return; }
    var r = Math.floor(cursor / 5), c = cursor % 5;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(3, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(4, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { build(cursor); e.preventDefault(); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * 5 + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
