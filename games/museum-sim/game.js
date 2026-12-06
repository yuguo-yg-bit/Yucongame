(function () {
  'use strict';
  var ID = 'museum-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20, COLS = 5, ROWS = 4;
  var BUILDS = [
    { n: '展厅', icon: '🖼️', cost: 420, cap: 14, appeal: 8, spend: 0, pull: 0, up: 26, gallery: true, tag: '可布展·容量+14' },
    { n: '珍宝馆', icon: '💎', cost: 680, cap: 10, appeal: 14, spend: 0, pull: 0, up: 42, gallery: true, tag: '可布展·吸引力高' },
    { n: '文创商店', icon: '🛍️', cost: 300, cap: 0, appeal: 2, spend: 8, pull: 0, up: 18, tag: '人均消费+' },
    { n: '导览台', icon: '🎤', cost: 260, cap: 0, appeal: 0, spend: 0, pull: .12, up: 14, tag: '客流+' },
    { n: '咖啡角', icon: '☕', cost: 240, cap: 0, appeal: 2, spend: 6, pull: 0, up: 12, tag: '人均消费+' },
    { n: '安保室', icon: '🛡️', cost: 340, cap: 0, appeal: 0, spend: 0, pull: 0, up: 22, gallery: false, tag: '防盗' },
    { n: '修复室', icon: '🧪', cost: 380, cap: 0, appeal: 0, spend: 0, pull: 0, up: 24, gallery: false, tag: '展品加成' }
  ];
  var ART = [
    { n: '普通藏品', icon: '🏺', cost: 120, value: 90, appeal: 6 },
    { n: '珍贵文物', icon: '🗿', cost: 340, value: 280, appeal: 14 },
    { n: '镇馆之宝', icon: '👑', cost: 760, value: 640, appeal: 26 }
  ];
  var PRICES = [
    { n: '公益', price: 12, pull: 1.4 },
    { n: '标准', price: 30, pull: 1.0 },
    { n: '特展', price: 65, pull: .62 }
  ];
  var grid = [], exhibits = [], inv = [0, 0, 0];
  var sel = 0, artSel = 0, price = 1, cursor = 0, mode = 'build', demo = false;
  var coins = 2400, day = 1, rep = 45, visitors = 0, started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function exhibitCount() { var n = 0; for (var k = 0; k < SLOTS; k++) if (exhibits[k] >= 0) n++; return n; }
  function exhibitValue() { var v = 0; for (var k = 0; k < SLOTS; k++) if (exhibits[k] >= 0) v += ART[exhibits[k]].value; return v; }
  function capacity() { var c = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) c += BUILDS[grid[k]].cap; return c; }
  function appeal() {
    var a = 0;
    for (var k = 0; k < SLOTS; k++) {
      if (grid[k] < 0) continue;
      a += BUILDS[grid[k]].appeal;
      if (exhibits[k] >= 0) a += ART[exhibits[k]].appeal + count(6) * 3;
    }
    return a;
  }
  function upkeep() { var u = 120; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) u += BUILDS[grid[k]].up; return u; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('visitors').textContent = visitors;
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
  function renderArtifact() {
    $('artifactBar').innerHTML = '';
    for (var i = 0; i < ART.length; i++) {
      (function (idx) {
        var a = ART[idx], el = document.createElement('div');
        el.className = 'artifact-btn' + (idx === artSel ? ' sel' : '') + (coins < a.cost ? ' locked' : '');
        el.innerHTML = a.icon + ' ' + a.n + '<small>¥' + a.cost + ' · 库存 ' + inv[idx] + '</small>';
        el.addEventListener('click', function () { artSel = idx; mode = 'curate'; demo = false; renderArtifact(); renderBuild(); renderGrid(); YG.click(); });
        $('artifactBar').appendChild(el);
      })(i);
    }
  }
  function renderBuild() {
    $('buildBar').innerHTML = '';
    for (var i = 0; i < BUILDS.length; i++) {
      (function (idx) {
        var b = BUILDS[idx], el = document.createElement('div');
        el.className = 'build-btn' + (idx === sel && mode === 'build' && !demo ? ' sel' : '') + (coins < b.cost ? ' locked' : '');
        el.innerHTML = b.icon + ' ' + b.n + '<small>¥' + b.cost + ' · ' + b.tag + '</small>';
        el.addEventListener('click', function () { sel = idx; mode = 'build'; demo = false; renderBuild(); renderArtifact(); renderGrid(); YG.click(); });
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
        if (exhibits[i] >= 0) { var e = document.createElement('span'); e.className = 'ex'; e.textContent = ART[exhibits[i]].icon; d.appendChild(e); }
      }
      if (i === cursor) d.className += ' cursor';
      d.setAttribute('data-i', i);
      $('simGrid').appendChild(d);
    }
  }
  function renderStatus() {
    $('curateVal').textContent = '布展 ' + exhibitCount() + ' 件 · 馆藏价值 ¥' + exhibitValue();
    $('curateBtn').classList.toggle('on', mode === 'curate' && !demo);
    $('demoBtn').classList.toggle('on', demo);
    $('acquireBtn').classList.toggle('locked', coins < ART[artSel].cost);
    $('status').innerHTML = '吸引力 <b>' + appeal() + '</b> · 容量 <b>' + (6 + capacity()) + '</b> · 今日票价 <b>' + PRICES[price].n + ' ¥' + PRICES[price].price + '</b> · 待布展藏品 <b>' + (inv[0] + inv[1] + inv[2]) + '</b> 件 · 累计参观 <b>' + visitors + '</b> 人 · 待结算第 <b>' + day + '</b> 天';
  }
  function refresh() { hud(); renderPrice(); renderArtifact(); renderBuild(); renderGrid(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }
  function reset() {
    grid = []; exhibits = []; for (var i = 0; i < SLOTS; i++) { grid.push(-1); exhibits.push(-1); }
    inv = [0, 0, 0]; sel = 0; artSel = 0; price = 1; cursor = 0; mode = 'build'; demo = false;
    coins = 2400; day = 1; rep = 45; visitors = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🏛️ 博物馆开馆，先建展厅，再征集藏品布展吧。');
  }
  function acquire() {
    if (!started || over) return;
    var a = ART[artSel];
    if (coins < a.cost) { log('<span class="warn">资金不足，征集失败。</span>'); YG.bad(); return; }
    coins -= a.cost; inv[artSel]++;
    log('征集 <b>' + a.n + '</b>，花费 ¥' + a.cost + '，当前库存 ' + inv[artSel] + ' 件。');
    YG.good(); refresh();
  }
  function act(i) {
    if (!started || over) return;
    cursor = i;
    if (demo) {
      if (grid[i] < 0) return;
      if (exhibits[i] >= 0) { inv[exhibits[i]]++; exhibits[i] = -1; }
      coins += Math.round(BUILDS[grid[i]].cost * .5);
      log('拆除 <b>' + BUILDS[grid[i]].n + '</b>，回收一半成本。');
      grid[i] = -1; YG.click(); refresh(); return;
    }
    if (mode === 'curate') {
      if (grid[i] < 0 || !BUILDS[grid[i]].gallery) { log('<span class="warn">只能在展厅或珍宝馆布展。</span>'); YG.bad(); return; }
      if (exhibits[i] >= 0) { log('<span class="warn">这个展位已有藏品。</span>'); YG.bad(); return; }
      if (inv[artSel] <= 0) { log('<span class="warn">没有可布展的' + ART[artSel].n + '，先去征集。</span>'); YG.bad(); return; }
      inv[artSel]--; exhibits[i] = artSel;
      log('在 <b>' + BUILDS[grid[i]].n + '</b> 布展 <b>' + ART[artSel].n + '</b>，吸引力提升。');
      YG.tone(620, .1, 'sine', .06); refresh(); return;
    }
    if (grid[i] >= 0) return;
    var b = BUILDS[sel];
    if (coins < b.cost) { log('<span class="warn">资金不足，无法建造' + b.n + '。</span>'); YG.bad(); return; }
    coins -= b.cost; grid[i] = sel;
    log('建成 <b>' + b.n + '</b>，花费 ¥' + b.cost + '。');
    YG.tone(560, .08, 'sine', .05); refresh();
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PRICES.length - 1, price + d));
    YG.click(); renderPrice(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    var p = PRICES[price], ev = '', pull = 1, upMul = 1, repAdd = 0;
    var r = Math.random();
    if (r < .10) { pull = 1.4; repAdd = 5; ev = '媒体专访'; }
    else if (r < .20) { pull = .76; ev = '<span class="warn">旅游淡季</span>'; }
    else if (r < .30) { pull = 1.35; ev = '节假日特展'; }
    else if (r < .38) { upMul = 1.5; ev = '<span class="warn">藏品维护涨价</span>'; }
    else if (r < .46) { pull = 1.25; repAdd = 3; ev = '学校研学团'; }
    var want = Math.max(0, Math.round((6 + rep * .22 + appeal() * .55) * p.pull * pull * (1 + count(3) * .12) * (.85 + Math.random() * .3)));
    var served = Math.min(want, 6 + capacity());
    var exhibitN = exhibitCount();
    var revenue = Math.round(served * p.price * (1 + exhibitN * .04) + served * (count(2) * 8 + count(4) * 6) * (.6 + Math.random() * .4));
    var cost = Math.round(upkeep() * upMul);
    var theftChance = Math.max(0, .08 - count(5) * .04);
    if (exhibitN > 0 && Math.random() < theftChance) {
      for (var k = 0; k < SLOTS; k++) {
        if (exhibits[k] >= 0) { exhibits[k] = -1; rep -= 8; ev += ' · <span class="warn">珍品失窃</span>'; break; }
      }
    }
    coins += revenue - cost; visitors += served;
    rep += served > 0 ? (exhibitN >= 2 ? 2 : 1) : -1;
    rep += repAdd; rep = Math.max(0, Math.min(100, rep));
    log('第' + day + '天：客流 <b>' + want + '</b>，接待 <b>' + served + '</b> 人；门票文创收入 ¥' + revenue + ' · 维护 ¥' + cost + (ev ? ' · ' + ev : '') + ' · 口碑 ' + Math.round(rep));
    day++;
    if (revenue - cost >= 0) YG.good(); else YG.bad();
    refresh();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + visitors * 2 + exhibitValue() * .5));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天馆庆结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计参观 ' + visitors + ' 人 · 口碑 ' + Math.round(rep) + ' · 馆藏价值 ¥' + exhibitValue() + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
  }
  $('startBtn').addEventListener('click', begin);
  $('acquireBtn').addEventListener('click', acquire);
  $('curateBtn').addEventListener('click', function () { mode = mode === 'curate' ? 'build' : 'curate'; demo = false; renderBuild(); renderArtifact(); renderGrid(); renderStatus(); YG.click(); });
  $('demoBtn').addEventListener('click', function () { demo = !demo; mode = 'build'; renderBuild(); renderArtifact(); renderGrid(); renderStatus(); YG.click(); });
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) act(Number(cell.getAttribute('data-i'))); });
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 7) { sel = k - 1; mode = 'build'; demo = false; renderBuild(); renderArtifact(); renderGrid(); renderStatus(); YG.click(); return; }
    if (k >= 8 && k <= 9) { artSel = k - 8; mode = 'curate'; demo = false; renderArtifact(); renderBuild(); renderGrid(); renderStatus(); YG.click(); return; }
    if (k === 0) { artSel = 2; mode = 'curate'; demo = false; renderArtifact(); renderBuild(); renderGrid(); renderStatus(); YG.click(); return; }
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { act(cursor); e.preventDefault(); return; }
    else if (e.key === 'a' || e.key === 'A') { acquire(); return; }
    else if (e.key === 'c' || e.key === 'C') { mode = mode === 'curate' ? 'build' : 'curate'; demo = false; renderBuild(); renderArtifact(); renderGrid(); renderStatus(); YG.click(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; mode = 'build'; renderBuild(); renderArtifact(); renderGrid(); renderStatus(); YG.click(); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
