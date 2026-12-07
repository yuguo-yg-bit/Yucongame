(function () {
  'use strict';
  var ID = 'library-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30;

  var BOOKS = [
    { n: '文学', icon: '📖', price: 18, fee: 8,  base: 1.0 },
    { n: '科普', icon: '🔬', price: 24, fee: 11, base: 0.9 },
    { n: '童书', icon: '🧸', price: 16, fee: 7,  base: 1.1 },
    { n: '教辅', icon: '📐', price: 28, fee: 13, base: 0.8 }
  ];
  var UPS = [
    { k: 'seat', icon: '🪑', n: '增设座位', key: 'H', base: 400, tip: '客流 +3/级' },
    { k: 'env',  icon: '🌿', n: '改善环境', key: 'F', base: 380, tip: '会员费↑ 损耗↓' },
    { k: 'act',  icon: '🎪', n: '举办活动', key: 'G', base: 340, tip: '客流 +2/级' },
    { k: 'dig',  icon: '💻', n: '数字借阅', key: 'U', base: 420, tip: '借阅费 +15%/级' }
  ];

  var coins, day, rep, lent, members;
  var stock, borrowed, pending, factors, sel;
  var seatLv, envLv, actLv, digLv;
  var started = false, over = false;

  function lvOf(k) { return k === 'seat' ? seatLv : k === 'env' ? envLv : k === 'act' ? actLv : digLv; }
  function upCost(u) { return u.base * (lvOf(u.k) + 1); }
  function buyCost() {
    var c = 0; for (var i = 0; i < 4; i++) c += pending[i] * BOOKS[i].price; return c;
  }
  function upkeep() { return 100 + seatLv * 60 + envLv * 55 + actLv * 50 + digLv * 70; }

  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('lent').textContent = lent;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderHot() {
    if (!started) {
      $('hotText').textContent = '开始营业后公布热点，按需求备书更容易借出。';
      return;
    }
    var hot = factors.indexOf(2.2), cold = factors.indexOf(0.5);
    $('hotText').innerHTML = '🔥 热门：<b>' + BOOKS[hot].icon + ' ' + BOOKS[hot].n + ' ×2.2</b>' +
      ' ｜ <span class="cold">❄ 冷门：' + BOOKS[cold].icon + ' ' + BOOKS[cold].n + ' ×0.5</span>' +
      ' ｜ 今日会员 <b>' + members + '</b> 人';
  }
  function renderStock() {
    $('stockGrid').innerHTML = '';
    for (var i = 0; i < 4; i++) {
      (function (idx) {
        var b = BOOKS[idx];
        var card = document.createElement('div');
        card.className = 'stock-card' + (idx === sel ? ' sel' : '');
        var f = factors[idx];
        var demand = f === 2.2 ? '🔥热门' : f === 0.5 ? '❄冷门' : '常规';
        card.innerHTML = '<div class="ic">' + b.icon + '</div><div class="nm">' + b.n + '</div>' +
          '<div class="meta">馆藏 <b>' + stock[idx] + '</b> · 借出中 ' + borrowed[idx] +
          ' · 进价 ¥' + b.price + '<br>借阅 ¥' + Math.round(b.fee * (1 + digLv * 0.15)) + ' · ' + demand + '</div>';
        var step = document.createElement('div'); step.className = 'stepper';
        var minus = document.createElement('button'); minus.textContent = '−';
        var num = document.createElement('b'); num.textContent = pending[idx];
        var plus = document.createElement('button'); plus.textContent = '+';
        minus.addEventListener('click', function (e) { e.stopPropagation(); adjust(idx, -1); });
        plus.addEventListener('click', function (e) { e.stopPropagation(); adjust(idx, 1); });
        card.addEventListener('click', function () { sel = idx; YG.click(); renderStock(); renderBuy(); });
        step.appendChild(minus); step.appendChild(num); step.appendChild(plus);
        card.appendChild(step);
        $('stockGrid').appendChild(card);
      })(i);
    }
  }
  function renderBuy() {
    $('selName').textContent = BOOKS[sel].n;
    $('buyCost').textContent = buyCost();
  }
  function renderUpgrades() {
    $('upBar').innerHTML = '';
    for (var i = 0; i < UPS.length; i++) {
      (function (u) {
        var lv = lvOf(u.k), c = upCost(u);
        var locked = lv >= 5 || coins < c;
        var el = document.createElement('div');
        el.className = 'up-btn' + (locked ? ' locked' : '');
        el.textContent = u.icon + ' ' + u.n + ' Lv' + lv;
        var s = document.createElement('small');
        s.textContent = lv >= 5 ? '已满级' : ('¥' + c + ' · ' + u.key + ' · ' + u.tip);
        el.appendChild(s);
        el.addEventListener('click', function () { upgrade(u); });
        $('upBar').appendChild(el);
      })(UPS[i]);
    }
  }
  function renderStatus() {
    $('status').innerHTML = '会员 <b>' + members + '</b> 人 · 座位Lv<b>' + seatLv + '</b> · 环境Lv<b>' + envLv +
      '</b> · 活动Lv<b>' + actLv + '</b> · 数字Lv<b>' + digLv + '</b> · 日运营 <b>¥' + upkeep() +
      '</b> · 累计借出 <b>' + lent + '</b> 册';
  }
  function refresh() { hud(); renderHot(); renderStock(); renderBuy(); renderUpgrades(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function genDay() {
    var hot = YG.randInt(4), cold = (hot + 1 + YG.randInt(3)) % 4;
    factors = [1, 1, 1, 1]; factors[hot] = 2.2; factors[cold] = 0.5;
  }
  function reset() {
    coins = 1200; day = 1; rep = 50; lent = 0; members = 20;
    stock = [8, 8, 8, 8]; borrowed = [0, 0, 0, 0]; pending = [0, 0, 0, 0];
    factors = [1, 1, 1, 1]; sel = 0;
    seatLv = 0; envLv = 0; actLv = 0; digLv = 0;
    over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden');
    genDay();
    log('图书馆开张！先看今日热点，选书进货，再结算一天。');
    YG.good(); refresh();
  }
  function adjust(idx, d) {
    if (!started || over) return;
    pending[idx] = Math.max(0, Math.min(30, pending[idx] + d));
    YG.click(); renderStock(); renderBuy();
  }
  function buy() {
    if (!started || over) return;
    var c = buyCost();
    if (c <= 0) { log('还没有选择要采购的书。'); YG.click(); return; }
    if (coins < c) { log('<span class="warn">资金不足，进货需要 ¥' + c + '。</span>'); YG.bad(); return; }
    coins -= c;
    var msg = [];
    for (var i = 0; i < 4; i++) {
      if (pending[i]) { stock[i] += pending[i]; msg.push(BOOKS[i].n + '+' + pending[i]); pending[i] = 0; }
    }
    log('进货 ' + msg.join('、') + '，花费 ¥' + c + '。');
    YG.good(); refresh();
  }
  function upgrade(u) {
    if (!started || over) return;
    var lv = lvOf(u.k);
    if (lv >= 5) return;
    var c = upCost(u);
    if (coins < c) { log('<span class="warn">资金不足，升级需要 ¥' + c + '。</span>'); YG.bad(); return; }
    coins -= c;
    if (u.k === 'seat') seatLv++;
    else if (u.k === 'env') envLv++;
    else if (u.k === 'act') actLv++;
    else digLv++;
    log(u.n + '升至 <b>Lv' + lvOf(u.k) + '</b>，花费 ¥' + c + '（' + u.tip + '）。');
    YG.good(); refresh();
  }
  function settle() {
    if (!started || over) return;
    var lost = 0;
    for (var i = 0; i < 4; i++) {
      if (borrowed[i] > 0) {
        var rate = Math.max(0.82, 0.96 - envLv * 0.02 - digLv * 0.01);
        var back = Math.round(borrowed[i] * rate);
        stock[i] += back; lost += borrowed[i] - back; borrowed[i] = 0;
      }
    }

    var readers = Math.round((6 + rep * 0.14 + seatLv * 3 + actLv * 2 + envLv * 1.5) * (0.85 + Math.random() * 0.3));
    var w = [], sw = 0;
    for (var j = 0; j < 4; j++) { w[j] = BOOKS[j].base * factors[j]; sw += w[j]; }
    var want = [], got = [], totalWant = 0, totalGot = 0, income = 0;
    for (var k = 0; k < 4; k++) {
      want[k] = Math.round(readers * w[k] / sw);
      got[k] = Math.min(want[k], stock[k]);
      stock[k] -= got[k]; borrowed[k] = got[k];
      income += got[k] * Math.round(BOOKS[k].fee * (1 + digLv * 0.15));
      totalWant += want[k]; totalGot += got[k];
    }
    lent += totalGot;
    var fill = totalWant > 0 ? totalGot / totalWant : 1;
    rep = Math.max(0, Math.min(100, rep + (fill - 0.7) * 12));
    members = Math.max(0, Math.round(members + rep * 0.02 + totalGot * 0.05));
    var mFee = Math.round(members * (2 + envLv * 0.8));
    var cost = upkeep();
    coins += income + mFee - cost;

    log('第 ' + day + ' 天：读者 ' + readers + ' · 借出 <b>' + totalGot + '/' + totalWant + '</b> 册 · 满足率 ' +
      Math.round(fill * 100) + '% · 借阅收入 ¥' + income + ' · 会员费 ¥' + mFee + ' · 运营 ¥' + cost +
      (lost ? ' · 损耗 ' + lost + ' 册' : '') + '。');
    if (fill > 0.85) YG.good(); else if (fill < 0.5) YG.bad(); else YG.click();

    day++;
    if (day > MAXDAY) { endGame(); return; }
    genDay(); refresh();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 8 + lent * 4 + members * 2 +
      seatLv * 35 + envLv * 35 + actLv * 30 + digLv * 30));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天图书馆结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计借出 ' + lent + ' 册 · 会员 ' + members +
      ' 人 · 口碑 ' + Math.round(rep) + ' · 座位Lv' + seatLv + ' · 环境Lv' + envLv +
      ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    if (isNew) YG.good();
  }

  $('startBtn').addEventListener('click', begin);
  $('buyBtn').addEventListener('click', buy);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    var k = e.key, lk = k.toLowerCase();
    if (k >= '1' && k <= '4') { sel = Number(k) - 1; YG.click(); renderStock(); renderBuy(); return; }
    if (k === 'ArrowLeft' || k === '-' || k === '_') { adjust(sel, -1); e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === '+' || k === '=') { adjust(sel, 1); e.preventDefault(); return; }
    if (k === 'Enter') { buy(); e.preventDefault(); return; }
    if (lk === 'n') { settle(); return; }
    if (lk === 'h') { upgrade(UPS[0]); return; }
    if (lk === 'f') { upgrade(UPS[1]); return; }
    if (lk === 'g') { upgrade(UPS[2]); return; }
    if (lk === 'u') { upgrade(UPS[3]); return; }
    if (lk === 'r') { reset(); return; }
  });
  reset();
})();
