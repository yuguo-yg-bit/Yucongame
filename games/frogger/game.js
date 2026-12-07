(function () {
  'use strict';
  var ID = 'frogger';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('froggerCanvas'), ctx = cv.getContext('2d'), W = 480, H = 540;
  var COLS = 10, ROWS = 10, CW = W / COLS, CH = (H - 40) / ROWS;
  var HOME_Y = 0;

  var LEVELS = [
    { n: '晴日乡间', time: 30, spd: 1.00, weather: 'sun', hazard: 0 },
    { n: '午后车流', time: 30, spd: 1.12, weather: 'sun', hazard: 0 },
    { n: '蛇出没', time: 28, spd: 1.24, weather: 'sun', hazard: 1 },
    { n: '薄雾黄昏', time: 28, spd: 1.36, weather: 'fog', hazard: 1 },
    { n: '水獭领域', time: 26, spd: 1.48, weather: 'sun', hazard: 2 },
    { n: '月夜潜行', time: 26, spd: 1.60, weather: 'night', hazard: 2 },
    { n: '风雨交加', time: 23, spd: 1.72, weather: 'rain', hazard: 2 },
    { n: '暴雨深夜', time: 23, spd: 1.85, weather: 'rain', hazard: 2 },
    { n: '鳄鱼王', time: 20, spd: 1.90, weather: 'night', hazard: 3, boss: true }
  ];
  var SKINS = [
    { i: '🐸', n: '青蛙', cost: 0, body: '#22c55e' },
    { i: '🟡', n: '金蛙', cost: 150, body: '#facc15' },
    { i: '🔵', n: '冰蛙', cost: 300, body: '#7dd3fc' },
    { i: '🔴', n: '火蛙', cost: 500, body: '#f87171' },
    { i: '👑', n: '王蛙', cost: 800, body: '#c084fc' }
  ];
  var ACHS = [
    { k: 'first', i: '🐸', n: '初次归家' }, { k: 'combo5', i: '🔥', n: '连续送达 5' },
    { k: 'lady', i: '♀️', n: '护送母蛙' }, { k: 'fly', i: '🪰', n: '捕食苍蝇' },
    { k: 'boss', i: '🐊', n: '击败鳄鱼王' }, { k: 'nohit', i: '💎', n: '无伤通关一关' },
    { k: 'allstar', i: '⭐', n: '集齐 27 星' }, { k: 'daily3', i: '📅', n: '每日路线 3 次' }
  ];

  var S = {
    lv: 0, score: 0, total: 0, lives: 3, delivered: 0, homes: [], time: 0,
    frog: null, cars: [], logs: [], hazards: [], bonuses: [],
    running: false, over: false, raf: 0, last: 0, combo: 0, deaths: 0,
    coins: 0, flies: 0, shield: 0, boost: 0, shieldActive: false, boostLeft: 0,
    skin: 0, skinsGot: [0], ach: {}, stars: 0, daily: false, maxCombo: 0
  };
  var K = { coins: 'fr_coins', flies: 'fr_flies', skin: 'fr_skin', skins: 'fr_skins', ach: 'fr_ach', stars: 'fr_stars', daily: 'fr_daily' };
  function load(k, d) { try { var v = localStorage.getItem('yuconfin_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_' + k, JSON.stringify(v)); } catch (e) {} }
  function cfg() { return LEVELS[Math.min(S.lv, LEVELS.length - 1)]; }
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 1300);
  }
  function unlock(k, msg) { if (S.ach[k]) return; S.ach[k] = true; save(K.ach, S.ach); toast('🏅 ' + msg); YG.good(); }

  function laneType(r) {
    if (r === HOME_Y) return 'goal';
    if (r >= 1 && r <= 3) return 'river';
    if (r === 4) return 'safe';
    if (r >= 5 && r <= 8) return 'road';
    return 'start';
  }
  function buildLanes() {
    S.cars = []; S.logs = []; S.hazards = []; S.bonuses = [];
    var c = cfg(), spd = c.spd * (S.boostLeft > 0 ? .8 : 1);
    for (var r = 5; r <= 8; r++) {
      var dir = r % 2 === 0 ? 1 : -1, k;
      for (k = 0; k < 2; k++) S.cars.push({ r: r, x: ((k * CW * 5) + (dir < 0 ? CW * 2 : 0)) % W, w: CW * 1.5, dir: dir, v: (45 + r * 5) * spd, truck: k === 0 });
    }
    for (var r2 = 1; r2 <= 3; r2++) {
      var d = r2 % 2 === 0 ? -1 : 1, k2, logW = CW * (c.hazard >= 2 ? 2.2 : 3.0);
      for (k2 = 0; k2 < 3; k2++) S.logs.push({ r: r2, x: (k2 * CW * 3.4) % W, w: logW, dir: d, v: (40 + r2 * 6) * spd });
    }
    if (c.hazard >= 1) S.hazards.push({ type: 'snake', r: 4, x: W * .3, dir: 1, v: 28 * spd, w: CW * 1.2 });
    if (c.hazard >= 2) S.hazards.push({ type: 'otter', r: 2, x: W * .6, dir: -1, v: 55 * spd, w: CW });
    if (c.boss) S.hazards.push({ type: 'croc', r: 0, x: W * .5, dir: 1, v: 70 * spd, w: CW * 1.8 });
    // 奖励：萤火虫、金币、母蛙、苍蝇
    S.bonuses.push({ type: 'firefly', r: 4, c: YG.randInt(COLS), got: false });
    S.bonuses.push({ type: 'coin', r: 4, c: YG.randInt(COLS), got: false });
    if (S.lv >= 2) S.bonuses.push({ type: 'lady', r: 4, c: YG.randInt(COLS), got: false });
    if (S.lv >= 3) S.bonuses.push({ type: 'fly', r: 0, c: YG.randInt(COLS), got: false });
  }
  function resetFrog() {
    S.frog = { c: 4, r: 9, onLog: null };
    S.time = cfg().time; S.combo = 0;
  }
  function setupLevel() {
    var c = cfg();
    S.delivered = 0; S.homes = [false, false, false, false, false];
    S.deaths = 0; S.over = false; S.shieldActive = false; S.boostLeft = 0;
    buildLanes(); resetFrog();
    $('overlay').classList.add('hidden');
    S.running = true; S.last = performance.now();
    hud();
  }

  function hud() { hudNums(); renderSkins(); renderAch(); renderMap(); }
  function hudNums() {
    var c = cfg();
    $('lvNum').textContent = S.daily ? '每日' : (S.lv + 1) + '/9';
    $('delivered').textContent = S.delivered + '/5';
    $('timeLeft').textContent = Math.max(0, Math.ceil(S.time)) + 's';
    $('lives').textContent = S.lives;
    $('best').textContent = YG.best(ID) || '0';
    $('score').textContent = S.score;
    $('coins').textContent = S.coins;
    $('fireflies').textContent = S.flies;
    $('combo').textContent = S.combo;
    $('lvTag').textContent = S.daily ? '📅 每日路线' : ('第 ' + (S.lv + 1) + ' 关 · ' + c.n);
    $('lvTag').className = 'lv-tag' + (c.boss ? ' boss' : '');
    var wt = { sun: '☀️ 晴朗', fog: '🌫️ 薄雾', night: '🌙 夜晚', rain: '🌧️ 暴雨' };
    $('weatherTag').textContent = wt[c.weather];
    $('goalText').textContent = c.boss ? '送满 5 只并避开鳄鱼王' : '送 5 只青蛙回家';
    $('nShield').textContent = S.shield; $('nBoost').textContent = S.boost;
  }
  function renderSkins() {
    var h = '';
    SKINS.forEach(function (s, i) {
      var got = S.skinsGot.indexOf(i) >= 0;
      h += '<div class="skin' + (got ? ' got' : '') + (S.skin === i ? ' on' : '') + '" data-skin="' + i + '" title="' + s.n + (got ? '' : ' · ' + s.cost + '币') + '">' + s.i + '</div>';
    });
    $('skins').innerHTML = h;
  }
  function renderAch() {
    var h = ''; ACHS.forEach(function (a) { h += '<div class="ach' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.n + '">' + a.i + '</div>'; });
    $('achGrid').innerHTML = h;
  }
  function renderMap() {
    var h = '';
    for (var i = 0; i < 9; i++) {
      var cls = 'map-cell' + (i < S.lv ? ' done' : i === S.lv ? ' cur' : '') + (LEVELS[i].boss ? ' boss' : '');
      h += '<div class="' + cls + '" title="第' + (i + 1) + '关 ' + LEVELS[i].n + '">' + (LEVELS[i].boss ? '🐊' : (i + 1)) + '</div>';
    }
    $('map').innerHTML = h;
  }

  /* ===== 移动与碰撞 ===== */
  function move(dc, dr) {
    if (!S.running || S.over) return;
    var nc = Math.max(0, Math.min(COLS - 1, S.frog.c + dc));
    var nr = Math.max(0, Math.min(9, S.frog.r + dr));
    if (nr === S.frog.r && nc === S.frog.c) return;
    S.frog.c = nc; S.frog.r = nr;
    // 前进奖励
    if (dr < 0 && nr < 9) { S.score += 10; }
    YG.tone(340 + nr * 12, .06, 'triangle', .04);
    checkBonuses();
    if (nr === HOME_Y) { deliver(); return; }
    if (laneType(nr) === 'road') {
      var fx = S.frog.c * CW + CW / 2;
      for (var i = 0; i < S.cars.length; i++) {
        var car = S.cars[i];
        if (car.r === nr && fx > car.x && fx < car.x + car.w) { die('🚗 被车撞了'); return; }
      }
    } else if (laneType(nr) === 'river') {
      var onLog = null;
      for (var j = 0; j < S.logs.length; j++) {
        var l = S.logs[j];
        if (l.r === nr && fx > l.x && fx < l.x + l.w) { onLog = l; break; }
      }
      if (!onLog) { die('💧 掉进河里'); return; }
      S.frog.onLog = onLog;
    }
    // 危险物
    for (var h = 0; h < S.hazards.length; h++) {
      var z = S.hazards[h];
      if (z.r === nr && Math.abs((S.frog.c + .5) * CW - (z.x + z.w / 2)) < CW * .7) { die(z.type === 'snake' ? '🐍 被蛇咬了' : z.type === 'otter' ? '🦦 被水獭抓住' : '🐊 被鳄鱼王拦下'); return; }
    }
    hud();
  }
  function checkBonuses() {
    S.bonuses.forEach(function (b) {
      if (b.got || b.r !== S.frog.r || b.c !== S.frog.c) return;
      b.got = true;
      if (b.type === 'firefly') { S.flies++; toast('🍃 萤火虫 +1'); }
      else if (b.type === 'coin') { S.coins += 10; toast('🪙 金币 +10'); }
      else if (b.type === 'lady') { S.score += 200; toast('♀️ 护送母蛙 +200'); unlock('lady', '护送母蛙'); }
      else if (b.type === 'fly') { S.score += 200; toast('🪰 捕食苍蝇 +200'); unlock('fly', '捕食苍蝇'); }
      YG.good(); save(K.coins, S.coins); save(K.flies, S.flies);
    });
  }
  function deliver() {
    var free = -1;
    for (var i = 0; i < 5; i++) if (!S.homes[i]) { free = i; break; }
    if (free < 0) { die('🏠 窝已经满了'); return; }
    if (cfg().boss) {
      var croc = S.hazards.filter(function (z) { return z.type === 'croc'; })[0];
      if (croc && Math.abs((S.frog.c + .5) * CW - (croc.x + croc.w / 2)) < CW * 1.2) { die('🐊 鳄鱼王守着窝口！'); return; }
    }
    S.homes[free] = true; S.delivered++;
    S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    S.score += 50 + Math.ceil(S.time) * 10;
    if (S.combo >= 5) unlock('combo5', '连续送达 5');
    YG.good(); toast('🏠 送达！+' + (50 + Math.ceil(S.time) * 10));
    save(K.coins, S.coins);
    if (S.delivered >= 5) { winLevel(); return; }
    resetFrog(); hud();
  }
  function die(reason) {
    if (S.shieldActive) {
      S.shieldActive = false; S.shield--; toast('🛡 护盾抵消！');
      YG.tone(700, .15, 'sine', .07); resetFrog(); hud(); return;
    }
    S.lives--; S.deaths++; S.combo = 0;
    YG.bad(); toast(reason + ' · 生命 -1');
    save(K.coins, S.coins);
    if (S.lives <= 0) { endGame('生命耗尽'); return; }
    resetFrog(); hud();
  }
  function winLevel() {
    S.running = false; S.over = true;
    var c = cfg(), stars = S.time >= c.time * .5 ? 3 : S.time >= c.time * .25 ? 2 : 1;
    var gain = 40 * stars + S.delivered * 5;
    S.coins += gain; S.stars += stars;
    if (S.deaths === 0) unlock('nohit', '无伤通关一关');
    if (c.boss) unlock('boss', '击败鳄鱼王');
    if (S.stars >= 27) unlock('allstar', '集齐 27 星');
    save(K.coins, S.coins); save(K.stars, S.stars);
    S.score += 500 + Math.ceil(S.time) * 10;
    S.total += S.score;
    var isNew = YG.best(ID, S.total);
    $('ovIcon').textContent = c.boss ? '🐊' : '🏠';
    $('ovTitle').textContent = c.boss ? '鳄鱼王被击败！' : '本关归途完成';
    $('ovText').innerHTML = '<b style="color:var(--gold)">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · 5 只青蛙全部到家<br>+' + gain + ' 金币 · 累计 ' + S.stars + ' 星' + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = S.lv >= 8 ? '完成迁徙' : '下一关';
    $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function endGame(reason) {
    S.running = false; S.over = true; S.started = false;
    var isNew = YG.best(ID, S.total);
    $('ovIcon').textContent = '📦'; $('ovTitle').textContent = '迁徙结束 · ' + reason;
    $('ovText').innerHTML = '抵达关卡 ' + (S.lv + 1) + '/9 · 累计得分 ' + S.total + ' · 最高连送 ' + S.maxCombo + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新出发'; $('overlay').classList.remove('hidden'); hud();
  }

  /* ===== 主循环 ===== */
  function loop(ts) {
    S.raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - S.last) / 1000 || 0); S.last = ts;
    if (S.running) {
      S.time -= dt;
      if (S.time <= 0) { S.time = 0; die('⏰ 时间到'); }
      var i;
      S.cars.forEach(function (c) { c.x += c.dir * c.v * dt; if (c.x > W) c.x = -c.w; if (c.x + c.w < 0) c.x = W; });
      S.logs.forEach(function (l) { l.x += l.dir * l.v * dt; if (l.x > W) l.x = -l.w; if (l.x + l.w < 0) l.x = W; });
      S.hazards.forEach(function (z) { z.x += z.dir * z.v * dt; if (z.x > W) z.x = -z.w; if (z.x + z.w < 0) z.x = W; });
      if (S.frog && S.frog.onLog) {
        var fx = S.frog.c * CW + CW / 2 + S.frog.onLog.dir * S.frog.onLog.v * dt;
        S.frog.c = Math.max(0, Math.min(COLS - 1, fx / CW - .5));
        if (S.frog.c <= 0 || S.frog.c >= COLS - 1) die('🌊 被水流冲走');
      }
      if (S.frog && laneType(S.frog.r) === 'river') {
        var on = null;
        for (i = 0; i < S.logs.length; i++) { var l = S.logs[i]; if (l.r === S.frog.r && S.frog.c * CW + CW / 2 > l.x && S.frog.c * CW + CW / 2 < l.x + l.w) { on = l; break; } }
        if (!on) die('💧 掉进河里'); else S.frog.onLog = on;
      }
      if (S.frog && laneType(S.frog.r) === 'road') {
        for (i = 0; i < S.cars.length; i++) { var car = S.cars[i]; if (car.r === S.frog.r && S.frog.c * CW + CW / 2 > car.x && S.frog.c * CW + CW / 2 < car.x + car.w) { die('🚗 被车撞了'); break; } }
      }
      if (S.frog) {
        for (i = 0; i < S.hazards.length; i++) {
          var z2 = S.hazards[i];
          if (z2.r === S.frog.r && Math.abs((S.frog.c + .5) * CW - (z2.x + z2.w / 2)) < CW * .7) { die(z2.type === 'snake' ? '🐍 被蛇咬了' : z2.type === 'otter' ? '🦦 被水獭抓住' : '🐊 被鳄鱼王拦下'); break; }
        }
      }
      hudNums();
    }
    draw();
  }

  /* ===== 绘制 ===== */
  function draw() {
    var c = cfg(), sky = c.weather === 'night' ? ['#050d1a', '#0a1a2e'] : c.weather === 'rain' ? ['#0a1420', '#132435'] : ['#0d2418', '#123220'];
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 窝
    for (var i = 0; i < 5; i++) {
      var hx = i * (W / 5) + W / 10;
      ctx.fillStyle = S.homes[i] ? '#a3e635' : '#123a1f';
      ctx.beginPath(); ctx.arc(hx, 24, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#04210f'; ctx.beginPath(); ctx.arc(hx, 24, 10, 0, 7); ctx.fill();
      if (S.homes[i]) { ctx.fillStyle = '#22c55e'; ctx.font = '14px sans-serif'; ctx.fillText('🐸', hx - 7, 30); }
    }
    var OY = 40;
    for (var r = 0; r < ROWS; r++) {
      var t = laneType(r), y = OY + r * CH;
      ctx.fillStyle = t === 'river' ? '#0b2d3a' : t === 'road' ? (c.weather === 'rain' ? '#1a1f26' : '#15171c') : t === 'safe' ? '#0d2418' : '#0d2418';
      ctx.fillRect(0, y, W, CH);
      if (t === 'road') {
        ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.setLineDash([14, 14]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, y + CH / 2); ctx.lineTo(W, y + CH / 2); ctx.stroke(); ctx.setLineDash([]);
      }
      if (t === 'river') {
        ctx.strokeStyle = 'rgba(120,200,255,.16)'; ctx.beginPath();
        for (var x = 0; x < W; x += 20) { ctx.moveTo(x, y + 8); ctx.lineTo(x + 8, y + 8); }
        ctx.stroke();
      }
    }
    S.logs.forEach(function (l) {
      ctx.fillStyle = '#7c5c3b'; ctx.fillRect(l.x, OY + l.r * CH + 5, l.w, CH - 10);
      ctx.fillStyle = '#5b4129'; ctx.fillRect(l.x, OY + l.r * CH + 5, l.w, 4);
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.strokeRect(l.x, OY + l.r * CH + 5, l.w, CH - 10);
    });
    S.cars.forEach(function (car) {
      ctx.fillStyle = car.truck ? '#3b82f6' : (car.dir > 0 ? '#f43f5e' : '#f4c95d');
      ctx.fillRect(car.x, OY + car.r * CH + (car.truck ? 3 : 8), car.w, CH - (car.truck ? 6 : 16));
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(car.x + (car.dir > 0 ? car.w - 12 : 6), OY + car.r * CH + 11, 8, 6);
    });
    S.hazards.forEach(function (z) {
      ctx.font = '24px sans-serif'; ctx.fillText(z.type === 'snake' ? '🐍' : z.type === 'otter' ? '🦦' : '🐊', z.x, OY + z.r * CH + CH - 4);
    });
    S.bonuses.forEach(function (b) {
      if (b.got) return;
      var icon = b.type === 'firefly' ? '🍃' : b.type === 'coin' ? '🪙' : b.type === 'lady' ? '♀️' : '🪰';
      ctx.font = '19px sans-serif'; ctx.fillText(icon, b.c * CW + CW / 2 - 9, OY + b.r * CH + CH - 7);
    });
    if (S.frog && S.running) {
      var fx = S.frog.c * CW + CW / 2, fy = OY + S.frog.r * CH + CH / 2;
      if (S.shieldActive) { ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, fy, CW * .55, 0, 7); ctx.stroke(); }
      ctx.font = '28px sans-serif'; ctx.fillText(SKINS[S.skin].i, fx - 14, fy + 10);
    }
    if (c.weather === 'night' || c.weather === 'fog') {
      ctx.fillStyle = c.weather === 'night' ? 'rgba(0,0,0,.28)' : 'rgba(180,200,210,.12)'; ctx.fillRect(0, OY, W, H - OY);
    }
    if (c.weather === 'rain') {
      ctx.strokeStyle = 'rgba(180,220,255,.3)'; ctx.lineWidth = 1;
      for (var d = 0; d < 40; d++) {
        var rx = (d * 71 + Date.now() / 12) % W, ry = (d * 97 + Date.now() / 6) % H;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 12); ctx.stroke();
      }
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif';
    ctx.fillText('第 ' + (S.lv + 1) + ' 关 · 送 ' + S.delivered + '/5 · 剩余 ' + Math.ceil(S.time) + 's', 10, 20);
    if (S.combo > 1) { ctx.fillStyle = '#a3e635'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('连送 ×' + S.combo, W - 110, 20); }
  }

  /* ===== 交互 ===== */
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { move(0, -1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { move(0, 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { move(-1, 0); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { move(1, 0); e.preventDefault(); }
  });
  document.querySelectorAll('[data-dir]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = b.dataset.dir;
      if (d === 'up') move(0, -1); else if (d === 'down') move(0, 1);
      else if (d === 'left') move(-1, 0); else move(1, 0);
    });
  });
  var tsx = 0, tsy = 0;
  cv.addEventListener('touchstart', function (e) { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tsx, dy = e.changedTouches[0].clientY - tsy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0); else move(0, dy > 0 ? 1 : -1);
  }, { passive: true });
  function useItem(kind) {
    if (!S.running || S.over) return;
    if (kind === 'shield') {
      if (S.shield < 1) { toast('没有护盾，去商店买一个'); return; }
      S.shield--; S.shieldActive = true; toast('🛡 护盾已激活'); YG.good(); hud();
    } else if (kind === 'boost') {
      if (S.boost < 1) { toast('没有加速道具'); return; }
      S.boost--; S.boostLeft = 3; toast('⚡ 未来 3 关车速降低'); YG.good(); hud();
    }
  }
  document.querySelectorAll('[data-item]').forEach(function (b) { b.addEventListener('click', function () { useItem(b.dataset.item); }); });
  $('skins').addEventListener('click', function (e) {
    var s = e.target.closest('[data-skin]'); if (!s) return;
    var i = +s.dataset.skin;
    if (S.skinsGot.indexOf(i) >= 0) { S.skin = i; save(K.skin, i); toast('🐸 已换上 ' + SKINS[i].n); YG.click(); hud(); return; }
    if (S.coins < SKINS[i].cost) { toast('金币不足，需要 ' + SKINS[i].cost); YG.bad(); return; }
    S.coins -= SKINS[i].cost; S.skinsGot.push(i); S.skin = i;
    save(K.coins, S.coins); save(K.skins, S.skinsGot); save(K.skin, i);
    toast('🎉 解锁 ' + SKINS[i].n); YG.good(); hud();
  });
  // 商店：用萤火虫换道具（在侧栏金币处点击）
  $('fireflies').addEventListener('click', function () {});
  function buyItems() {
    if (S.flies >= 3 && S.coins >= 30) { S.flies -= 3; S.coins -= 30; S.shield++; toast('🛡 买到护盾'); }
    else if (S.flies >= 5 && S.coins >= 50) { S.flies -= 5; S.coins -= 50; S.boost++; toast('⚡ 买到加速'); }
    else { toast('资源不足：护盾=3叶+30币 / 加速=5叶+50币'); return; }
    save(K.flies, S.flies); save(K.coins, S.coins); YG.good(); hud();
  }
  $('fireflies').parentElement.style.cursor = 'pointer';
  $('fireflies').parentElement.title = '点击用萤火虫购买道具';
  $('fireflies').parentElement.addEventListener('click', buyItems);

  function loadProfile() {
    S.coins = load(K.coins, 0); S.flies = load(K.flies, 0);
    S.skinsGot = load(K.skins, [0]); S.skin = load(K.skin, 0);
    S.ach = load(K.ach, {}); S.stars = load(K.stars, 0);
    if (S.skinsGot.indexOf(S.skin) < 0) S.skin = 0;
  }
  function reset() {
    loadProfile(); S.lv = 0; S.lives = 3; S.total = 0; S.score = 0;
    S.maxCombo = 0; S.daily = false; S.started = true;
    $('overlay').classList.add('hidden'); setupLevel();
  }
  $('startBtn') && $('startBtn').addEventListener('click', reset);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', function () {
    if (S.lives <= 0 || S.lv >= 8) { reset(); return; }
    S.lv++; setupLevel();
  });
  $('dailyBtn').addEventListener('click', function () {
    loadProfile(); S.daily = true; S.lv = 0; S.lives = 3; S.total = 0; S.score = 0;
    S.started = true; $('overlay').classList.add('hidden'); setupLevel();
    toast('📅 今日路线已载入');
  });

  loadProfile();
  S.lv = 0; S.lives = 3; S.score = 0; S.total = 0;
  S.started = true; S.over = false;
  buildLanes(); resetFrog(); hud();
  S.running = true;
  S.raf = requestAnimationFrame(loop);
})();
