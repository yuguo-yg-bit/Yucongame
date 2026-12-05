(function () {
  'use strict';
  var ID = 'bank-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 20;
  var BUILDS = [
    { n: '柜台', icon: '🏦', cost: 300, tag: '吸客' },
    { n: '信贷部', icon: '💳', cost: 500, tag: '放贷' },
    { n: '理财部', icon: '📈', cost: 450, tag: '投资' },
    { n: '金库', icon: '🔐', cost: 350, tag: '风控' },
    { n: '广告牌', icon: '📢', cost: 200, tag: '口碑' },
    { n: 'ATM', icon: '🏧', cost: 250, tag: '便利' }
  ];
  var grid = [], sel = 0, cursor = 0, demo = false;
  var coins = 1200, day = 1, rep = 50, clients = 40, dep = 3, loan = 9;
  var deposits = 0, loans = 0, started = false, over = false;

  function count(i) { var n = 0; for (var k = 0; k < SLOTS; k++) if (grid[k] === i) n++; return n; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('clients').textContent = clients;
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
    $('depVal').textContent = dep + '%'; $('loanVal').textContent = loan + '%';
    $('demoBtn').classList.toggle('on', demo);
    var built = 0; for (var i = 0; i < SLOTS; i++) if (grid[i] >= 0) built++;
    $('status').innerHTML = '存款 <b>¥' + Math.round(deposits) + '</b> · 贷款 <b>¥' + Math.round(loans) + '</b> · 网点 <b>' + built + '</b> · 待结算第 <b>' + day + '</b> 天';
  }
  function log(html) {
    var el = $('simLog');
    el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
  }
  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(-1);
    sel = 0; cursor = 0; demo = false; coins = 1200; day = 1; rep = 50; clients = 40;
    dep = 3; loan = 9; deposits = 0; loans = 0; over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    hud(); renderBuild(); renderGrid(); renderStatus();
  }
  function begin() {
    started = true; over = false;
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    log('🏦 银行开张，先建柜台招揽客户吧。');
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
    var cnt = [], i;
    for (i = 0; i < BUILDS.length; i++) cnt[i] = count(i);
    var built = 0; for (i = 0; i < SLOTS; i++) if (grid[i] >= 0) built++;
    var attract = cnt[0] * 7 + cnt[4] * 6 + cnt[5] * 3 + rep * .12;
    var newClients = Math.max(1, Math.round(attract * (1 + (dep - 3) * .10) * (.7 + Math.random() * .6)));
    clients += newClients;
    deposits = clients * (55 + rep * .18);
    var loanRatio = Math.min(.92, .5 + cnt[1] * .12) * Math.max(.2, 1 - (loan - 9) * .055);
    loans = deposits * loanRatio;
    var interestIn = loans * loan / 100;
    var interestOut = deposits * dep / 100;
    var investIn = cnt[2] * 130 + Math.max(0, coins) * .006;
    var cost = built * 20;
    var badRate = Math.max(.008, .028 - cnt[3] * .006 + (loan - 9) * .0025);
    var badLoss = loans * badRate * (.6 + Math.random() * .8);
    var event = '', mul = 1, r = Math.random();
    if (r < .10) { mul = .78; event = '经济低迷，贷款收益下降'; }
    else if (r < .20) { clients += Math.round(clients * .18); event = '政策利好，新客户涌入'; }
    else if (r < .28) { deposits *= .9; rep -= 6; event = '<span class="warn">发生挤兑，存款流出</span>'; }
    else if (r < .36) { rep += 8; event = '媒体好评，声誉提升'; }
    var profit = interestIn * mul + investIn - interestOut - cost - badLoss;
    coins += profit;
    rep = Math.max(0, Math.min(100, rep + (profit > 0 ? 1 : -2) + cnt[4] * .4));
    log('第' + day + '天：新增客户 <b>' + newClients + '</b>，利息 <b>¥' + Math.round(interestIn * mul) + '</b>，投资 ¥' + Math.round(investIn) + '，支出 ¥' + Math.round(interestOut + cost + badLoss) + (event ? ' · ' + event : ''));
    day++;
    if (profit < 0) YG.bad(); else YG.good();
    hud(); renderBuild(); renderStatus();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 10 + clients * 2));
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '30 天营业结束';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 客户 ' + clients + ' · 口碑 ' + Math.round(rep) + ' · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden');
  }
  function rate(which, d) {
    if (!started || over) return;
    if (which === 'dep') dep = Math.max(1, Math.min(9, dep + d));
    else loan = Math.max(3, Math.min(18, loan + d));
    YG.click(); renderStatus();
  }
  $('depDown').addEventListener('click', function () { rate('dep', -1); });
  $('depUp').addEventListener('click', function () { rate('dep', 1); });
  $('loanDown').addEventListener('click', function () { rate('loan', -1); });
  $('loanUp').addEventListener('click', function () { rate('loan', 1); });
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
    else if (e.key === 'q' || e.key === 'Q') { rate('dep', -1); return; }
    else if (e.key === 'w' || e.key === 'W') { rate('dep', 1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate('loan', -1); return; }
    else if (e.key === 't' || e.key === 'T') { rate('loan', 1); return; }
    else if (e.key === 'x' || e.key === 'X') { demo = !demo; renderBuild(); renderStatus(); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * 5 + c; e.preventDefault(); renderGrid();
  });
  reset();
})();
