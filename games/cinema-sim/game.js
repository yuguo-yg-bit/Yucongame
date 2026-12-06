(function () {
  'use strict';
  var ID = 'cinema-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20;
  var BUILDS = [
    { n: '普通影厅', icon: '🎥', cost: 350, tag: '座位+60' },
    { n: 'IMAX厅', icon: '🖥️', cost: 620, tag: '座位+100' },
    { n: '售票处', icon: '🎟️', cost: 200, tag: '降损耗' },
    { n: '爆米花吧', icon: '🍿', cost: 260, tag: '零食收入' },
    { n: '休息区', icon: '🛋️', cost: 300, tag: '口碑+' },
    { n: '广告屏', icon: '📺', cost: 180, tag: '引流+' }
  ];
  var MOVIES = [
    { n: '星际远征', icon: '🚀', heat: 86, price: 46 },
    { n: '功夫熊猫', icon: '🐼', heat: 76, price: 40 },
    { n: '恋爱夏天', icon: '💕', heat: 64, price: 38 },
    { n: '盗梦迷城', icon: '🎭', heat: 72, price: 44 },
    { n: '恐龙纪元', icon: '🦖', heat: 80, price: 42 }
  ];
  var PRICES = [
    { n: '优惠', mul: .7, att: 1.3 },
    { n: '标准', mul: 1.0, att: 1.0 },
    { n: 'VIP', mul: 1.4, att: .7 }
  ];
  var grid = [], sel = 0, cursor = 0, demo = false;
  var coins = 1600, day = 1, rep = 50, audience = 0, price = 1, movie = 0;
  var heats = [], started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function built() { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] >= 0) n++; return n; }
  function seats() { return 40 + count(0) * 60 + count(1) * 100; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('audience').textContent = audience;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderMovie() {
    $('movieBar').innerHTML = '';
    for (var i = 0; i < MOVIES.length; i++) {
      (function (idx) {
        var m = MOVIES[idx], el = document.createElement('div');
        el.className = 'movie-btn' + (idx === movie ? ' sel' : '');
        el.innerHTML = m.icon + ' ' + m.n + '<small>热度 ' + Math.round(heats[idx]) + ' · ¥' + m.price + '</small>';
        el.addEventListener('click', function () { movie = idx; renderMovie(); renderStatus(); YG.click(); });
        $('movieBar').appendChild(el);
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
    $('priceVal').textContent = PRICES[price].n + ' ×' + PRICES[price].mul.toFixed(1);
    $('demoBtn').classList.toggle('on', demo);
    $('status').innerHTML = '座位 <b>' + seats() + '</b> · 设施 <b>' + built() + '</b> · 今日影片 <b>' + MOVIES[movie].n + '</b> · 累计观众 <b>' + audience + '</b> · 待结算第 <b>' + day + '</b> 天';
  }
  function log(html) {
    var el = $('simLog');
    el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
  }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    heats = MOVIES.map(function (m) { return m.heat; });
    sel = 0; cursor = 0; demo = false; coins = 1600; day = 1; rep = 50; audience = 0; price = 1; movie = 0;
    over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderMovie(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🎬 影院开张，先建影厅并选择今日影片吧。');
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
    var m = MOVIES[movie], cap = seats();
    var event = '', audMul = 1;
    var r = Math.random();
    if (r < .12) { audMul = 1.5; event = '节假日，观众暴增'; }
    else if (r < .24) { audMul = .7; event = '<span class="warn">设备检修，场次减少</span>'; }
    else if (r < .34) { audMul = .8; event = '<span class="warn">对手影院开业分流</span>'; }
    else if (r < .44) { rep += 8; event = '影评好评，口碑提升'; }
    var appeal = heats[movie] * (1 + count(1) * .08 + count(5) * .05 + count(4) * .02) + rep * .3;
    var att = Math.min(cap, Math.max(1, Math.round(appeal * PRICES[price].att * (.75 + Math.random() * .5) * audMul)));
    var ticket = Math.round(att * m.price * PRICES[price].mul);
    var snack = Math.round(att * (count(3) * 3.5 + .4) * (.7 + Math.random() * .6));
    var cost = (count(0) + count(1)) * 25 + (count(2) + count(3) + count(4) + count(5)) * 10;
    var profit = ticket + snack - cost;
    coins += profit;
    var fill = cap > 0 ? att / cap : 0;
    var before = rep;
    rep += fill > .8 ? 3 : fill < .4 ? -3 : 1;
    rep += count(4) * .5;
    rep = Math.max(0, Math.min(100, rep));
    audience += att;
    for (var i = 0; i < MOVIES.length; i++) heats[i] = Math.max(20, heats[i] - 3);
    heats[movie] = Math.min(100, heats[movie] + 6);
    var newFilm = '';
    if (day % 6 === 0) {
      var idx = YG.randInt(MOVIES.length);
      heats[idx] = 95; newFilm = ' · 🎬新片《' + MOVIES[idx].n + '》上映';
    }
    log('第' + day + '天：《' + m.n + '》观众 <b>' + att + '</b>/' + cap + '，票房 ¥' + ticket + '，零食 ¥' + snack + '，支出 ¥' + cost + (event ? ' · ' + event : '') + newFilm + (rep > before ? ' · 口碑+' + Math.round(rep - before) : rep < before ? ' · 口碑' + Math.round(rep - before) : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderMovie(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 12 + audience * 2));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 观众 ' + audience + ' 人 · 口碑 ' + Math.round(rep) + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden');
  }
  function rate(d) {
    if (!started || over) return;
    price = Math.max(0, Math.min(PRICES.length - 1, price + d));
    YG.click(); renderStatus();
  }
  function nextMovie() {
    if (!started || over) return;
    movie = (movie + 1) % MOVIES.length;
    renderMovie(); renderStatus(); YG.click();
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
    else if (e.key === 'm' || e.key === 'M') { nextMovie(); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * 5 + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
