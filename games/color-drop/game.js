(function () {
  'use strict';
  var ID = 'color-drop';
  var $ = function (id) { return document.getElementById(id); };
  var META_KEY = ID + '_meta';
  var COL = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b'];
  var NAM = ['红', '绿', '蓝', '黄'];
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 640, H = 480;

  var ACH = [
    { k: 'first', n: '初次分拣', d: '完成第一个订单' },
    { k: 'star3', n: '滴水不漏', d: '任意订单 3 星' },
    { k: 'combo10', n: '行云流水', d: '连击达到 10' },
    { k: 'rainbow', n: '七彩之手', d: '接住 20 个彩虹球' },
    { k: 'bomb', n: '拆弹专家', d: '成功躲过 30 个炸弹球' },
    { k: 'clear', n: '风暴克星', d: '通关混色风暴' },
    { k: 'nohit', n: '完美订单', d: '满口碑完成 3 星订单' },
    { k: 'all', n: '染坊大师', d: '完成全部 12 个订单' }
  ];
  function loadMeta() { var m = { ach: {}, maxLevel: 1 }; try { var r = localStorage.getItem('yuconfin_' + META_KEY); if (r) { var p = JSON.parse(r); m.ach = p.ach || {}; m.maxLevel = p.maxLevel || 1; } } catch (e) {} return m; }
  function saveMeta() { try { localStorage.setItem('yuconfin_' + META_KEY, JSON.stringify(meta)); } catch (e) {} }
  var meta = loadMeta();

  var S = null, raf = 0, last = 0;
  function cfgFor(lv) {
    var colors = lv <= 2 ? 2 : (lv <= 9 ? 3 : 4);
    var qty = lv <= 3 ? 3 : lv <= 6 ? 4 : lv <= 8 ? 5 : lv <= 11 ? 6 : 6;
    var speed = lv <= 2 ? 2.2 : lv <= 5 ? 3.2 : lv <= 8 ? 4.2 : lv <= 10 ? 5.0 : 6.0;
    var bombRate = lv < 7 ? 0 : lv < 10 ? .10 : .16;
    var rainbowRate = lv < 4 ? 0 : .10;
    var boostRate = lv < 10 ? 0 : .06;
    return { colors: colors, qty: qty, speed: speed, bombRate: bombRate, rainbowRate: rainbowRate, boostRate: boostRate, boss: lv === 12 };
  }
  function newRun() {
    S = { level: 1, phase: 'play', gold: 0, score: 0, rep: 5, maxRep: 5, combo: 0, maxCombo: 0,
      sorted: 0, rainbowCaught: 0, bombDodged: 0, wide: 0, slowUntil: 0, boostUntil: 0,
      gateW: 96, gates: 0, balls: [], spawnTimer: 0, need: [], prog: 0, total: 0, clean: true };
    setupLevel();
  }
  function setupLevel() {
    var cf = cfgFor(S.level);
    S.gates = cf.colors; S.gateSel = 0; S.need = [];
    for (var i = 0; i < cf.colors; i++) S.need.push(cf.qty);
    S.total = cf.qty * cf.colors; S.prog = 0; S.sorted = 0; S.combo = 0;
    S.balls = []; S.spawnTimer = 400; S.phase = 'play'; S.clean = true;
    S.gateW = 96 + S.wide * 12;
    drawOrder(); updateHud();
    $('speed').textContent = cf.boss ? '风暴' : (cf.speed < 3 ? '慢' : cf.speed < 4 ? '中' : cf.speed < 5 ? '快' : '极快');
  }
  function drawOrder() {
    var el = $('order'); el.innerHTML = '';
    for (var i = 0; i < S.need.length; i++) {
      var d = document.createElement('div');
      d.className = 'oq' + (S.need[i] <= 0 ? ' done' : '');
      d.innerHTML = '<span style="color:' + COL[i] + '">●</span> ' + NAM[i] + ' <b>' + Math.max(0, S.need[i]) + '</b>';
      el.appendChild(d);
    }
  }
  function hud() {
    $('level').textContent = S.level + '/12'; $('gold').textContent = S.gold;
    $('rep').textContent = '♥'.repeat(Math.max(0, S.rep)) + '♡'.repeat(Math.max(0, 5 - S.rep));
    $('best').textContent = YG.best(ID) || '--';
  }
  function updateHud() { hud(); $('combo').textContent = S.combo; $('sorted').textContent = S.prog + '/' + S.total; $('prog').style.width = (100 * S.prog / S.total) + '%'; drawOrder(); }

  function spawn() {
    var cf = cfgFor(S.level), t = Math.random(), type = 'normal', color = YG.randInt(cf.colors);
    if (t < cf.bombRate) type = 'bomb';
    else if (t < cf.bombRate + cf.rainbowRate) type = 'rainbow';
    else if (t < cf.bombRate + cf.rainbowRate + cf.boostRate) type = 'boost';
    // 每个球沿某条染缸轨道下落：普通球=自身颜色轨道，特殊球随机轨道。
    // 玩家的任务是看球色/类型，及时把"接球染缸"切到对应轨道。
    var lane = (type === 'normal') ? color : YG.randInt(cf.colors);
    var x = gateX(lane) + (Math.random() * 2 - 1) * (S.gateW * 0.25);
    S.balls.push({ x: x, y: -20, v: cf.speed + Math.random() * 1.2, type: type, color: color, lane: lane, spin: 0 });
  }
  function addScore(n) { S.score += n; if (S.score > 0) YG.best(ID, S.score); }
  function unlock(k) { if (meta.ach[k]) return; meta.ach[k] = 1; saveMeta(); var a = ACH.filter(function (x) { return x.k === k; })[0]; if (a) $('hint') && ($('hint').textContent = '🏅 ' + a.n); }
  function resolveBall(b) {
    var sel = S.gateSel;
    if (b.type === 'bomb') {
      if (Math.abs(b.x - gateX(sel)) < S.gateW / 2) { S.rep -= 2; S.combo = 0; S.clean = false; $('order').title = '接到炸弹！'; YG.bad(); }
      else { S.bombDodged++; if (S.bombDodged >= 30) unlock('bomb'); }
      return;
    }
    var matched = (b.type === 'rainbow') || (b.color === sel);
    if (Math.abs(b.x - gateX(sel)) >= S.gateW / 2) matched = false; // 没接住
    if (matched) {
      S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var mult = S.combo >= 10 ? 2.5 : S.combo >= 5 ? 1.8 : S.combo >= 3 ? 1.4 : 1;
      addScore(Math.round(10 * mult));
      if (b.type === 'rainbow') { S.rainbowCaught++; if (S.rainbowCaught >= 20) unlock('rainbow'); }
      // 配额：彩虹球补当前第一个未满的配额
      var target = b.type === 'rainbow' ? S.need.findIndex(function (n) { return n > 0; }) : b.color;
      if (target >= 0 && S.need[target] > 0) S.need[target]--;
      S.prog++; S.sorted++; YG.good();
      if (S.combo >= 10) unlock('combo10');
      if (b.type === 'boost') { S.boostUntil = performance.now() + 2500; $('order').title = '加速球！全场提速'; }
    } else {
      S.rep--; S.combo = 0; S.clean = false; YG.bad();
    }
    updateHud();
    if (S.prog >= S.total) { S.phase = 'clear'; setTimeout(clearLevel, 400); return; }
    if (S.rep <= 0) { S.phase = 'over'; setTimeout(gameOver, 400); }
  }
  function gateX(i) { return 90 + i * ((W - 180) / Math.max(1, S.gates - 1)); }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    // 染缸
    for (var i = 0; i < S.gates; i++) {
      var x = gateX(i), gw = S.gateW;
      c.globalAlpha = i === S.gateSel ? 1 : .5;
      c.fillStyle = COL[i]; c.fillRect(x - gw / 2, H - 62, gw, 52);
      c.globalAlpha = 1;
      c.strokeStyle = i === S.gateSel ? '#f4c95d' : 'rgba(255,255,255,.25)';
      c.lineWidth = i === S.gateSel ? 3 : 1; c.strokeRect(x - gw / 2, H - 62, gw, 52);
      c.fillStyle = '#04150d'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
      c.fillText(NAM[i] + '缸', x, H - 30);
    }
    // 球
    S.balls.forEach(function (b) {
      c.save(); c.translate(b.x, b.y);
      if (b.type === 'bomb') {
        c.fillStyle = '#1f1f1f'; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ff5252'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('✕', 0, 1);
        c.strokeStyle = '#ff5252'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 22, 0, Math.PI * 2); c.stroke();
      } else if (b.type === 'rainbow') {
        var g = c.createRadialGradient(0, 0, 2, 0, 0, 20);
        g.addColorStop(0, '#fff'); g.addColorStop(.5, '#f472b6'); g.addColorStop(1, '#a855f7');
        c.fillStyle = g; c.beginPath(); c.arc(0, 0, 19, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('★', 0, 1);
      } else if (b.type === 'boost') {
        c.fillStyle = '#f4c95d'; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#04150d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('⚡', 0, 1);
      } else {
        c.fillStyle = COL[b.color]; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.stroke();
      }
      c.restore();
    });
    c.fillStyle = '#8fae9e'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillText('订单 ' + S.level + '/12　·　口碑 ' + S.rep + '/5　·　连击 ' + S.combo, 12, 22);
  }
  function loop(t) {
    if (!S || S.phase !== 'play') return;
    var dt = Math.min(40, t - last); last = t;
    S.spawnTimer -= dt;
    if (S.spawnTimer <= 0) {
      spawn();
      var cf = cfgFor(S.level);
      S.spawnTimer = (cf.boss ? 520 : 900) - S.level * 25 + Math.random() * 300;
    }
    var slowdown = t < S.slowUntil ? .45 : 1;
    var boost = t < S.boostUntil ? 1.5 : 1;
    for (var i = S.balls.length - 1; i >= 0; i--) {
      var b = S.balls[i];
      b.y += b.v * slowdown * boost * dt / 16;
      if (b.y >= H - 64) { S.balls.splice(i, 1); resolveBall(b); if (S.phase !== 'play') break; }
    }
    draw();
    raf = requestAnimationFrame(loop);
  }

  function clearLevel() {
    cancelAnimationFrame(raf);
    var full = S.rep >= S.maxRep;
    S.stars = (full && S.clean) ? 3 : ((full || S.clean) ? 2 : 1);
    addScore(100 + S.stars * 25);
    var bonus = 40 + S.level * 8 + (S.stars === 3 ? 50 : S.stars === 2 ? 20 : 0);
    S.gold += bonus;
    if (S.stars === 3) unlock('star3');
    if (S.stars === 3 && full) unlock('nohit');
    unlock('first');
    if (S.level + 1 > meta.maxLevel) { meta.maxLevel = S.level + 1; saveMeta(); }
    if (S.level === 12) {
      unlock('clear'); unlock('all'); addScore(500);
      showOverlay('🌈', '混色风暴平息！', '你完成了全部 12 个订单，成为玉国染坊大师！\n星数累计 · 最高连击 ' + S.maxCombo + ' · 积分 ' + S.score, [
        { label: '再开工', primary: true, fn: function () { newRun(); hideOverlay(); startLoop(); } },
        { label: '查看成就', fn: showAch }
      ]);
      return;
    }
    showOverlay('⭐', '订单 ' + S.level + ' · 完成！', '染坊老板很满意　' + '★'.repeat(S.stars) + '☆'.repeat(3 - S.stars) + '\n奖励 ' + bonus + ' 金币　·　口碑 ' + S.rep + '/5', [
      { label: '下一订单 →', primary: true, fn: function () { S.level++; setupLevel(); hideOverlay(); startLoop(); } },
      { label: '升级染坊', fn: showShop }
    ]);
  }
  function showShop() {
    var el = $('ovShop'); el.classList.remove('hidden');
    el.innerHTML = '<div>永久加宽染缸（60 金）：当前 +' + S.wide * 12 + 'px<button class="gbtn" id="buyW" ' + (S.gold < 60 ? 'disabled' : '') + '>买</button></div>' +
      '<div>口碑修复（40 金）：+2 口碑<button class="gbtn" id="buyR" ' + (S.gold < 40 ? 'disabled' : '') + '>买</button></div>';
    showOverlay('🛒', '染坊升级', '金币 ' + S.gold + '　·　口碑 ' + S.rep + '/5', [
      { label: '下一订单 →', primary: true, fn: function () { el.classList.add('hidden'); S.level++; setupLevel(); hideOverlay(); startLoop(); } }
    ]);
    $('buyW').addEventListener('click', function () { if (S.gold >= 60) { S.gold -= 60; S.wide++; YG.good(); showShop(); updateHud(); } });
    $('buyR').addEventListener('click', function () { if (S.gold >= 40) { S.gold -= 40; S.rep = Math.min(5, S.rep + 2); YG.good(); showShop(); updateHud(); } });
  }
  function showAch() {
    var el = $('ovAch'); el.classList.remove('hidden');
    el.innerHTML = ACH.map(function (a) { return '<div class="' + (meta.ach[a.k] ? 'on' : '') + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + ' — ' + a.d + '</div>'; }).join('');
    showOverlay('🏅', '成就墙', '已解锁 ' + ACH.filter(function (a) { return meta.ach[a.k]; }).length + '/' + ACH.length, [
      { label: '返回', primary: true, fn: function () { el.classList.add('hidden'); newRun(); hideOverlay(); startLoop(); } }
    ]);
  }
  function gameOver() {
    cancelAnimationFrame(raf);
    showOverlay('💔', '口碑崩塌', '完成 ' + (S.level - 1) + ' 个订单　·　最高连击 ' + S.maxCombo + '\n积分 ' + S.score + (S.score >= YG.best(ID) ? '　🎉 新纪录！' : ''), [
      { label: '再开工', primary: true, fn: function () { newRun(); hideOverlay(); startLoop(); } },
      { label: '花 80 金续关', fn: function () { if (S.gold >= 80) { S.gold -= 80; S.rep = 3; S.phase = 'play'; setupLevel(); hideOverlay(); startLoop(); } } },
      { label: '查看成就', fn: showAch }
    ]);
  }
  function showOverlay(icon, title, text, actions) {
    $('ovIcon').textContent = icon; $('ovTitle').textContent = title; $('ovText').textContent = text;
    var box = $('ovActions'); box.innerHTML = '';
    actions.forEach(function (a) { var b = document.createElement('button'); b.className = 'gbtn' + (a.primary ? ' primary' : ''); b.textContent = a.label; b.addEventListener('click', function () { YG.click(); a.fn(); }); box.appendChild(b); });
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }
  function startLoop() { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop); }

  $('slowBtn').addEventListener('click', function () { if (S.gold >= 30 && S.phase === 'play') { S.gold -= 30; S.slowUntil = performance.now() + 4000; YG.good(); hud(); } });
  $('clearBtn').addEventListener('click', function () { if (S.gold >= 45 && S.phase === 'play') { S.gold -= 45; S.balls = []; YG.good(); hud(); } });
  $('wideBtn').addEventListener('click', function () { if (S.gold >= 60 && S.phase === 'play') { S.gold -= 60; S.wide++; S.gateW = 96 + S.wide * 12; YG.good(); hud(); } });
  $('newBtn').addEventListener('click', function () { YG.click(); newRun(); hideOverlay(); startLoop(); });
  window.addEventListener('keydown', function (e) {
    if (!S || S.phase !== 'play') return;
    if (e.key === 'ArrowLeft') { S.gateSel = Math.max(0, S.gateSel - 1); YG.click(); }
    else if (e.key === 'ArrowRight') { S.gateSel = Math.min(S.gates - 1, S.gateSel + 1); YG.click(); }
    else { var k = parseInt(e.key, 10); if (k >= 1 && k <= S.gates) { S.gateSel = k - 1; YG.click(); } else return; }
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!S || S.phase !== 'play') return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    var best = 0, bd = 1e9;
    for (var i = 0; i < S.gates; i++) { var d = Math.abs(x - gateX(i)); if (d < bd) { bd = d; best = i; } }
    S.gateSel = best; YG.click();
  });

  newRun();
  showOverlay('🎨', '色彩工坊 · 分拣流水线', '把染球分进对应染缸，凑齐订单配额。躲开炸弹球，善用彩虹球。\n12 个订单，最终挑战混色风暴。', [
    { label: '开始分拣', primary: true, fn: function () { hideOverlay(); startLoop(); } },
    { label: '查看成就', fn: showAch }
  ]);
})();
