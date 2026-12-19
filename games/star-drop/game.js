/* 玉国游戏 · 流星接接接：星港速递 · 流星货运站
 * 12航线 / 订单系统 / 货舱容量 / 按需接货 / 交付结算 / 4种天气 / 连击小费 / 货运站升级 / 黑洞风暴BOSS */
(function () {
  'use strict';
  var ID = 'star-drop';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_sd_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_sd_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    credits: jload('credits', 0), gear: jload('gear', { hold: 0, magnet: 0, slow: 0, shield: 0 }),
    stars: jload('stars', {}), ach: jload('ach', {}), cleared: jload('cleared', 0), best: jload('best', 0)
  };
  function saveP() { jsave('credits', P.credits); jsave('gear', P.gear); jsave('stars', P.stars); jsave('ach', P.ach); jsave('cleared', P.cleared); jsave('best', P.best); }
  var ACH = [
    { k: 'ontime', n: '全部订单准时' }, { k: 'combo', n: '连击小费 x3' },
    { k: 'fullhold', n: '满级货舱' }, { k: 'blackhole', n: '完成黑洞风暴' }
  ];
  function ach(k, n) { if (P.ach[k]) return; P.ach[k] = 1; saveP(); banner('🏅 ' + n); YG.note(7); }

  var GEARS = [
    { key: 'hold', n: '货舱扩容', desc: '容量 +4 格', costs: [0, 150, 400, 800, 1400], icons: ['12格', '16格', '20格', '24格', '28格'] },
    { key: 'magnet', n: '磁吸范围', desc: '接货判定 +15%', costs: [0, 120, 340, 700], icons: ['标准', '+15%', '+30%', '+45%'] },
    { key: 'slow', n: '减速力场', desc: '下落速度 -12%', costs: [0, 140, 380, 760], icons: ['标准', '-12%', '-24%', '-36%'] },
    { key: 'shield', n: '护盾', desc: '每航线免疫 1 次炸弹', costs: [0, 260, 620], icons: ['无', '1 次', '2 次'] }
  ];
  var GOODS = {
    star: { n: '星光石', val: 15, color: '#fde047', icon: '⭐' },
    dust: { n: '月尘', val: 22, color: '#c4b5fd', icon: '🌙' },
    iron: { n: '陨铁', val: 30, color: '#94a3b8', icon: '🪨' },
    core: { n: '能量核', val: 45, color: '#22d3ee', icon: '💠' }
  };
  var LEVELS = [
    { n: '近地航线', dur: 45, goal: 300, kinds: ['star'], orderN: 1, weather: 'clear', speed: 1 },
    { n: '月光航道', dur: 45, goal: 480, kinds: ['star', 'dust'], orderN: 1, weather: 'clear', speed: 1.05 },
    { n: '碎石带', dur: 45, goal: 650, kinds: ['star', 'dust'], orderN: 2, weather: 'clear', speed: 1.1 },
    { n: '陨石雨', dur: 45, goal: 850, kinds: ['star', 'dust', 'iron'], orderN: 2, weather: 'meteor', speed: 1.15 },
    { n: '电离层', dur: 45, goal: 1050, kinds: ['dust', 'iron'], orderN: 2, weather: 'meteor', speed: 1.2 },
    { n: '磁暴区', dur: 42, goal: 1300, kinds: ['star', 'dust', 'iron'], orderN: 2, weather: 'storm', speed: 1.25 },
    { n: '引力井', dur: 42, goal: 1550, kinds: ['dust', 'iron', 'core'], orderN: 3, weather: 'storm', speed: 1.3 },
    { n: '星尘高速', dur: 42, goal: 1850, kinds: ['star', 'iron', 'core'], orderN: 3, weather: 'storm', speed: 1.35 },
    { n: '紊乱星域', dur: 40, goal: 2200, kinds: ['star', 'dust', 'iron', 'core'], orderN: 3, weather: 'turbulence', speed: 1.4 },
    { n: '深空航道', dur: 40, goal: 2600, kinds: ['dust', 'iron', 'core'], orderN: 3, weather: 'turbulence', speed: 1.45 },
    { n: '虫洞边缘', dur: 40, goal: 3000, kinds: ['star', 'dust', 'iron', 'core'], orderN: 3, weather: 'turbulence', speed: 1.5 },
    { n: '黑洞风暴', dur: 0, goal: 0, kinds: ['core'], orderN: 0, weather: 'blackhole', speed: 1.6, boss: true, need: 40 }
  ];

  var S = {
    level: 0, score: 0, levelScore: 0, credits: 0, timeLeft: 0, running: false, last: 0, raf: 0,
    basketX: 400, targetX: null, items: [], hold: [], holdCap: 12, combo: 0, maxCombo: 0,
    lives: 3, shield: 0, orders: [], spawnT: 0, left: false, right: false, wave: 0, ovAction: null
  };
  var bannerTimer = 0;
  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { el.classList.remove('show'); }, 1300); }
  function floatText(x, y, txt, color) { S.floats.push({ x: x, y: y, txt: txt, color: color, life: 0.9 }); }
  S.floats = [];
  function comboMul() { return 1 + Math.min(2, Math.floor(S.combo / 3) * 0.2); }
  function holdCap() { return 12 + P.gear.hold * 4; }
  function catchW() { return 100 * (1 + P.gear.magnet * 0.15); }
  function fallMul() { return (1 - P.gear.slow * 0.12); }

  function makeOrders(L) {
    var orders = [];
    if (L.boss) return orders;
    for (var i = 0; i < L.orderN; i++) {
      var kind = L.kinds[YG.randInt(L.kinds.length)];
      orders.push({ kind: kind, need: 4 + YG.randInt(4), got: 0, time: 26, maxTime: 26, done: false });
    }
    return orders;
  }
  function renderOrders() {
    var html = '';
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i], g = GOODS[o.kind];
      html += '<div class="order ' + (o.done ? 'done' : '') + '"><span>' + g.icon + ' ' + g.n + ' <b>' + o.got + '/' + o.need + '</b></span>' +
        '<span>⏱' + Math.max(0, Math.ceil(o.time)) + 's</span></div>';
    }
    if (S.orders.length === 0) html = '<div class="order muted">BOSS：接能量核填满虫洞</div>';
    $('orderList').innerHTML = html;
  }
  function renderShop() {
    var html = '';
    for (var i = 0; i < GEARS.length; i++) {
      var g = GEARS[i], lv = P.gear[g.key], cost = g.costs[lv + 1], max = lv >= g.costs.length - 1;
      html += '<button class="shop" data-gear="' + g.key + '" ' + (max || P.credits < cost ? 'disabled' : '') + '>' +
        '<span>' + g.icons[lv] + ' · ' + g.n + '<br><small class="muted">' + g.desc + '</small></span><b>' + (max ? '满级' : '💰' + cost) + '</b></button>';
    }
    $('shopList').innerHTML = html;
  }
  function hud() {
    $('score').textContent = S.score; $('combo').textContent = 'x' + comboMul().toFixed(1);
    $('credits').textContent = P.credits; $('lives').textContent = '❤'.repeat(Math.max(0, S.lives));
    $('hold').textContent = S.hold.length + '/' + S.holdCap;
    $('best').textContent = Math.max(YG.best(ID + '_best') || 0, P.best);
    var L = LEVELS[S.level];
    $('lvTag').textContent = '第 ' + (S.level + 1) + ' 航线 · ' + L.n + (L.boss ? ' · BOSS' : '');
    $('lvTag').classList.toggle('boss', !!L.boss);
    renderOrders(); renderShop();
  }

  function spawn(L) {
    var bad = Math.random() < (L.boss ? 0.3 : 0.18);
    var kind = null, type = 'good';
    if (bad) type = Math.random() < 0.6 ? 'bomb' : 'trash';
    else { if (L.boss) kind = 'core'; else kind = L.kinds[YG.randInt(L.kinds.length)]; }
    var vx = 0;
    if (L.weather === 'turbulence') vx = (Math.random() - 0.5) * 120;
    S.items.push({ x: 50 + Math.random() * (W - 100), y: -30, vy: (150 + S.level * 8) * fallMul(), vx: vx, type: type, kind: kind, rot: Math.random() * 6 });
  }

  function deliver(manual) {
    if (!S.running) return;
    var earned = 0, delivered = 0, allOnTime = true, junk = 0;
    var counts = {};
    for (var i = 0; i < S.hold.length; i++) counts[S.hold[i]] = (counts[S.hold[i]] || 0) + 1;
    for (var j = 0; j < S.orders.length; j++) {
      var o = S.orders[j], take = Math.min(o.need - o.got, counts[o.kind] || 0);
      if (take > 0) {
        o.got += take; counts[o.kind] -= take; delivered += take;
        var sub = take * GOODS[o.kind].val;
        if (o.time > 0) sub = Math.round(sub * 1.3); else allOnTime = false;
        earned += sub;
        if (o.got >= o.need && !o.done) { o.done = true; }
      }
      if (o.got < o.need) allOnTime = false;
    }
    for (var k in counts) if (counts[k] > 0) junk += counts[k];
    earned = Math.round(earned * comboMul());
    earned -= junk * 5; if (earned < 0) earned = 0;
    S.hold = []; S.score += earned; S.levelScore += earned; S.credits += earned;
    if (delivered > 0) { floatText(W / 2, H / 2, '交付 +' + earned + ' 💰', '#fde047'); YG.good(); }
    else { floatText(W / 2, H / 2, '空舱交付', '#94a3b8'); }
    if (allOnTime && delivered > 0) { ach('ontime', ACH[0].n); }
    S.combo = 0;
    var allDone = S.orders.length > 0; for (var m = 0; m < S.orders.length; m++) if (!S.orders[m].done) allDone = false;
    if (allDone && !LEVELS[S.level].boss) { S.score += 200; banner('✅ 全部订单完成 · 奖励 +200'); S.orders = makeOrders(LEVELS[S.level]); }
    hud();
  }

  function onCatch(it) {
    if (it.type === 'bomb') {
      if (S.shield > 0) { S.shield--; banner('🛡 护盾抵消炸弹'); YG.click(); }
      else { S.lives--; S.combo = 0; S.score = Math.max(0, S.score - 30); floatText(it.x, it.y, '💣 -30', '#f87171'); YG.bad(); }
      if (S.lives <= 0) endLevel(false);
    } else if (it.type === 'trash') {
      if (S.hold.length < S.holdCap) { S.hold.push('junk'); floatText(it.x, it.y, '垃圾占舱', '#94a3b8'); }
    } else {
      if (S.hold.length < S.holdCap) {
        S.hold.push(it.kind); S.combo++;
        if (S.combo > S.maxCombo) S.maxCombo = S.combo;
        if (comboMul() >= 3) ach('combo', ACH[1].n);
        floatText(it.x, it.y, GOODS[it.kind].icon + ' +' + GOODS[it.kind].val, GOODS[it.kind].color);
        YG.note(YG.randInt(8));
      } else { floatText(it.x, it.y, '货舱已满!', '#f87171'); YG.bad(); }
    }
    hud();
  }

  function startLevel(lv) {
    S.level = lv; if (lv === 0) S.score = 0;
    var L = LEVELS[lv];
    S.levelScore = 0; S.credits = 0; S.timeLeft = L.dur; S.basketX = 400; S.targetX = null;
    S.items = []; S.hold = []; S.holdCap = holdCap(); S.combo = 0; S.maxCombo = 0;
    S.lives = 3; S.shield = P.gear.shield; S.spawnT = 0; S.wave = 0; S.floats = [];
    S.orders = makeOrders(L); S.running = true;
    $('overlay').classList.add('hidden'); banner(L.boss ? '🕳 黑洞风暴 · 接 40 颗能量核' : ('第 ' + (lv + 1) + ' 航线 · ' + L.n));
    hud(); cancelAnimationFrame(S.raf); S.last = performance.now(); S.raf = requestAnimationFrame(tick);
  }
  function restart() { S.score = 0; startLevel(S.level); }
  function endLevel(pass) {
    if (!S.running) return; S.running = false; cancelAnimationFrame(S.raf);
    var L = LEVELS[S.level], bossWin = L.boss && S.wave >= L.need;
    var ok = L.boss ? bossWin : (pass && S.levelScore >= L.goal);
    var isNew = S.score > (YG.best(ID + '_best') || 0); YG.best(ID + '_best', S.score);
    if (S.score > P.best) { P.best = S.score; }
    var stars = 0;
    if (ok) {
      var r = L.boss ? 1.5 : S.levelScore / L.goal; stars = r >= 1.5 ? 3 : (r >= 1 ? 2 : 1);
      var prev = P.stars[S.level] || 0; if (stars > prev) P.stars[S.level] = stars;
      P.credits += 50 * stars + S.level * 15;
      if (S.level + 1 > P.cleared && S.level < LEVELS.length - 1) P.cleared = S.level + 1;
      if (P.gear.hold >= GEARS[0].costs.length - 1) ach('fullhold', ACH[2].n);
      if (L.boss) ach('blackhole', ACH[3].n);
      saveP();
    }
    $('ovTitle').textContent = ok ? (L.boss ? '🌌 黑洞风暴完成！' : '✅ 航线交付完成') : '❌ 航线失败';
    $('ovText').innerHTML = (ok ? ('星级 <b>' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · ') : '') +
      '本航线运费 <b>' + S.levelScore + '</b> · 累计 <b>' + S.score + '</b> · 最高连击 x' + S.maxCombo + (isNew ? ' · 🎉新纪录' : '') +
      (L.boss ? ('<br><small class="muted">虫洞能量 ' + S.wave + '/' + L.need + '</small>') : '') +
      '<br><small class="muted">金库 ' + P.credits + ' 💰</small>';
    if (ok && S.level < LEVELS.length - 1) { S.ovAction = function () { startLevel(S.level + 1); }; $('ovAgain').textContent = '下一航线 →'; }
    else if (ok && L.boss) { S.ovAction = function () { S.score = 0; startLevel(0); }; $('ovAgain').textContent = '再跑一轮'; }
    else { S.ovAction = function () { startLevel(S.level); }; $('ovAgain').textContent = '重试航线'; }
    $('overlay').classList.remove('hidden');
    if (ok) { YG.good(); setTimeout(function () { YG.note(6); }, 140); }
    saveP(); hud();
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - S.last) / 1000); S.last = now;
    var L = LEVELS[S.level];
    if (S.targetX != null) S.basketX += (S.targetX - S.basketX) * Math.min(1, dt * 10);
    else { if (S.left) S.basketX -= 430 * dt; if (S.right) S.basketX += 430 * dt; }
    if (L.weather === 'storm' && Math.sin(S.spawnT * 3) > 0.5) S.basketX += 30 * dt;
    S.basketX = Math.max(catchW() / 2, Math.min(W - catchW() / 2, S.basketX));

    S.spawnT += dt;
    var interval = Math.max(0.38, 0.95 - S.level * 0.03);
    if (S.spawnT >= interval) { S.spawnT = 0; spawn(L); if (L.weather === 'meteor' && Math.random() < 0.3) spawn(L); }

    var cw = catchW();
    for (var i = S.items.length - 1; i >= 0; i--) {
      var it = S.items[i]; it.y += it.vy * dt; it.x += it.vx * dt; it.rot += dt * 3;
      if (it.x < 20 || it.x > W - 20) it.vx *= -1;
      if (it.y >= H - 46 && it.y <= H - 12 && Math.abs(it.x - S.basketX) < cw / 2) {
        if (L.boss && it.kind === 'core' && it.type === 'good') { S.wave++; if (S.wave >= L.need) { S.levelScore += 3000; floatText(it.x, it.y, '虫洞充能 +1', '#22d3ee'); } }
        onCatch(it); S.items.splice(i, 1);
      } else if (it.y > H + 20) S.items.splice(i, 1);
    }
    for (var f = S.floats.length - 1; f >= 0; f--) { S.floats[f].life -= dt; if (S.floats[f].life <= 0) S.floats.splice(f, 1); }
    for (var o = 0; o < S.orders.length; o++) if (!S.orders[o].done) { S.orders[o].time -= dt; if (S.orders[o].time <= 0) { S.orders[o].time = S.orders[o].maxTime; if (S.orders[o].got < S.orders[o].need) { S.combo = 0; floatText(W / 2, 120, '订单超时!', '#f87171'); YG.bad(); } S.orders[o].got = 0; } }

    if (L.boss) { if (S.wave >= L.need) { endLevel(true); return; } if (S.lives <= 0) { endLevel(false); return; } }
    else { S.timeLeft -= dt; if (S.timeLeft <= 0) { endLevel(S.levelScore >= L.goal); return; } }
    if (S.level % 5 === 0 && S.level > 0) renderOrders();
    draw(); S.raf = requestAnimationFrame(tick);
  }

  function draw() {
    c.fillStyle = '#08131f'; c.fillRect(0, 0, W, H);
    // 星空
    c.fillStyle = 'rgba(255,255,255,.25)';
    for (var s = 0; s < 40; s++) { var sx = (s * 137.5 % W), sy = (s * 83.3 % H); c.fillRect(sx, sy, 1.5, 1.5); }
    var L = LEVELS[S.level];
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#8fb0c8'; c.font = '13px sans-serif';
    c.fillText(L.boss ? ('🕳 虫洞能量 ' + S.wave + '/' + L.need) : ('运费 ' + S.levelScore + '/' + L.goal + ' · ⏱' + Math.ceil(S.timeLeft) + 's'), W / 2, 24);
    // 深海货舱条
    var bw = 200, bx = W - bw - 16;
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(bx, 14, bw, 10);
    c.fillStyle = S.hold.length >= S.holdCap ? '#f87171' : '#a3e635'; c.fillRect(bx, 14, bw * S.hold.length / S.holdCap, 10);
    c.fillStyle = '#8fb0c8'; c.font = '11px sans-serif'; c.fillText('货舱 ' + S.hold.length + '/' + S.holdCap, bx + bw / 2, 36);
    // 货物
    for (var i = 0; i < S.items.length; i++) {
      var it = S.items[i]; c.save(); c.translate(it.x, it.y); c.rotate(it.rot);
      if (it.type === 'bomb') c.fillText('💣', 0, 0);
      else if (it.type === 'trash') c.fillText('🗑', 0, 0);
      else { var g = GOODS[it.kind]; c.shadowColor = g.color; c.shadowBlur = 14; c.font = '26px sans-serif'; c.fillText(g.icon, 0, 0); }
      c.restore();
    }
    // 篮子（接货车）
    c.fillStyle = L.weather === 'blackhole' ? '#22d3ee' : '#a3e635';
    c.fillRect(S.basketX - catchW() / 2, H - 42, catchW(), 16);
    c.fillStyle = '#04150d'; c.font = '12px sans-serif'; c.fillText('磁吸接货车', S.basketX, H - 34);
    if (S.shield > 0) { c.strokeStyle = '#7dd3fc'; c.lineWidth = 2; c.beginPath(); c.arc(S.basketX, H - 34, catchW() / 2 + 8, 0, Math.PI * 2); c.stroke(); }
    // 黑洞
    if (L.boss) { c.fillStyle = 'rgba(34,211,238,.12)'; c.beginPath(); c.arc(W / 2, 120, 60, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#22d3ee'; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, 120, 60, 0, Math.PI * 2); c.stroke(); }
    // 飘字
    for (var f = 0; f < S.floats.length; f++) { var fl = S.floats[f]; c.globalAlpha = Math.min(1, fl.life); c.fillStyle = fl.color; c.font = 'bold 17px sans-serif'; c.fillText(fl.txt, fl.x, fl.y - (0.9 - fl.life) * 36); c.globalAlpha = 1; }
    if (S.combo >= 3) { c.fillStyle = '#fbbf24'; c.font = 'bold 18px sans-serif'; c.fillText('🔥 连击小费 x' + comboMul().toFixed(1), W / 2, H - 58); }
  }

  function ptr(e) { var r = cv.getBoundingClientRect(); return (e.clientX - r.left) * (W / r.width); }
  cv.addEventListener('pointerdown', function (e) { if (!S.running) return; S.targetX = ptr(e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (e.buttons && S.running) S.targetX = ptr(e); });
  window.addEventListener('pointerup', function () { S.targetX = null; });
  window.addEventListener('keydown', function (e) { var k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') { S.left = true; S.targetX = null; e.preventDefault(); } else if (k === 'arrowright' || k === 'd') { S.right = true; S.targetX = null; e.preventDefault(); } else if (k === ' ' || k === 'enter') { deliver(true); e.preventDefault(); } });
  window.addEventListener('keyup', function (e) { var k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') S.left = false; else if (k === 'arrowright' || k === 'd') S.right = false; });
  $('deliverBtn').addEventListener('click', function () { YG.click(); deliver(true); });
  $('shopList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gear]'); if (!b) return; var key = b.getAttribute('data-gear'), g = null;
    for (var i = 0; i < GEARS.length; i++) if (GEARS[i].key === key) g = GEARS[i];
    if (!g) return; var lv = P.gear[key], cost = g.costs[lv + 1];
    if (lv >= g.costs.length - 1 || P.credits < cost) return;
    P.credits -= cost; P.gear[key] = lv + 1; saveP(); YG.note(5); banner('⬆ ' + g.icons[P.gear[key]]); hud();
  });
  $('levelList').addEventListener('click', function (e) { var b = e.target.closest('[data-lv]'); if (!b || b.disabled) return; YG.click(); S.score = 0; startLevel(Number(b.getAttribute('data-lv'))); });
  $('newBtn').addEventListener('click', function () { YG.click(); restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); if (S.ovAction) S.ovAction(); });

  function renderLevels() { var html = ''; for (var i = 0; i < LEVELS.length; i++) { var un = i <= P.cleared, st = P.stars[i] || 0; html += '<button class="lv" data-lv="' + i + '" ' + (un ? '' : 'disabled') + '><span>' + (i + 1) + '. ' + LEVELS[i].n + (LEVELS[i].boss ? ' 🕳' : '') + '</span><b>' + (un ? (st ? '★'.repeat(st) : '—') : '🔒') + '</b></button>'; } $('levelList').innerHTML = html; }
  S.ovAction = function () { S.score = 0; startLevel(0); };
  renderLevels(); hud(); draw();
})();
