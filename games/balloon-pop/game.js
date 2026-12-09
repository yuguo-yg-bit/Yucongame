/* 玉国游戏 · 气球爆破：云端信使
 * 12 段航线 / 订单收集 / 风力漂移 / 雷暴与补给 / 装备升级 / 风筝王 BOSS */
(function () {
  'use strict';
  var ID = 'balloon-pop';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('balloonCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520;
  var KEY = ID + '_meta';
  var meta = (function () {
    var m = { level: 1, stars: {}, up: { balloon: 0, shield: 0, magnet: 0, freeze: 0 }, ach: {}, total: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.up = p.up || m.up; m.ach = p.ach || {}; m.total = p.total || 0; } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }
  var CLR = [
    { k: 'r', n: '红', c: '#f43f5e' }, { k: 'g', n: '绿', c: '#22c55e' },
    { k: 'b', n: '蓝', c: '#3b82f6' }, { k: 'y', n: '黄', c: '#eab308' }
  ];
  var CHAPTER = ['晨雾航道', '金麦谷', '雷暴海峡', '风之塔'];
  var ACH = [
    { k: 'first', n: '首封信', d: '完成第一段航线' }, { k: 'combo20', n: '空中舞者', d: '连击达到 20' },
    { k: 'star24', n: '完美信使', d: '累计 24 颗星' }, { k: 'boss', n: '逐风者', d: '击败风筝王' },
    { k: 'noHit', n: '毫发无伤', d: '满信誉完成一关' }, { k: 'all', n: '御前信使', d: '完成全部 12 段航线' }
  ];
  var UP = [
    { k: 'balloon', n: '大球囊', ic: '🎈', max: 5, cost: function (l) { return 180 + l * 130; } },
    { k: 'shield', n: '护盾', ic: '🛡️', max: 2, cost: function (l) { return 320 + l * 260; } },
    { k: 'magnet', n: '磁吸', ic: '🧲', max: 2, cost: function (l) { return 400 + l * 300; } },
    { k: 'freeze', n: '时停', ic: '⏳', max: 2, cost: function (l) { return 520 + l * 380; } }
  ];
  var S = null, running = false, raf = 0, last = 0, spawnT = 0, windT = 0, fxT = 0, magT = 0, stormT = 0, toastT = 0, wave = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }
  function hud() {
    $('score').textContent = Math.round(S.score);
    $('time').textContent = Math.max(0, Math.ceil(S.time));
    $('extra').textContent = '❤' + Math.round(S.rep) + ' ⚡' + Math.round(S.energy);
    $('best').textContent = YG.best(ID) || '--';
  }
  function cfg() {
    var lv = S.level;
    return {
      dur: Math.min(65, 45 + lv * 2) + meta.up.balloon * 3,
      spawn: Math.max(340, 750 - lv * 35),
      storm: lv < 3 ? 0 : Math.min(.16, .04 + lv * .012),
      express: lv < 5 ? 0 : Math.min(.16, .08 + lv * .008),
      supply: .07,
      wind: lv === 12 ? 55 : 12 + lv * 2.6,
      orderNeed: Math.min(26, 7 + lv * 1.8)
    };
  }
  function buildOrders() {
    var c = cfg(), n = S.level <= 2 ? 1 : S.level <= 8 ? 2 : 3;
    S.orders = [];
    for (var i = 0; i < n; i++) {
      var k = CLR[YG.randInt(4)].k;
      S.orders.push({ k: k, need: Math.round(c.orderNeed * (i === 0 ? 1 : .7)), got: 0 });
    }
    if (S.level === 12) S.orders.push({ k: 'gold', need: 30, got: 0, boss: true });
    S.active = 0;
  }
  function newRun() {
    var c = cfg();
    S.time = c.dur; S.score = 0; S.rep = 100; S.energy = 100; S.combo = 0; S.maxCombo = 0;
    S.balls = []; S.pops = []; S.wind = (Math.random() * 2 - 1) * c.wind; S.windT = 8;
    S.items = { shield: meta.up.shield, magnet: meta.up.magnet, freeze: meta.up.freeze };
    S.freezeUntil = 0; S.magnetUntil = 0; S.hit = 0; S.delivered = 0;
    S.wave = 0; stormT = 12; magT = 0; spawnT = 500;
    buildOrders(); renderOrders(); hud();
  }
  function fullScore() { return Math.round(meta.total + S.score); }
  function startLevel(lv) {
    S = { level: lv };
    newRun(); running = true;
    $('overlay').classList.add('hidden'); $('garage').classList.add('hidden');
    $('items').classList.remove('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    toast('🎈 ' + S.level + ' 段航线 · ' + CHAPTER[Math.min(3, Math.floor((lv - 1) / 3))] + '　出发！');
  }
  function openGarage() {
    running = false; cancelAnimationFrame(raf);
    $('garage').classList.remove('hidden'); $('items').classList.add('hidden');
    var lv = Math.min(12, meta.level);
    $('lvInfo').innerHTML = '第 <b>' + lv + '</b> / 12 段航线 · ' + CHAPTER[Math.min(3, Math.floor((lv - 1) / 3))] +
      '<br>' + (lv === 12 ? '👑 最终决战：风筝王' : '目标：在时限内完成全部订单') +
      '<br><small>累计得分 ' + meta.total + ' · 星级 ' + starSum() + '/36</small>';
    $('upList').innerHTML = UP.map(function (u) {
      var l = meta.up[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' Lv' + l +
        '<small>' + (l >= u.max ? '满级' : '¥' + c) + '</small></button>';
    }).join('');
    $('lvMap').innerHTML = STARS();
    draw(); hud0();
  }
  function hud0() { $('score').textContent = meta.total; $('time').textContent = '--'; $('extra').textContent = '🎈' + meta.level; $('best').textContent = YG.best(ID) || '--'; }
  function STAR() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (meta.stars[i] ? 'on' : i === meta.level ? 'now' : '') + '">' + (meta.stars[i] || i) + '</span>'; return s; }
  function STARS() { return STAR(); }
  function starSum() { var n = 0; for (var k in meta.stars) n += meta.stars[k]; return n; }
  function buy(k) {
    var u = UP.filter(function (x) { return x.k === k; })[0], l = meta.up[k], c = u.cost(l);
    if (l >= u.max) return;
    if (meta.total < c) { toast('金币不足，需要 ' + c); YG.bad(); return; }
    meta.total -= c; meta.up[k]++; save(); YG.good(); toast(u.n + ' 升到 Lv' + meta.up[k]); openGarage();
  }
  function showOverlay(title, text, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }
  function end(win, reason) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var stars = win ? (S.rep >= 80 && S.energy >= 40 ? 3 : S.rep >= 60 ? 2 : 1) : 0;
    if (win) {
      S.score += Math.round(S.time * 8 + S.rep * 3);
      if (!meta.stars[S.level] || meta.stars[S.level] < stars) meta.stars[S.level] = stars;
      if (S.level >= meta.level && meta.level < 12) meta.level = Math.min(12, S.level + 1);
      if (S.level === 12) ach('boss');
      if (S.level === 12) ach('all');
      ach('first');
      if (starSum() >= 24) ach('star24');
      if (S.hit === 0) ach('noHit');
    }
    meta.total += Math.max(0, Math.round(S.score));
    var sc = fullScore(); YG.best(ID, sc); save();
    var next = win && S.level < 12;
    showOverlay(win ? (stars === 3 ? '🌟 完美送达！' : '✅ 订单完成') : '💥 航线失败',
      (reason || '') + '<br>第 ' + S.level + ' 段 · 得分 ' + Math.round(S.score) + ' · 信誉 ' + Math.round(S.rep) +
      ' · 连击最高 ' + S.maxCombo + (win ? '<br>获得 ' + stars + ' ★　金币总计 ' + meta.total : ''),
      next ? '前往下一段' : win && S.level === 12 ? '完成旅程' : '重飞本段',
      next ? function () { $('overlay').classList.add('hidden'); startLevel(S.level + 1); } :
        win && S.level === 12 ? function () { $('overlay').classList.add('hidden'); openGarage(); } :
          function () { $('overlay').classList.add('hidden'); startLevel(S.level); },
      '回到航线图', function () { $('overlay').classList.add('hidden'); openGarage(); });
    YG[win ? 'good' : 'bad'](); hud();
  }
  function renderOrders() {
    $('orders').innerHTML = S.orders.map(function (o, i) {
      var col = o.k === 'gold' ? '#facc15' : CLR.filter(function (x) { return x.k === o.k; })[0].c;
      var nm = o.k === 'gold' ? '金急件' : CLR.filter(function (x) { return x.k === o.k; })[0].n + '信';
      return '<button class="ord' + (i === S.active ? ' on' : '') + '" data-i="' + i + '">' +
        '<i style="background:' + col + '"></i><b>' + nm + '</b><span>' + o.got + '/' + o.need + '</span>' +
        '<em style="width:' + Math.min(100, o.got / o.need * 100) + '%"></em></button>';
    }).join('');
    $('combo').textContent = '连击 ×' + comboMul().toFixed(2);
  }
  function comboMul() { return Math.min(2.5, 1 + Math.floor(S.combo / 5) * .25); }
  function use(k) {
    if (!running || !S.items[k]) { toast('道具已用完'); return; }
    S.items[k]--; YG.good();
    if (k === 'shield') { toast('🛡️ 护盾开启：抵挡下一次雷暴'); S.shieldOn = true; }
    if (k === 'freeze') { S.freezeUntil = performance.now() + 3000; toast('⏳ 时间冻结 3 秒'); }
    if (k === 'magnet') { S.magnetUntil = performance.now() + 4000; toast('🧲 磁吸开启 4 秒'); }
    renderItems();
  }
  function renderItems() {
    $('items').innerHTML = ['shield', 'magnet', 'freeze'].map(function (k, i) {
      var d = { shield: ['🛡️', '护盾'], magnet: ['🧲', '磁吸'], freeze: ['⏳', '时停'] }[k];
      return '<button data-k="' + k + '"' + (!S.items[k] ? ' disabled' : '') + '>' + d[0] + ' ' + d[1] + ' ×' + S.items[k] + ' (' + (i + 1) + ')</button>';
    }).join('');
  }
  function spawn() {
    var c = cfg(), r = Math.random(), type = 'normal', col = CLR[YG.randInt(4)];
    if (r < c.storm) { type = 'storm'; col = { c: '#1f2937', n: '雷' }; }
    else if (r < c.storm + c.express) { type = 'gold'; col = { c: '#facc15', n: '金' }; }
    else if (r < c.storm + c.express + c.supply) { type = 'supply'; col = { c: '#22d3ee', n: '补' }; }
    S.balls.push({ x: 30 + Math.random() * (W - 60), y: H + 32, r: 17 + Math.random() * 12,
      v: 50 + Math.random() * 55 + S.level * 2, type: type, col: col, sway: Math.random() * 7 });
    spawnT = c.spawn * (.75 + Math.random() * .55);
  }
  function pop(b, auto) {
    var idx = S.balls.indexOf(b); if (idx < 0) return;
    S.balls.splice(idx, 1);
    S.pops.push({ x: b.x, y: b.y, c: b.col.c, life: .45 });
    if (b.type === 'storm') {
      if (S.shieldOn) { S.shieldOn = false; toast('🛡️ 护盾挡下雷暴！'); YG.click(); }
      else { S.rep = Math.max(0, S.rep - 12); S.energy = Math.max(0, S.energy - 8); S.combo = 0; S.hit++; YG.bad(); toast('⚡ 雷暴击中！信誉 -12'); }
    } else if (b.type === 'supply') {
      S.energy = Math.min(100, S.energy + 20); YG.good(); toast('💧 补给：能量 +20');
    } else if (b.type === 'gold') {
      var gain = Math.round(35 * comboMul()); S.score += gain; S.delivered++;
      var ob = S.orders[S.active]; if (ob && ob.k === 'gold') ob.got = Math.min(ob.need, ob.got + 2);
      S.combo++; YG.note(7); toast('⚡ 金急件 +' + gain);
    } else {
      var ob2 = S.orders[S.active];
      var good = ob2 && ob2.got < ob2.need && ob2.k === b.col.k;
      if (good) {
        ob2.got++;
        S.score += Math.round(10 * comboMul() * (S.active === 0 ? 1.5 : 1));
        S.combo++; S.delivered++;
        YG.tone(520 + S.combo * 18, .07, 'sine', .045);
      } else {
        S.rep = Math.max(0, S.rep - 3); S.combo = 0; YG.bad();
      }
      if (ob2 && ob2.got >= ob2.need) {
        S.score += 50; YG.good(); toast('📮 订单送达 +50');
        var next = -1;
        for (var i = 0; i < S.orders.length; i++) if (S.orders[i].got < S.orders[i].need) { next = i; break; }
        if (next < 0) { renderOrders(); end(true); return; }
        S.active = next;
      }
    }
    if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    if (S.combo >= 20) ach('combo20');
    renderOrders(); hud();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (!running) return;
    var c = cfg(), frozen = ts < S.freezeUntil;
    S.time -= dt; S.energy -= (1.2 + S.level * .05) * dt;
    windT -= dt;
    if (windT <= 0) { S.wind = (Math.random() * 2 - 1) * c.wind; windT = 8; toast('💨 风向变化：' + (S.wind >= 0 ? '向右' : '向左')); }
    if (S.level === 12) {
      stormT -= dt;
      if (stormT <= 0 && wave < 3) {
        wave++; stormT = 15; toast('🌪️ 风筝王风暴第 ' + wave + ' 波！');
        for (var w = 0; w < 5; w++) S.balls.push({ x: 30 + Math.random() * (W - 60), y: H + 30 + w * 55,
          r: 20, v: 80, type: 'storm', col: { c: '#1f2937', n: '雷' }, sway: 0 });
        YG.bad();
      }
    }
    if (!frozen) {
      spawnT -= dt * 1000;
      if (spawnT <= 0) spawn();
      for (var i = S.balls.length - 1; i >= 0; i--) {
        var b = S.balls[i];
        b.y -= b.v * dt; b.sway += dt * 2.5; b.x += (S.wind + Math.sin(b.sway) * 9) * dt;
        if (b.x < 14 || b.x > W - 14) b.x = Math.max(14, Math.min(W - 14, b.x));
        if (b.y < -45) { S.balls.splice(i, 1); if (b.type === 'gold') { S.rep = Math.max(0, S.rep - 8); toast('⚡ 急件漏送！信誉 -8'); } }
      }
    }
    if (ts < S.magnetUntil) {
      magT -= dt;
      if (magT <= 0) {
        magT = .4;
        var near = null, best = 999;
        S.balls.forEach(function (b) { if (b.type !== 'storm') { var d = Math.abs(b.y - H * .55) + Math.abs(b.x - W / 2) * .5; if (d < best) { best = d; near = b; } } });
        if (near && best < 260) pop(near, true);
      }
    }
    for (i = S.pops.length - 1; i >= 0; i--) { S.pops[i].life -= dt; if (S.pops[i].life <= 0) S.pops.splice(i, 1); }
    if (S.rep <= 0) { end(false, '信誉归零，邮局收回了你的气球。'); return; }
    if (S.energy <= 0) { end(false, '能量耗尽，气球坠落了。'); return; }
    if (S.time <= 0) { end(false, '时限耗尽，订单没能全部送出。'); return; }
    hud(); draw();
  }
  function draw() {
    ctx.fillStyle = '#0a1a12'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(60,120,180,.25)'); g.addColorStop(1, 'rgba(20,70,40,.1)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    for (var y = 0; y < H; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + (S.wind || 0) * .06); ctx.stroke(); }
    ctx.fillStyle = 'rgba(163,230,53,.75)'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
    var wd = S.wind || 0; ctx.fillText('💨 ' + (wd >= 0 ? '→' : '←') + ' 风速 ' + Math.abs(wd).toFixed(0), 12, 22);
    var i, b;
    for (i = 0; i < S.balls.length; i++) {
      b = S.balls[i];
      ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(b.x, b.y + b.r); ctx.quadraticCurveTo(b.x + Math.sin(b.sway) * 8, b.y + b.r + 22, b.x, b.y + b.r + 42); ctx.stroke();
      ctx.fillStyle = b.col.c; ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * .86, b.r, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.beginPath(); ctx.ellipse(b.x - b.r * .3, b.y - b.r * .35, b.r * .18, b.r * .27, -.5, 0, 7); ctx.fill();
      if (b.type === 'gold') { ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('★', b.x, b.y + 5); }
      if (b.type === 'storm') { ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⚡', b.x, b.y + 5); }
      if (b.type === 'supply') { ctx.fillStyle = '#083344'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('+', b.x, b.y + 5); }
    }
    for (i = 0; i < S.pops.length; i++) {
      var p = S.pops[i]; ctx.globalAlpha = Math.max(0, p.life / .45); ctx.strokeStyle = p.c; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 8 + (1 - p.life / .45) * 24, 0, 7); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (S.shieldOn) { ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(W / 2, H - 26, 22, 0, 7); ctx.stroke(); }
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    for (var i = S.balls.length - 1; i >= 0; i--) {
      var b = S.balls[i];
      if (Math.abs(x - b.x) < b.r + 8 && Math.abs(y - b.y) < b.r + 8) { pop(b); return; }
    }
  });
  $('orders').addEventListener('click', function (e) {
    var b = e.target.closest('.ord'); if (!b || !running) return;
    S.active = Number(b.getAttribute('data-i')); renderOrders(); YG.click();
  });
  $('items').addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (b) use(b.getAttribute('data-k'));
  });
  $('upList').addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) buy(b.getAttribute('data-u')); });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(Math.min(12, meta.level)); });
  $('newBtn').addEventListener('click', function () {
    YG.click(); meta.level = 1; meta.stars = {}; meta.total = 0;
    meta.up = { balloon: 0, shield: 0, magnet: 0, freeze: 0 }; meta.ach = {}; save();
    openGarage(); showOverlay('🎈 云端信使', '12 段航线递送书信：点破彩色气球完成订单，切换优先目标，留意风向、雷暴与金急件。' +
      '<br>护盾挡雷、磁吸自动收信、时停冻结气球；金币可永久升级装备。' +
      '<br>第 12 段迎战风筝王的三波风暴。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === '1') use('shield'); else if (e.key === '2') use('magnet'); else if (e.key === '3') use('freeze');
    var n = parseInt(e.key, 10);
    if (running && n >= 1 && n <= 4 && S.orders[n - 1]) { S.active = n - 1; renderOrders(); }
  });
  S = { level: 1, score: 0, time: 0, rep: 100, energy: 100, combo: 0, orders: [], balls: [], pops: [] };
  openGarage();
  showOverlay('🎈 云端信使', '12 段航线递送书信：点破彩色气球完成订单，切换优先目标，留意风向、雷暴与金急件。' +
    '<br>护盾挡雷、磁吸自动收信、时停冻结气球；金币可永久升级装备。' +
    '<br>第 12 段迎战风筝王的三波风暴。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
