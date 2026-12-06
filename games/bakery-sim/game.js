(function () {
  'use strict';
  var ID = 'bakery-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 12, COLS = 4, ROWS = 3, DISPLAY_BASE = 10;

  var RECIPES = [
    { n: '吐司',   icon: '🍞', cost: 18,  val: 46,  bake: 1, appeal: 4 },
    { n: '甜甜圈', icon: '🍩', cost: 34,  val: 86,  bake: 1, appeal: 6 },
    { n: '可颂',   icon: '🥐', cost: 46,  val: 118, bake: 2, appeal: 9 },
    { n: '马卡龙', icon: '🍬', cost: 72,  val: 186, bake: 2, appeal: 12 },
    { n: '蛋糕',   icon: '🎂', cost: 96,  val: 250, bake: 3, appeal: 16 },
    { n: '慕斯',   icon: '🍰', cost: 132, val: 352, bake: 3, appeal: 21 }
  ];
  var PRICES = [
    { n: '亲民', f: .82,  pull: 1.35 },
    { n: '标准', f: 1,    pull: 1 },
    { n: '精品', f: 1.35, pull: .7 }
  ];

  var grid = [];      // null 或 { r: 配方索引, left: 剩余天数 }
  var display = [];   // { r: 配方索引, fresh: 保鲜天数 }
  var sel = 0, cursor = 0, price = 1;
  var bakers = 0, freshLv = 0, adLv = 0;
  var coins = 1200, day = 1, rep = 50, sold = 0, expired = 0;
  var started = false, over = false;

  function bakeDays(r) { return Math.max(1, RECIPES[r].bake - Math.floor(bakers / 2)); }
  function displayCap() { return DISPLAY_BASE + freshLv * 3; }
  function freshMax() { return 3 + freshLv; }
  function upkeep() { return 110 + bakers * 85 + freshLv * 55 + adLv * 60; }
  function appeal() {
    var a = 4 + adLv * 4;
    for (var i = 0; i < display.length; i++) a += RECIPES[display[i].r].appeal * .45;
    return a;
  }
  function bakingCount() { var n = 0; for (var i = 0; i < SLOTS; i++) if (grid[i]) n++; return n; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('sold').textContent = sold;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderPrice() {
    $('priceBar').innerHTML = '';
    for (var i = 0; i < PRICES.length; i++) {
      (function (idx) {
        var p = PRICES[idx], el = document.createElement('div');
        el.className = 'price-btn' + (idx === price ? ' sel' : '');
        el.textContent = p.n + ' ×' + p.f.toFixed(2);
        var s = document.createElement('small'); s.textContent = '客流 ×' + p.pull.toFixed(2); el.appendChild(s);
        el.addEventListener('click', function () { price = idx; YG.click(); renderPrice(); renderStatus(); });
        $('priceBar').appendChild(el);
      })(i);
    }
  }
  function renderRecipes() {
    $('recipeBar').innerHTML = '';
    for (var i = 0; i < RECIPES.length; i++) {
      (function (idx) {
        var r = RECIPES[idx], el = document.createElement('div');
        el.className = 'recipe-btn' + (idx === sel ? ' sel' : '') + (coins < r.cost ? ' locked' : '');
        el.textContent = (idx + 1) + ' ' + r.icon + ' ' + r.n;
        var s = document.createElement('small'); s.textContent = '¥' + r.cost + ' · 售¥' + r.val + ' · ' + bakeDays(idx) + '天'; el.appendChild(s);
        el.addEventListener('click', function () { sel = idx; YG.click(); renderRecipes(); renderStatus(); });
        $('recipeBar').appendChild(el);
      })(i);
    }
  }
  function renderGrid() {
    $('simGrid').innerHTML = '';
    for (var i = 0; i < SLOTS; i++) {
      var d = document.createElement('div');
      if (!grid[i]) {
        d.className = 'slot empty' + (i === cursor ? ' cursor' : '');
        d.textContent = '+';
      } else {
        d.className = 'slot' + (i === cursor ? ' cursor' : '');
        d.textContent = RECIPES[grid[i].r].icon;
        var t = document.createElement('span'); t.className = 'tag'; t.textContent = RECIPES[grid[i].r].n; d.appendChild(t);
        var cd = document.createElement('span'); cd.className = 'cd'; cd.textContent = grid[i].left + '天'; d.appendChild(cd);
      }
      d.setAttribute('data-i', i);
      $('simGrid').appendChild(d);
    }
  }
  function renderDisplay() {
    $('displayBox').innerHTML = '';
    if (!display.length) { $('displayBox').textContent = '（空）等成品出炉'; return; }
    for (var i = 0; i < display.length; i++) {
      var it = display[i], d = document.createElement('div');
      d.className = 'cake' + (it.fresh <= 1 ? ' stale' : '');
      d.textContent = RECIPES[it.r].icon;
      var f = document.createElement('span'); f.className = 'f'; f.textContent = it.fresh; d.appendChild(f);
      $('displayBox').appendChild(d);
    }
  }
  function upCost(kind) {
    if (kind === 'bakers') return 500 * (bakers + 1);
    if (kind === 'fresh')  return 380 * (freshLv + 1);
    return 340 * (adLv + 1);
  }
  function renderUpgrades() {
    $('upBar').innerHTML = '';
    var list = [
      { k: 'bakers', icon: '👨‍🍳', n: '聘烘焙师', lv: bakers + '/6', max: bakers >= 6, cost: upCost('bakers'), key: 'H' },
      { k: 'fresh',  icon: '🧊', n: '保鲜柜',   lv: freshLv + '/4', max: freshLv >= 4, cost: upCost('fresh'),  key: 'F' },
      { k: 'ad',     icon: '📣', n: '做广告',   lv: adLv + '/5', max: adLv >= 5, cost: upCost('ad'),     key: 'G' }
    ];
    for (var i = 0; i < list.length; i++) {
      (function (u) {
        var el = document.createElement('div');
        var locked = u.max || coins < u.cost;
        el.className = 'up-btn' + (locked ? ' locked' : '');
        el.textContent = u.icon + ' ' + u.n + ' ' + u.lv;
        var s = document.createElement('small'); s.textContent = u.max ? '已满级' : ('¥' + u.cost + ' · ' + u.key); el.appendChild(s);
        el.addEventListener('click', function () { upgrade(u.k); });
        $('upBar').appendChild(el);
      })(list[i]);
    }
  }
  function renderStatus() {
    $('status').innerHTML = '陈列 <b>' + display.length + '/' + displayCap() + '</b> · 烘焙中 <b>' + bakingCount() + '</b> · 吸引力 <b>' + appeal().toFixed(0) + '</b> · 定价 <b>' + PRICES[price].n + ' ×' + PRICES[price].f.toFixed(2) + '</b> · 保鲜上限 <b>' + freshMax() + '天</b> · 日运营 <b>¥' + upkeep() + '</b> · 累计售出 <b>' + sold + '</b> 件（损耗 ' + expired + '）';
  }
  function refresh() { hud(); renderPrice(); renderRecipes(); renderGrid(); renderDisplay(); renderUpgrades(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(null);
    display = []; sel = 0; cursor = 0; price = 1;
    bakers = 0; freshLv = 0; adLv = 0;
    coins = 1200; day = 1; rep = 50; sold = 0; expired = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() { started = true; over = false; $('startOverlay').classList.add('hidden'); log('烘焙坊开张！今天先选配方，点烤箱格开始烘焙。'); YG.good(); refresh(); }
  function place(i) {
    if (!started || over) return;
    cursor = i;
    if (grid[i]) { YG.click(); return; }
    var r = RECIPES[sel];
    if (coins < r.cost) { log('<span class="warn">资金不足，买不起' + r.n + '的原料。</span>'); YG.bad(); return; }
    coins -= r.cost; grid[i] = { r: sel, left: bakeDays(sel) };
    log('放入 <b>' + r.n + '</b> 烘焙，花费 ¥' + r.cost + '，' + bakeDays(sel) + ' 天出炉。');
    YG.tone(560, .08, 'sine', .05); refresh();
  }
  function upgrade(kind) {
    if (!started || over) return;
    if (kind === 'bakers') {
      if (bakers >= 6) return;
      var c = upCost('bakers'); if (coins < c) { log('<span class="warn">资金不足，聘不起烘焙师。</span>'); YG.bad(); return; }
      coins -= c; bakers++; log('聘请烘焙师，现有 <b>' + bakers + '</b> 人（每 2 人缩短 1 天烘焙）。');
    } else if (kind === 'fresh') {
      if (freshLv >= 4) return;
      var c2 = upCost('fresh'); if (coins < c2) { log('<span class="warn">资金不足，升级不了保鲜柜。</span>'); YG.bad(); return; }
      coins -= c2; freshLv++; log('保鲜柜升级到 <b>Lv' + freshLv + '</b>，保鲜 ' + freshMax() + ' 天、柜位 +3。');
    } else {
      if (adLv >= 5) return;
      var c3 = upCost('ad'); if (coins < c3) { log('<span class="warn">资金不足，做不起广告。</span>'); YG.bad(); return; }
      coins -= c3; adLv++; log('投放广告到 <b>Lv' + adLv + '</b>，吸引力提升、客流增加。');
    }
    YG.good(); refresh();
  }
  function rate(d) { if (!started || over) return; price = Math.max(0, Math.min(PRICES.length - 1, price + d)); YG.click(); renderPrice(); renderStatus(); }

  function settle() {
    if (!started || over) return;
    var p = PRICES[price], gained = 0, served = 0, note = [];

    // 烘焙完成
    var done = 0, dropped = 0;
    for (var i = 0; i < SLOTS; i++) {
      if (!grid[i]) continue;
      if (grid[i].left <= 1) {
        if (display.length < displayCap()) { display.push({ r: grid[i].r, fresh: freshMax() }); done++; }
        else dropped++;
        grid[i] = null;
      } else grid[i].left--;
    }
    if (done) note.push('出炉 <b>' + done + '</b> 件');
    if (dropped) { note.push('<span class="warn">陈列柜满，溢出 ' + dropped + ' 件</span>'); rep -= dropped; }

    // 保鲜衰减
    var freshLost = 0;
    for (var j = display.length - 1; j >= 0; j--) {
      display[j].fresh--;
      if (display[j].fresh <= 0) { display.splice(j, 1); freshLost++; }
    }
    if (freshLost) { expired += freshLost; rep -= freshLost; note.push('<span class="warn">过期损耗 ' + freshLost + ' 件</span>'); }

    // 顾客上门
    var customers = Math.max(0, Math.round((5 + rep * .16 + appeal() * .55) * p.pull * (.85 + Math.random() * .3)));
    var soldToday = 0;
    for (var c = 0; c < customers && display.length; c++) {
      var pick = YG.randInt(display.length), it = display[pick];
      var earnings = Math.round(RECIPES[it.r].val * p.f * (.9 + Math.random() * .2));
      gained += earnings; display.splice(pick, 1); soldToday++; sold++;
      rep += 1;
    }
    var missed = customers - soldToday;
    if (missed > 0) { rep -= missed * .8; note.push('<span class="warn">' + missed + ' 位顾客空手而归</span>'); }
    served = soldToday;
    rep = Math.max(0, Math.min(100, rep));

    var cost = upkeep();
    coins += gained - cost;
    log('第' + day + '天（' + p.n + '）：客流 ' + customers + '，售出 <b>' + served + '</b> 件 · 收入 ¥' + gained + ' · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep) + (note.length ? ' · ' + note.join('、') : ''));
    if (served >= 6) YG.good(); else if (served === 0 || freshLost) YG.bad(); else YG.click();

    day++;
    refresh();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 8 + sold * 4 - expired * 2 + adLv * 30 + freshLv * 30 + bakers * 40));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天烘焙结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计售出 ' + sold + ' 件 · 损耗 ' + expired + ' 件 · 口碑 ' + Math.round(rep) + ' · 广告Lv' + adLv + ' · 保鲜Lv' + freshLv + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
  }

  $('startBtn').addEventListener('click', begin);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) place(Number(cell.getAttribute('data-i'))); });
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 6) { sel = k - 1; renderRecipes(); renderStatus(); YG.click(); return; }
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { place(cursor); e.preventDefault(); return; }
    else if (e.key === 'h' || e.key === 'H') { upgrade('bakers'); return; }
    else if (e.key === 'f' || e.key === 'F') { upgrade('fresh'); return; }
    else if (e.key === 'g' || e.key === 'G') { upgrade('ad'); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
