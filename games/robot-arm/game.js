/* 玉国游戏 · 娃娃机大亨：抓娃娃物语
 * 12 号机台 / 娃娃稀有度图鉴 / 爪力升级链 / 顾客委托 / 连击能量 / 抓握滑落 / 黄金娃娃王 BOSS */
(function () {
  'use strict';
  var ID = 'robot-arm';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_ra_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_ra_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    dex: jload('dex', {}),      // 娃娃 id -> 抓取次数
    gear: jload('gear', { claw: 0, grip: 0, speed: 0 }),
    ach: jload('ach', {}),
    stars: jload('stars', {}),
    maxCombo: jload('maxCombo', 0)
  };
  function saveP() { jsave('dex', P.dex); jsave('gear', P.gear); jsave('ach', P.ach); jsave('stars', P.stars); jsave('maxCombo', P.maxCombo); }
  function ach(k, n) { if (!P.ach[k]) { P.ach[k] = 1; saveP(); banner('🏅 ' + n); YG.note(7); } }

  // 稀有度 0普通 1少见 2稀有 3史诗 4传说(金娃娃王)
  var DOLLS = [
    { n: '粉耳兔', rar: 0, val: 10, color: '#f9a8d4' },
    { n: '棕熊', rar: 0, val: 12, color: '#d97706' },
    { n: '绿蛙', rar: 0, val: 10, color: '#4ade80' },
    { n: '黄鸭', rar: 0, val: 11, color: '#facc15' },
    { n: '白猫', rar: 0, val: 14, color: '#e2e8f0' },
    { n: '企鹅', rar: 1, val: 25, color: '#60a5fa' },
    { n: '狐狸', rar: 1, val: 28, color: '#fb923c' },
    { n: '奶牛', rar: 1, val: 26, color: '#f1f5f9' },
    { n: '考拉', rar: 1, val: 30, color: '#94a3b8' },
    { n: '独角兽', rar: 2, val: 60, color: '#c4b5fd' },
    { n: '柴犬', rar: 2, val: 62, color: '#fbbf24' },
    { n: '恐龙', rar: 2, val: 65, color: '#34d399' },
    { n: '熊猫', rar: 2, val: 68, color: '#e5e7eb' },
    { n: '宇航员', rar: 3, val: 150, color: '#7dd3fc' },
    { n: '机械龙', rar: 3, val: 160, color: '#f472b6' },
    { n: '星精灵', rar: 3, val: 170, color: '#a78bfa' },
    { n: '黄金娃娃王', rar: 4, val: 800, color: '#fde047', boss: true }
  ];
  var RAR_NAME = ['普通', '少见', '稀有', '史诗', '传说'];
  var GEARS = [
    { key: 'claw', n: '爪力', desc: '握持力·抗滑落', costs: [0, 80, 240, 560], icons: ['塑料爪', '合金爪', '强化爪', '金刚石爪'] },
    { key: 'grip', n: '吸盘', desc: '抓取判定半径', costs: [0, 70, 200, 480], icons: ['小吸盘', '标准吸盘', '宽吸盘', '真空吸盘'] },
    { key: 'speed', n: '轨道', desc: '移动速度', costs: [0, 60, 180, 420], icons: ['旧轨道', '顺滑轨', '高速轨', '磁悬浮'] }
  ];
  var MACHINES = [
    { n: '新手台', dur: 60, goal: 300, rar: [0, 0, 0, 1] },
    { n: '彩球台', dur: 60, goal: 600, rar: [0, 0, 1, 1] },
    { n: '糖果台', dur: 60, goal: 900, rar: [0, 1, 1, 2] },
    { n: '障碍台', dur: 58, goal: 1200, rar: [0, 1, 2, 2], hazard: 2 },
    { n: '摇摆台', dur: 58, goal: 1500, rar: [1, 1, 2, 2], hazard: 2, swing: 1 },
    { n: '精选台', dur: 56, goal: 1900, rar: [1, 2, 2, 3], hazard: 3, swing: 1 },
    { n: '黄金台', dur: 56, goal: 2400, rar: [1, 2, 3, 3], hazard: 3, swing: 1.3 },
    { n: '深渊台', dur: 54, goal: 2900, rar: [2, 2, 3, 3], hazard: 4, swing: 1.5 },
    { n: '传说台', dur: 54, goal: 3500, rar: [2, 3, 3, 3], hazard: 4, swing: 1.6 },
    { n: '大师台', dur: 52, goal: 4200, rar: [2, 3, 3, 3], hazard: 5, swing: 1.8 },
    { n: '终焉台', dur: 52, goal: 5000, rar: [3, 3, 3, 3], hazard: 5, swing: 2 },
    { n: '黄金娃娃王', dur: 60, goal: 8000, rar: [3, 3], hazard: 3, swing: 1.2, boss: true }
  ];

  var S = {
    machine: 0, score: 0, gold: 80, combo: 0, energy: 0, timeLeft: 60,
    claw: { x: W / 2, y: 70, ang: 0, state: 'idle', hold: 0 }, // idle/down/close/up
    dolls: [], grabbed: null, holdFx: 0, magnet: 0, freeze: 0,
    orders: [], running: false, bannerT: 0, msg: '', msgT: 0,
    bossCatch: false, bossGrabs: 12
  };
  var raf = 0, last = 0, keys = {}, ovNext = function () { startMachine(S.machine); };

  function banner(t) { var b = $('banner'); b.textContent = t; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 1500); }
  function clawGrip() { return 1 + P.gear.claw * 0.35; }
  function grabRadius() { return 26 + P.gear.grip * 10; }
  function moveSpeed() { return 300 + P.gear.speed * 90; }

  function fillMachine() {
    var M = MACHINES[S.machine], arr = [];
    var n = 7 + Math.min(4, S.machine);
    for (var i = 0; i < n; i++) {
      var rar = M.rar[YG.randInt(M.rar.length)];
      var pool = DOLLS.filter(function (d) { return d.rar === rar && !d.boss; });
      var d = pool.length ? pool[YG.randInt(pool.length)] : DOLLS[0];
      arr.push({ x: 80 + Math.random() * (W - 160), y: 300 + Math.random() * 120, r: 17 + d.rar * 2,
        doll: d, got: false, bob: Math.random() * 6.28, weight: 0.7 + d.rar * 0.5 });
    }
    // BOSS 机台：底部放金娃娃王
    if (M.boss) {
      arr.push({ x: W / 2 + (Math.random() - .5) * 120, y: 400, r: 24, doll: DOLLS[16], got: false, bob: 0, weight: 2.6 });
    }
    // 障碍
    for (var h = 0; h < (M.hazard || 0); h++) {
      arr.push({ x: 80 + Math.random() * (W - 160), y: 300 + Math.random() * 120, r: 16, doll: null, got: false, bob: 0, weight: 1 });
    }
    S.dolls = arr;
  }
  function rollOrders() {
    S.orders = [];
    var pool = DOLLS.filter(function (d) { return !d.boss && d.rar <= 2; });
    for (var i = 0; i < 2; i++) {
      var d = pool[YG.randInt(pool.length)];
      S.orders.push({ id: DOLLS.indexOf(d), n: d.n, need: 1 + YG.randInt(2), got: 0, reward: d.val * (3 + YG.randInt(2)), done: false });
    }
  }
  function startMachine(m) {
    S.machine = m; var M = MACHINES[m];
    S.score = 0; S.combo = 0; S.energy = 0; S.timeLeft = M.dur; S.gold = Math.max(S.gold, 80);
    S.claw.x = W / 2; S.claw.y = 70; S.claw.ang = 0; S.claw.state = 'idle'; S.claw.hold = 0;
    S.grabbed = null; S.holdFx = 0; S.magnet = 0; S.freeze = 0; S.bossCatch = false; S.bossGrabs = 12;
    fillMachine(); rollOrders();
    S.running = true; $('overlay').classList.add('hidden');
    banner(M.boss ? '⚠ 黄金娃娃王 · 限 12 抓' : ('第 ' + (m + 1) + ' 号机台 · ' + M.n));
    hud(); renderSide();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function restart() { startMachine(S.machine); }

  function drop() {
    if (!S.running || S.claw.state !== 'idle') return;
    if (S.machine === 11 && S.bossGrabs <= 0) { toast('抓取次数用尽'); return; }
    S.claw.state = 'down'; YG.click();
    if (S.machine === 11) S.bossGrabs--;
  }
  function useItem(t) {
    if (!S.running) return;
    if (t === 'hold') { if (S.energy < 30) { toast('能量不足'); return; } S.energy -= 30; S.holdFx = 2.5; banner('🤝 稳抓锁定'); YG.tone(520, .14, 'sine', .06); }
    else if (t === 'magnet') { if (S.energy < 40) { toast('能量不足'); return; } S.energy -= 40; S.magnet = 4; banner('🧲 磁力吸附'); YG.tone(300, .2, 'triangle', .06); }
    else if (t === 'freeze') { if (S.energy < 50) { toast('能量不足'); return; } S.energy -= 50; S.freeze = 5; banner('⏳ 摆动冻结'); YG.tone(240, .25, 'sine', .06); }
    hud();
  }
  function toast(t) { banner(t); }

  function resolveGrab() {
    var g = S.grabbed;
    if (!g) { S.claw.state = 'up'; return; }
    if (!g.doll) { // 障碍
      S.combo = 0; S.gold = Math.max(0, S.gold - 5); toast('💣 抓到障碍 −5金'); YG.bad(); S.grabbed = null; S.claw.state = 'up'; hud(); return;
    }
    var d = g.doll;
    P.dex[d.id] = (P.dex[d.id] || 0) + 1;
    if (d.boss) {
      S.bossCatch = true; S.score += 3000; S.gold += d.val; saveP();
      banner('👑 抓到黄金娃娃王！'); YG.good(); ach('king', '抓到黄金娃娃王'); S.grabbed = null; S.claw.state = 'up'; hud(); renderSide(); return;
    }
    S.combo++; if (S.combo > P.maxCombo) { P.maxCombo = S.combo; }
    addEnergy(6 + d.rar * 2);
    var gain = Math.round(d.val * (1 + S.combo * 0.12));
    S.score += gain; S.gold += d.val;
    S.orders.forEach(function (o) { if (o.id === d.id && !o.done) o.got = Math.min(o.need, o.got + 1); });
    saveP();
    toast('🧸 ' + d.n + '(' + RAR_NAME[d.rar] + ') +' + gain);
    if (d.rar >= 2) YG.note(d.rar + 2); else YG.good();
    if (S.combo >= 5) ach('combo5', '五连抓');
    if (S.combo >= 10) ach('combo10', '十连抓');
    S.grabbed = null; S.claw.state = 'up'; hud(); renderSide();
  }
  function addEnergy(n) { S.energy = Math.min(100, S.energy + n); }

  function update(dt) {
    if (S.freeze > 0) S.freeze -= dt;
    if (S.holdFx > 0) S.holdFx -= dt;
    if (S.magnet > 0) S.magnet -= dt;
    if (S.msgT > 0) S.msgT -= dt * 1000;
    var M = MACHINES[S.machine];
    S.timeLeft -= dt;
    if (S.timeLeft <= 0) { S.timeLeft = 0; endMachine(false); return; }
    // 移动
    var dir = 0; if (keys.left || keys.a) dir -= 1; if (keys.right || keys.d) dir += 1;
    if (S.claw.state === 'idle') S.claw.x = Math.max(60, Math.min(W - 60, S.claw.x + dir * moveSpeed() * dt));
    // 惯性摆动
    var swingAmp = (M.swing || 0) * 0.1;
    S.claw.ang = S.freeze > 0 ? 0 : Math.sin(performance.now() / 260) * swingAmp;
    // 磁铁：靠近最近娃娃
    if (S.magnet > 0 && S.claw.state === 'idle') {
      var near = null, nd = 1e9;
      S.dolls.forEach(function (o) { if (o.got) return; var d = Math.abs(o.x - S.claw.x); if (d < nd) { nd = d; near = o; } });
      if (near) S.claw.x += Math.sign(near.x - S.claw.x) * Math.min(Math.abs(near.x - S.claw.x), 120 * dt);
    }
    // 爪子状态机
    if (S.claw.state === 'down') {
      S.claw.y += 340 * dt;
      if (S.claw.y >= 370) {
        S.claw.y = 370; S.claw.state = 'close';
        // 判定抓取：爪子垂直下落，看水平对位 + 娃娃处于抓取区
        var hit = null, bd = grabRadius();
        S.dolls.forEach(function (o) {
          if (o.got) return;
          var dx = Math.abs(o.x - S.claw.x);
          if (o.y > 280 && dx < bd && dx < bd) { bd = dx; hit = o; }
        });
        if (hit) {
          hit.got = true; S.grabbed = { doll: hit.doll, weight: hit.weight, slip: 0, x: hit.x, y: hit.y };
          toast('夹住了，收线中…'); YG.click();
        } else { S.grabbed = { doll: { n: '空', rar: 0, val: 0, color: '#64748b' }, weight: 0, empty: true, slip: 0, x: S.claw.x, y: S.claw.y }; }
        setTimeout(function () { if (S.running) S.claw.state = 'up'; }, 240);
      }
    } else if (S.claw.state === 'up') {
      S.claw.y -= 360 * dt;
      if (S.grabbed && !S.grabbed.empty) {
        // 滑落判定
        var need = S.grabbed.weight;
        if (S.holdFx <= 0 && need > clawGrip() * 0.9) {
          S.grabbed.slip += dt;
          if (S.grabbed.slip > 0.7) {
            // 滑落
            var d = S.grabbed.doll;
            S.combo = 0; toast('💦 ' + d.n + ' 太重滑落了！'); YG.bad(); S.grabbed = null;
          }
        }
      }
      if (S.claw.y <= 70) {
        S.claw.y = 70; S.claw.state = 'idle';
        if (S.grabbed) {
          if (S.grabbed.empty) { S.combo = 0; toast('抓空了'); S.grabbed = null; hud(); }
          else resolveGrab();
          if (S.bossCatch) { finish(true); return; }
        }
      }
    }
    S.dolls.forEach(function (o) { o.bob += dt * 2; });
    // BOSS 次数用尽但没抓到
    if (M.boss && S.bossGrabs <= 0 && S.claw.state === 'idle' && !S.bossCatch && S.timeLeft < M.dur - 3) { endMachine(false); return; }
    draw();
  }

  function endMachine(win) {
    if (!S.running) return;
    S.running = false;
    var M = MACHINES[S.machine];
    var pass = win || S.score >= M.goal;
    var st = pass ? (S.score >= M.goal * 1.4 ? 3 : S.score >= M.goal * 1.15 ? 2 : 1) : 0;
    if (pass && st > (P.stars[S.machine] || 0)) { P.stars[S.machine] = st; saveP(); }
    var isNew = YG.best(ID + '_best', S.score);
    $('ovTitle').textContent = pass ? '✅ 机台达成' : '⏰ 时间到';
    $('ovText').innerHTML = '得分 <b>' + S.score + '</b> · 金币 ' + S.gold + ' · 最高连抓 ' + S.combo +
      ' · ' + (pass ? '评级 ' + '⭐'.repeat(st) : '目标 ' + M.goal) + (isNew ? '<br>🎉 新纪录！' : '');
    if (M.boss && pass) { ovNext = function () { startMachine(0); }; $('ovAgain').textContent = '再玩一轮'; }
    else if (pass && S.machine < 11) { ovNext = function () { startMachine(S.machine + 1); }; $('ovAgain').textContent = '进入下一机台'; }
    else { ovNext = restart; $('ovAgain').textContent = '重试本机台'; }
    $('overlay').classList.remove('hidden'); hud(); renderSide();
    pass ? YG.good() : YG.bad();
  }
  function finish(win) { endMachine(win); }

  function drawDoll(d, x, y, r, bob) {
    ctx.save(); ctx.translate(x, y + Math.sin(bob) * 3);
    ctx.fillStyle = d.color; ctx.beginPath(); ctx.arc(0, 0 - r * .6, r * .65, 0, 7); ctx.fill();
    ctx.fillRect(-r * .55, -r * .2, r * 1.1, r * 1.2);
    ctx.fillStyle = '#0a1710'; ctx.fillRect(-r * .28, -r * .7, 3, 3); ctx.fillRect(r * .18, -r * .7, 3, 3);
    if (d.boss) { ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.moveTo(-r * .5, -r * 1.1); ctx.lineTo(0, -r * 1.7); ctx.lineTo(r * .5, -r * 1.1); ctx.fill(); }
    ctx.restore();
  }
  function draw() {
    ctx.fillStyle = '#0a1018'; ctx.fillRect(0, 0, W, H);
    // 玻璃柜
    ctx.fillStyle = '#111c2b'; ctx.fillRect(30, 250, W - 60, 200);
    ctx.fillStyle = 'rgba(96,165,250,.04)'; ctx.fillRect(30, 250, W - 60, 200);
    ctx.strokeStyle = 'rgba(96,165,250,.3)'; ctx.lineWidth = 2; ctx.strokeRect(30, 250, W - 60, 200);
    // 娃娃
    S.dolls.forEach(function (o) {
      if (o.got) return;
      ctx.globalAlpha = .95;
      drawDoll(o.doll || { color: '#7f1d1d', rar: 0, boss: false }, o.x, o.y, o.r, o.bob);
      ctx.globalAlpha = 1;
      if (!o.doll) { ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✖', o.x, o.y); }
    });
    // 出口
    ctx.fillStyle = '#1e293b'; ctx.fillRect(W / 2 - 40, 438, 80, 12);
    ctx.fillStyle = '#38bdf8'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('出口', W / 2, 458);
    // 轨道
    ctx.fillStyle = '#1b2b3d'; ctx.fillRect(40, 52, W - 80, 14);
    // 爪臂
    ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(S.claw.x, 59); ctx.lineTo(S.claw.x, S.claw.y); ctx.stroke();
    ctx.save(); ctx.translate(S.claw.x, S.claw.y); ctx.rotate(S.claw.ang);
    var open = S.claw.state === 'close' ? 8 : 22;
    ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-open, 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(open, 22); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill();
    ctx.restore();
    if (S.grabbed && !S.grabbed.empty) {
      drawDoll(S.grabbed.doll, S.claw.x, S.claw.y + 26, 12, 0);
      if (S.holdFx > 0) { ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(S.claw.x, S.claw.y + 26, 18, 0, 7); ctx.stroke(); }
    }
    // HUD
    ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(0, 0, W, 34);
    ctx.fillStyle = '#a3e635'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('第' + (S.machine + 1) + '号机台 ' + MACHINES[S.machine].n, 12, 17);
    ctx.fillStyle = '#facc15'; ctx.fillText('¥' + S.gold + ' · ' + S.score + '分', 250, 17);
    ctx.fillStyle = '#c4b5fd'; ctx.fillText('连抓 ' + S.combo, 430, 17);
    ctx.fillStyle = S.timeLeft > 10 ? '#e2e8f0' : '#f87171'; ctx.textAlign = 'right';
    var extra = MACHINES[S.machine].boss ? ' · 余' + S.bossGrabs + '抓' : '';
    ctx.fillText('剩余 ' + Math.ceil(S.timeLeft) + 's' + extra, W - 12, 17);
    if (S.msgT > 0) { ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(W / 2 - 180, 250, 360, 30); ctx.fillStyle = '#fde047'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(S.msg, W / 2, 265); }
    ctx.textBaseline = 'alphabetic';
  }
  function loop(ts) {
    if (!S.running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    update(dt);
  }

  function hud() {
    $('score').textContent = S.score; $('extra').textContent = S.gold; $('combo').textContent = S.combo;
    $('energy').textContent = Math.round(S.energy); $('best').textContent = YG.best(ID + '_best') || 0;
    $('lvTag').textContent = '第 ' + (S.machine + 1) + ' 号机台 · ' + MACHINES[S.machine].n;
  }
  function renderSide() {
    $('shopList').innerHTML = GEARS.map(function (G) {
      var lv = P.gear[G.key], cost = G.costs[lv + 1];
      return '<button class="shop" data-gear="' + G.key + '" ' + (cost == null || S.gold < cost ? 'disabled' : '') + '><span>' + G.icons[lv] + ' Lv' + lv + '</span><b>' + (cost == null ? '满级' : '¥' + cost) + '</b></button>';
    }).join('');
    $('orderList').innerHTML = S.orders.map(function (o) {
      return '<div class="order">' + o.n + ' ' + o.got + '/' + o.need + ' <b>¥' + o.reward + '</b>' + (o.done ? ' ✅' : '') + '</div>';
    }).join('');
    $('dexList').innerHTML = DOLLS.map(function (d, i) {
      var known = P.dex[i] != null;
      return '<div class="dex ' + (known ? 'known' : '') + ' r' + d.rar + '">' + (known ? d.n.slice(0, 2) : '·') + '</div>';
    }).join('');
    $('dexCount').textContent = Object.keys(P.dex).length + '/' + DOLLS.length;
  }
  function claimOrders() {
    var got = 0;
    S.orders.forEach(function (o) { if (o.got >= o.need && !o.done) { o.done = true; S.gold += o.reward; S.score += o.reward; got += o.reward; } });
    if (got > 0) { banner('📋 委托完成 +¥' + got); YG.good(); } else toast('委托尚未完成');
    hud(); renderSide();
  }

  /* events */
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    if (k === ' ') { if (!e.repeat) drop(); e.preventDefault(); }
    if (k === '1') useItem('hold'); if (k === '2') useItem('magnet'); if (k === '3') useItem('freeze');
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    S.claw.x = Math.max(60, Math.min(W - 60, x)); drop();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); ovNext = restart; restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); ovNext(); });
  $('claimBtn').addEventListener('click', claimOrders);
  Array.prototype.forEach.call(document.querySelectorAll('[data-item]'), function (b) { b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); }); });
  $('shopList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gear]'); if (!b || b.disabled) return;
    var key = b.getAttribute('data-gear'), lv = P.gear[key];
    var cost = GEARS.filter(function (g) { return g.key === key; })[0].costs[lv + 1];
    if (cost == null || S.gold < cost) return;
    S.gold -= cost; P.gear[key]++; saveP(); hud(); renderSide(); toast('设备升级！'); YG.good();
  });

  hud(); renderSide(); draw();
})();
