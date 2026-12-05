(function () {
  'use strict';
  var ID = 'zoo-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20;
  var BUILDS = [
    { n: '狮虎山', icon: '🦁', cost: 1200, attr: 18, up: 90, tag: '猛兽' },
    { n: '熊猫馆', icon: '🐼', cost: 1500, attr: 24, up: 110, tag: '国宝' },
    { n: '长颈鹿园', icon: '🦒', cost: 1000, attr: 15, up: 70, tag: '草食' },
    { n: '企鹅馆', icon: '🐧', cost: 900, attr: 14, up: 80, tag: '极地' },
    { n: '儿童乐园', icon: '🎠', cost: 700, attr: 10, up: 50, tag: '亲子' },
    { n: '便利店', icon: '🏪', cost: 500, attr: 4, up: 20, tag: '二消' },
    { n: '兽医站', icon: '🩺', cost: 600, attr: 2, up: 40, tag: '健康' },
    { n: '停车场', icon: '🅿️', cost: 400, attr: 6, up: 15, tag: '客流' }
  ];
  var grid = [], sel = 0, cursor = 0, demo = false;
  var coins = 2000, day = 1, rep = 55, visitors = 0, price = 30, staff = 0, health = 85, totalVisitors = 0;
  var started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('visitors').textContent = visitors;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderBuild() {
    $('buildBar').innerHTML = '';
    for (var i = 0; i < BUILDS.length; i++) {
      (function (idx) {
        var b = BUILDS[idx], el = document.createElement('div');
        el.className = 'build-btn' + (idx === sel && !demo ? ' sel' : '') + (coins < b.cost ? ' locked' : '');
        el.innerHTML = b.icon + ' ' + b.n + '<small>¥' + b.cost + ' · 吸引' + b.attr + '</small>';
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
    $('priceVal').textContent = '¥' + price;
    $('staffVal').textContent = staff + ' 人';
    $('demoBtn').classList.toggle('on', demo);
    var built = 0, attract = 0;
    for (var i = 0; i < SLOTS; i++) if (grid[i] >= 0) { built++; attract += BUILDS[grid[i]].attr; }
    $('status').innerHTML = '展区 <b>' + built + '</b> · 吸引力 <b>' + attract + '</b> · 动物健康 <b>' + Math.round(health) + '</b> · 累计游客 <b>' + totalVisitors + '</b>';
  }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; cursor = 0; demo = false; coins = 2000; day = 1; rep = 55; visitors = 0;
    price = 30; staff = 0; health = 85; totalVisitors = 0; started = false; over = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🦁 动物园开园，先建展区吸引游客吧。');
  }
  function build(i) {
    if (!started || over) return;
    cursor = i;
    if (demo) {
      if (grid[i] >= 0) { coins += Math.round(BUILDS[grid[i]].cost * .5); log('拆除 ' + BUILDS[grid[i]].n + '，回收一半成本。'); grid[i] = -1; YG.click(); }
      hud(); renderBuild(); renderGrid(); renderStatus(); return;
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
    if (coins < 300) { log('<span class="warn">资金不足，雇不起饲养员。</span>'); YG.bad(); return; }
    coins -= 300; staff++;
    log('雇佣 1 名饲养员，日薪 ¥60。');
    YG.click(); hud(); renderStatus();
  }
  function settle() {
    if (!started || over) return;
    var cnt = [], i, attr = 0, upkeep = staff * 60, shops = 0, vets = 0;
    for (i = 0; i < BUILDS.length; i++) { cnt[i] = count(i); attr += cnt[i] * BUILDS[i].attr; upkeep += cnt[i] * BUILDS[i].up; }
    shops = cnt[5]; vets = cnt[6];
    var wr = Math.random(), weather = '晴朗', wmul = 1;
    if (wr < .18) { weather = '小雨'; wmul = .65; }
    else if (wr < .28) { weather = '暴雨'; wmul = .4; }
    else if (wr < .40) { weather = '节假日'; wmul = 1.7; }
    health = Math.min(100, 75 + vets * 8 + staff * 4);
    var event = '';
    if (Math.random() < .12 - vets * .03 - staff * .01) { health -= 25; event = '<span class="warn">动物生病，观赏体验下降</span>'; }
    var priceFactor = Math.max(.25, 1 - (price - 30) / 110);
    visitors = attr ? Math.max(0, Math.round(attr * 13 * priceFactor * (rep / 60) * wmul * (.85 + Math.random() * .3))) : 0;
    var shopIncome = visitors * shops * .18;
    var income = visitors * price + shopIncome;
    var profit = income - upkeep;
    coins += profit; totalVisitors += visitors;
    var satisfaction = Math.max(0, Math.min(100, 55 + shops * 4 + health / 5 - (price - 30) * .7 + (wmul > 1 ? 8 : 0)));
    rep = Math.max(0, Math.min(100, Math.round(rep * .75 + satisfaction * .25)));
    log('第' + day + '天 · ' + weather + '：游客 <b>' + visitors + '</b>，门票 ¥' + (visitors * price) + '，二消 ¥' + Math.round(shopIncome) + '，维护 ¥' + Math.round(upkeep) + (event ? ' · ' + event : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(0, Math.round(coins + rep * 15 + totalVisitors * 1.5));
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 累计游客 ' + totalVisitors + ' · 口碑 ' + Math.round(rep) + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一座';
    $('overlay').classList.remove('hidden');
  }
  $('priceDown').addEventListener('click', function () { if (!started || over) return; price = Math.max(10, price - 10); YG.click(); renderStatus(); });
  $('priceUp').addEventListener('click', function () { if (!started || over) return; price = Math.min(100, price + 10); YG.click(); renderStatus(); });
  $('hireBtn').addEventListener('click', hire);
  $('demoBtn').addEventListener('click', function () { demo = !demo; renderBuild(); renderStatus(); YG.click(); });
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) build(Number(cell.getAttribute('data-i'))); });
  $('startBtn').addEventListener('click', begin);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 8) { sel = k - 1; demo = false; renderBuild(); renderGrid(); YG.click(); return; }
    var r = Math.floor(cursor / 5), c = cursor % 5;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(3, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(4, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { build(cursor); e.preventDefault(); return; }
    else if (e.key === '[' || e.key === 'q' || e.key === 'Q') { if (started && !over) { price = Math.max(10, price - 10); renderStatus(); } return; }
    else if (e.key === ']' || e.key === 'e' || e.key === 'E') { if (started && !over) { price = Math.min(100, price + 10); renderStatus(); } return; }
    else if (e.key === 'k' || e.key === 'K') { hire(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * 5 + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
