/* 玉国游戏 · 渔港物语：潮汐垂钓录
 * 12 渔日 / 天气×时段×水深×钓点 / 24 种鱼图鉴 / 张力搏鱼 / 装备四级升级链 /
 * 鱼市波动价格 / 委托订单 / 水族箱收藏 / 成就 / 月脊龙王 BOSS */
(function () {
  'use strict';
  var ID = 'fishing';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;

  /* ---------- 存档与成长 ---------- */
  function jload(k, def) { try { return JSON.parse(localStorage.getItem('yuconfin_fish_' + k)) || def; } catch (e) { return def; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_fish_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    dex: jload('dex', {}),        // 图鉴：id -> 最大重量
    gear: jload('gear', { rod: 0, line: 0, float: 0, bait: 0 }), // 装备等级
    ach: jload('ach', {}),        // 成就
    bestFish: jload('bestFish', 0)
  };
  function saveP() { jsave('dex', P.dex); jsave('gear', P.gear); jsave('ach', P.ach); jsave('bestFish', P.bestFish); }

  /* ---------- fish dex ---------- */
  // rar: 0常见 1少见 2稀有 3传说; depth: 0浅 1中 2深; time: 0晨 1午 2昏 3夜; weather 通配符 -1 表示任意
  var FISH = [
    { n: '麦穗鱼', rar: 0, d: 0, t: 0, w: -1, base: 8, wmin: 0.1, wmax: 0.4, c: '#cbd5e1' },
    { n: '白条', rar: 0, d: 0, t: 1, w: -1, base: 9, wmin: 0.1, wmax: 0.5, c: '#e2e8f0' },
    { n: '鲫鱼', rar: 0, d: 0, t: 2, w: -1, base: 12, wmin: 0.2, wmax: 0.9, c: '#94a3b8' },
    { n: '螺蛳青', rar: 0, d: 1, t: 1, w: -1, base: 14, wmin: 0.5, wmax: 1.8, c: '#64748b' },
    { n: '芦苇鲈', rar: 0, d: 0, t: 3, w: -1, base: 15, wmin: 0.3, wmax: 1.1, c: '#a3e635' },
    { n: '草鱼', rar: 0, d: 1, t: 2, w: -1, base: 16, wmin: 0.8, wmax: 2.6, c: '#84cc16' },
    { n: '花鲢', rar: 1, d: 1, t: 0, w: -1, base: 24, wmin: 1.0, wmax: 3.2, c: '#a8a29e' },
    { n: '赤眼鳟', rar: 1, d: 1, t: 3, w: -1, base: 26, wmin: 0.6, wmax: 2.0, c: '#f87171' },
    { n: '雨燕鲑', rar: 1, d: 1, t: 1, w: 2, base: 32, wmin: 0.9, wmax: 2.8, c: '#fb923c' },
    { n: '雾影鲈', rar: 1, d: 2, t: 2, w: 3, base: 34, wmin: 1.2, wmax: 3.6, c: '#c4b5fd' },
    { n: '青鳞鲤', rar: 1, d: 2, t: 0, w: -1, base: 30, wmin: 1.5, wmax: 4.0, c: '#38bdf8' },
    { n: '溪石斑', rar: 1, d: 2, t: 1, w: -1, base: 28, wmin: 0.5, wmax: 1.6, c: '#2dd4bf' },
    { n: '金线鳟', rar: 2, d: 1, t: 2, w: 2, base: 58, wmin: 1.0, wmax: 3.0, c: '#facc15' },
    { n: '月牙鲷', rar: 2, d: 2, t: 3, w: -1, base: 62, wmin: 1.8, wmax: 4.6, c: '#f0abfc' },
    { n: '墨尾鳢', rar: 2, d: 2, t: 3, w: 3, base: 66, wmin: 2.0, wmax: 5.2, c: '#818cf8' },
    { n: '翡翠鲈', rar: 2, d: 0, t: 1, w: 2, base: 55, wmin: 0.7, wmax: 2.2, c: '#34d399' },
    { n: '霜纹鲟', rar: 2, d: 2, t: 0, w: 4, base: 70, wmin: 2.4, wmax: 6.0, c: '#bae6fd' },
    { n: '赤鳍鲶', rar: 2, d: 2, t: 2, w: -1, base: 60, wmin: 1.6, wmax: 4.4, c: '#fca5a5' },
    { n: '星点鲨', rar: 3, d: 2, t: 3, w: 4, base: 140, wmin: 3.0, wmax: 7.5, c: '#67e8f9' },
    { n: '琥珀鲟', rar: 3, d: 2, t: 2, w: 2, base: 150, wmin: 2.8, wmax: 7.0, c: '#fbbf24' },
    { n: '幽蓝鳍', rar: 3, d: 2, t: 3, w: 3, base: 160, wmin: 3.2, wmax: 8.0, c: '#60a5fa' },
    { n: '雷纹鳡', rar: 3, d: 2, t: 0, w: 4, base: 170, wmin: 3.5, wmax: 8.5, c: '#a78bfa' },
    { n: '锦鳞王', rar: 3, d: 1, t: 1, w: 1, base: 180, wmin: 2.6, wmax: 6.8, c: '#fb7185' },
    { n: '月脊龙王', rar: 3, d: 2, t: 3, w: 4, base: 500, wmin: 9.0, wmax: 12.0, c: '#fde047', boss: true }
  ];
  FISH.forEach(function (f, i) { f.id = i; });
  var RAR_NAME = ['常见', '少见', '稀有', '传说'];
  var WEATHER = ['晴', '多云', '雨', '雾', '雷雨'];
  var TIME = ['晨', '午', '昏', '夜'];
  var SPOT = ['浅滩', '礁石', '深溪']; // 决定可达水深上限

  var GEARS = [
    { key: 'rod', n: '鱼竿', desc: '搏鱼力', costs: [0, 60, 180, 460], icons: ['竹竿', '玻纤竿', '碳素竿', '龙骨竿'] },
    { key: 'line', n: '鱼线', desc: '张力上限', costs: [0, 50, 150, 400], icons: ['麻线', '尼龙线', '编织线', '龙丝线'] },
    { key: 'float', n: '浮漂', desc: '咬钩速度', costs: [0, 40, 120, 320], icons: ['木漂', '塑料漂', '电子漂', '灵犀漂'] },
    { key: 'bait', n: '鱼饵', desc: '稀有权重', costs: [0, 70, 200, 500], icons: ['面团', '红虫', '活虾', '秘制饵'] }
  ];

  /* ---------- 运行时状态 ---------- */
  var S = {
    day: 1, weather: 0, time: 0, gold: 80, stamina: 100, maxStam: 100,
    score: 0, market: [], orders: [], casts: 0, caught: 0, escaped: 0,
    phase: 'idle', // idle / charge / wait / fight / result
    power: 0, powerDir: 1, targetX: 0, waitT: 0,
    fish: null, tension: 40, fStam: 100, tug: 0, tugDir: 1, struggleT: 0, struggle: 0, hold: false,
    msg: '', msgT: 0, floatY: 0, ripple: 0, flash: 0
  };
  var running = false, raf = 0, last = 0;

  function rodPower() { return 1 + P.gear.rod * 0.42; }
  function lineMax() { return 100 + P.gear.line * 14; }
  function biteSpeed() { return 1 + P.gear.float * 0.28; }
  function rareBoost() { return P.gear.bait * 0.55; }

  function rollDay(d) {
    S.day = d;
    S.weather = d === 12 ? 4 : d === 1 ? 0 : YG.randInt(5);
    S.time = d === 12 ? 3 : YG.randInt(4);
    S.stamina = S.maxStam;
    S.market = FISH.map(function (f) { return +(0.8 + Math.random() * 0.5).toFixed(2); });
    // 两条委托：指定鱼种，奖励金币
    S.orders = [];
    var pool = FISH.slice(0, 18);
    for (var i = 0; i < 2; i++) {
      var f = pool[YG.randInt(pool.length)];
      S.orders.push({ id: FISH.indexOf(f), n: f.n, need: 1 + YG.randInt(2), got: 0, reward: f.base * (3 + YG.randInt(3)) });
    }
    S.casts = 0; S.caught = 0; S.escaped = 0;
    // BOSS 日提示
    banner(d === 12 ? '第 12 渔日 · 雷雨夜 · 深溪' : ('第 ' + d + ' 渔日 · ' + WEATHER[S.weather] + ' · ' + TIME[S.time]));
  }

  function banner(t) { var b = $('banner'); b.textContent = t; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 1800); }
  function toast(t) { S.msg = t; S.msgT = 1600; }

  function ach(k, name) { if (!P.ach[k]) { P.ach[k] = 1; saveP(); banner('🏅 成就：' + name); YG.note(7); } }

  /* ---------- 抽鱼：条件权重 ---------- */
  function pickFish() {
    var depth = S.depth, cand = [], i, f;
    for (i = 0; i < FISH.length - 1; i++) { // 排除 BOSS
      f = FISH[i];
      if (f.d !== depth) continue;
      if (f.t !== S.time && f.t !== 4) continue;
      if (f.w !== -1 && f.w !== S.weather) continue;
      cand.push(f);
    }
    if (!cand.length) { for (i = 0; i < 5; i++) cand.push(FISH[i]); }
    // 稀有度权重 + 鱼饵加成
    var weights = cand.map(function (x) {
      var base = [100, 46, 18, 6][x.rar];
      if (x.rar >= 1) base *= (1 + rareBoost());
      return base;
    });
    var total = weights.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * total, acc = 0, pick = cand[0];
    for (i = 0; i < cand.length; i++) { acc += weights[i]; if (r <= acc) { pick = cand[i]; break; } }
    return pick;
  }

  function start() {
    S.gold = 80; S.score = 0; S.maxStam = 100;
    if (S.day !== 1) rollDay(1); else rollDay(1);
    running = true;
    $('overlay').classList.add('hidden');
    S.phase = 'idle'; resetCast(); hud(); renderSide();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function resetCast() {
    S.phase = 'idle'; S.power = 0; S.powerDir = 1; S.waitT = 0; S.floatY = 0; S.fish = null; S.hold = false;
  }

  function nextDay() {
    if (S.day >= 12) { finish(false); return; }
    if (S.score > 0) { S.score += 60; } // 收工奖励
    rollDay(S.day + 1); resetCast(); hud(); renderSide();
    toast('新的一天，天气与鱼市已更新');
  }

  function finish(win) {
    running = false;
    var isNew = YG.best(ID + '_best', S.score);
    if (win) ach('dragon', '收服月脊龙王');
    $('ovTitle').textContent = win ? '🐉 龙王收服 · 渔季圆满' : '渔季结束';
    $('ovText').innerHTML = '总分 <b>' + S.score + '</b> · 金币 ' + S.gold + ' · 图鉴 ' + Object.keys(P.dex).length + '/24' +
      (isNew ? ' 🎉 新纪录！' : '') + '<br>最高分将在榜单展示。';
    $('ovAgain').textContent = '再开一季'; $('overlay').classList.remove('hidden'); hud(); renderSide();
    win ? YG.good() : YG.tone(330, .3, 'sine');
  }

  /* ---------- 交互 ---------- */
  function press() {
    if (!running) return;
    if (S.phase === 'idle') { S.phase = 'charge'; S.power = 0; S.powerDir = 1; }
    else if (S.phase === 'charge') { /* 蓄力中由循环处理 */ }
    else if (S.phase === 'wait') { /* 等待咬钩 */ }
    else if (S.phase === 'fight') { S.hold = true; }
  }
  function release() {
    if (!running) return;
    if (S.phase === 'charge') { cast(); }
    else if (S.phase === 'fight') { S.hold = false; }
  }
  function cast() {
    if (S.stamina <= 0) { toast('体力耗尽，请收工进入下一天'); setDepth(S.depth); return; }
    S.phase = 'wait';
    S.targetX = 90 + S.power * (W - 180);
    S.waitT = (1500 + Math.random() * 2200) / biteSpeed(); // 浮点漂更快
    S.floatY = 300; S.ripple = 1;
    S.casts++; S.stamina -= 4;
    toast('抛竿 ' + Math.round(S.power * 100) + '% · 等待咬钩');
    YG.click();
  }
  function hook() {
    var f = pickFish();
    // BOSS：仅第12日深溪夜雷雨
    if (S.day === 12 && S.depth === 2 && S.time === 3 && S.weather === 4 && S.casts >= 2 && Math.random() < 0.6) f = FISH[23];
    S.fish = f;
    S.phase = 'fight';
    S.fStam = 100 + (f.boss ? 140 : f.wmax * 8 + f.rar * 16);
    S.tension = 42; S.tug = f.boss ? 1.3 : 0.7 + f.rar * 0.35;
    S.struggle = f.boss ? 1.5 : 0.5 + f.rar * 0.35;
    S.struggleT = 900 + Math.random() * 900;
    toast('咬钩！' + (f.boss ? '🐉 龙王现身！' : '控制张力搏鱼'));
    YG.tone(f.boss ? 120 : 880, .18, 'square', .08);
    S.flash = 1;
  }
  function landFish() {
    var f = S.fish;
    var w = +(f.wmin + Math.random() * (f.wmax - f.wmin)).toFixed(1);
    var price = Math.round(f.base * S.market[FISH.indexOf(f)] * (0.7 + w / (f.wmax * 1.4)));
    // 记录图鉴
    if (!P.dex[f.id] || w > P.dex[f.id]) { P.dex[f.id] = w; }
    if (w > P.bestFish) { P.bestFish = w; }
    // 委托进度
    S.orders.forEach(function (o) { if (o.id === FISH.indexOf(f)) o.got = Math.min(o.need, o.got + 1); });
    S.gold += price; S.score += price + f.rar * 20 + Math.round(w * 4); S.caught++;
    saveP();
    toast('🎉 ' + (f.boss ? '月脊龙王' : f.n) + ' ' + w + 'kg · 卖出 +' + price + '金');
    ach('first', '第一筐渔获');
    if (f.rar === 3) ach('legend', '传说之鱼');
    YG.good();
    S.flash = 1;
    S.phase = 'result';
    var isBoss = !!f.boss;
    setTimeout(function () {
      if (!running) return;
      if (isBoss) { finish(true); return; }
      if (S.stamina <= 0) { nextDay(); return; }
      resetCast(); hud(); renderSide();
    }, 1100);
  }
  function loseFish(reason) {
    S.escaped++;
    S.stamina -= 6;
    toast(reason + ' · 鱼跑了');
    YG.bad();
    S.phase = 'result';
    setTimeout(function () {
      if (!running) return;
      if (S.stamina <= 0) { nextDay(); return; }
      resetCast(); hud();
    }, 900);
  }

  function update(dt) {
    if (S.msgT > 0) S.msgT -= dt * 1000;
    if (S.flash > 0) S.flash -= dt * 2;
    if (S.ripple > 0) S.ripple -= dt;
    if (S.phase === 'charge') {
      S.power += S.powerDir * dt * 1.15;
      if (S.power >= 1) { S.power = 1; S.powerDir = -1; }
      if (S.power <= 0) { S.power = 0; S.powerDir = 1; }
    } else if (S.phase === 'wait') {
      S.waitT -= dt * 1000;
      S.floatY = 300 + Math.sin(performance.now() / 260) * 3;
      if (S.waitT <= 0) hook();
    } else if (S.phase === 'fight') {
      var f = S.fish;
      // 张力：按住收线推高，松开回落
      S.tension += (S.hold ? 46 : -34) * dt;
      // 鱼的挣扎冲刺
      S.struggleT -= dt * 1000;
      if (S.struggleT <= 0) {
        S.struggle = 1; S.tugDir = Math.random() < .5 ? 1 : -1;
        S.struggleT = 800 + Math.random() * 1100;
        toast(f.boss ? '🐉 龙王发力！反向压杆' : '鱼在冲刺！');
        YG.tone(200, .12, 'sawtooth', .05);
      }
      if (S.struggle > 0) { S.struggle -= dt * 1.2; S.tension += S.tugDir * S.tug * 40 * dt; }
      S.tension = Math.max(0, Math.min(140, S.tension));
      // 体力：只有在安全张力区(30~95)且收线才下降
      if (S.hold && S.tension > 25 && S.tension < 100) S.fStam -= (18 + rodPower() * 8) * dt;
      var lineCap = lineMax();
      if (S.tension >= lineCap) { loseFish('张力爆表·断线'); return; }
      if (S.tension <= 2 && S.fStam < 999) { S.lowT = (S.lowT || 0) + dt; if (S.lowT > 2.2) { loseFish('线太松·脱钩'); return; } }
      else S.lowT = 0;
      if (S.fStam <= 0) landFish();
    }
    // 只读状态镜像（供无障碍/自动化读取，不影响玩法）
    window.__fishState = { phase: S.phase, tension: Math.round(S.tension), fStam: Math.round(S.fStam), score: S.score, day: S.day, caught: S.caught };
  }

  /* ---------- 绘制 ---------- */
  function drawFish(f, x, y, dir, scale, ghost) {
    var s = (f.wmax * 3 + 8) * scale;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
    ctx.globalAlpha = ghost ? .45 : 1;
    ctx.fillStyle = f.c;
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * .5, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(-s - s * .5, -s * .42); ctx.lineTo(-s - s * .5, s * .42); ctx.fill();
    ctx.fillStyle = '#04150d'; ctx.fillRect(s * .45, -s * .18, 3, 3);
    if (f.boss) { ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.moveTo(0, -s * .5); ctx.lineTo(s * .3, -s); ctx.lineTo(s * .5, -s * .45); ctx.fill(); }
    ctx.restore();
  }
  function draw() {
    // 天空随时段/天气
    var sky = [['#fef3c7', '#0f172a'], ['#7dd3fc', '#0b1a2b'], ['#fb923c', '#1a1030'], ['#1e1b4b', '#020617']][S.time];
    var g = ctx.createLinearGradient(0, 0, 0, 250); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 250);
    // 太阳/月亮
    ctx.fillStyle = S.time === 3 ? '#f8fafc' : '#fde68a';
    ctx.beginPath(); ctx.arc(W - 70, 60, 24, 0, 7); ctx.fill();
    // 云/雨
    if (S.weather >= 2) {
      ctx.fillStyle = 'rgba(100,116,139,.5)';
      for (var cx = 0; cx < W; cx += 130) { ctx.beginPath(); ctx.arc(cx + 40, 50 + (cx % 60), 30, 0, 7); ctx.fill(); }
      if (S.weather === 2 || S.weather === 4) {
        ctx.strokeStyle = 'rgba(147,197,253,.5)'; ctx.lineWidth = 1;
        for (var rx = 0; rx < W; rx += 8) { ctx.beginPath(); ctx.moveTo(rx, 90 + (rx % 40)); ctx.lineTo(rx - 4, 120 + (rx % 40)); ctx.stroke(); }
      }
    }
    // 水面
    var wg = ctx.createLinearGradient(0, 250, 0, H); wg.addColorStop(0, '#0e7490'); wg.addColorStop(1, '#082f49');
    ctx.fillStyle = wg; ctx.fillRect(0, 250, W, H - 250);
    ctx.strokeStyle = 'rgba(125,211,252,.12)';
    for (var y = 262; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); for (var x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x / 30 + y) * 2); ctx.stroke(); }
    // 远处山
    ctx.fillStyle = 'rgba(30,41,59,.8)'; ctx.beginPath(); ctx.moveTo(0, 250); ctx.lineTo(120, 180); ctx.lineTo(240, 240); ctx.lineTo(360, 160); ctx.lineTo(520, 245); ctx.lineTo(W, 190); ctx.lineTo(W, 250); ctx.fill();

    // 钓线与浮漂
    var fx = S.phase === 'idle' || S.phase === 'charge' ? W / 2 : S.targetX;
    var fy = S.phase === 'charge' ? 250 - S.power * 60 : (S.phase === 'idle' ? 250 : S.floatY);
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(W / 2, 40); ctx.lineTo(fx, fy); ctx.stroke();
    if (S.phase !== 'idle' && S.phase !== 'charge') {
      ctx.fillStyle = '#f87171'; ctx.beginPath(); ctx.arc(fx, fy, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(fx - 1, fy - 10, 2, 8);
      if (S.ripple > 0) { ctx.strokeStyle = 'rgba(255,255,255,' + S.ripple + ')'; ctx.beginPath(); ctx.arc(fx, fy, 12 + (1 - S.ripple) * 30, 0, 7); ctx.stroke(); }
    }
    // 蓄力条
    if (S.phase === 'charge') {
      ctx.fillStyle = 'rgba(4,20,12,.8)'; ctx.fillRect(W / 2 - 90, 30, 180, 18);
      ctx.fillStyle = S.power > .85 ? '#f87171' : '#a3e635'; ctx.fillRect(W / 2 - 88, 32, 176 * S.power, 14);
      ctx.fillStyle = '#fff'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('蓄力 ' + Math.round(S.power * 100) + '%', W / 2, 43);
    }
    // 搏鱼 UI
    if (S.phase === 'fight' && S.fish) {
      var f = S.fish;
      drawFish(f, W / 2, 210, 1, 1, false);
      // 张力条
      var bx = 60, by = 400, bw = W - 120;
      ctx.fillStyle = 'rgba(2,6,23,.8)'; ctx.fillRect(bx - 6, by - 24, bw + 12, 64);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(bx, by, bw, 18);
      var safe1 = bx + bw * (25 / 140), safe2 = bx + bw * (100 / 140);
      ctx.fillStyle = 'rgba(163,230,53,.35)'; ctx.fillRect(safe1, by, safe2 - safe1, 18);
      ctx.fillStyle = '#f87171'; ctx.fillRect(bx, by, bw, 4);
      var tx = bx + bw * Math.min(1, S.tension / 140);
      ctx.fillStyle = S.tension > 100 ? '#ef4444' : S.tension < 25 ? '#64748b' : '#facc15';
      ctx.fillRect(tx - 3, by - 3, 6, 24);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('张力（按住收线 / 松开放线）', bx, by - 8);
      ctx.textAlign = 'right'; ctx.fillText(Math.round(S.tension) + ' / ' + lineMax(), bx + bw, by - 8);
      // 鱼体力
      ctx.fillStyle = '#334155'; ctx.fillRect(bx, by + 30, bw, 10);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(bx, by + 30, bw * Math.max(0, S.fStam) / (100 + (f.boss ? 140 : f.wmax * 8 + f.rar * 16)), 10);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(f.n + ' · ' + RAR_NAME[f.rar], bx, by + 52);
      if (S.struggle > 0) { ctx.fillStyle = '#f87171'; ctx.textAlign = 'center'; ctx.font = 'bold 16px sans-serif'; ctx.fillText(S.tugDir > 0 ? '冲刺 → 压左' : '冲刺 ← 压右', W / 2, 340); }
    }
    // 消息
    if (S.msgT > 0) { ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(W / 2 - 170, 110, 340, 34); ctx.fillStyle = '#fde047'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(S.msg, W / 2, 127); ctx.textBaseline = 'alphabetic'; }
    // 顶部状态条
    ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(0, 0, W, 26);
    ctx.fillStyle = '#a3e635'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('第' + S.day + '/12日 ' + WEATHER[S.weather] + '·' + TIME[S.time], 8, 17);
    ctx.fillStyle = '#facc15'; ctx.fillText('¥' + S.gold, 150, 17);
    ctx.fillStyle = '#7dd3fc'; ctx.fillText('体力 ' + Math.max(0, Math.ceil(S.stamina)), 230, 17);
    ctx.fillStyle = '#f0abfc'; ctx.textAlign = 'right'; ctx.fillText('水深:' + ['浅','中','深'][S.depth], W - 8, 17);
    if (S.flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (S.flash * .35) + ')'; ctx.fillRect(0, 0, W, H); }
  }

  function loop(ts) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    update(dt); draw();
  }

  /* ---------- HUD / 侧栏 ---------- */
  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = S.gold;
    $('best').textContent = YG.best(ID + '_best') || 0;
    $('fishInfo').textContent = '图鉴 ' + Object.keys(P.dex).length + '/24 · 最大鱼 ' + P.bestFish + 'kg · 渔获 ' + S.caught;
  }
  function renderSide() {
    // 装备
    var gh = '';
    GEARS.forEach(function (G) {
      var lv = P.gear[G.key], cost = G.costs[lv + 1];
      gh += '<div class="shop-item"><div><b>' + G.icons[lv] + '</b> <span class="muted">' + G.desc + '</span> Lv' + lv + '</div>' +
        '<button class="mini-btn" data-gear="' + G.key + '" ' + (cost == null || S.gold < cost ? 'disabled' : '') + '>' + (cost == null ? '满级' : '¥' + cost + ' 升级') + '</button></div>';
    });
    $('gearList').innerHTML = gh;
    // 委托
    var oh = S.orders.map(function (o) {
      return '<div class="order"><span>' + o.n + ' ' + o.got + '/' + o.need + '</span><b>¥' + o.reward + '</b></div>';
    }).join('');
    $('orderList').innerHTML = oh || '<span class="muted">今日无委托</span>';
    // 图鉴
    var dh = FISH.map(function (f, i) {
      var known = P.dex[i] != null;
      return '<div class="dex ' + (known ? 'known' : '') + ' r' + f.rar + '" title="' + (known ? f.n + ' ' + P.dex[i] + 'kg' : '???') + '">' + (known ? f.n.slice(0, 2) : '·') + '</div>';
    }).join('');
    $('dexList').innerHTML = dh;
    $('dexCount').textContent = Object.keys(P.dex).length + '/24';
    // 水深/钓点
    var sh = SPOT.map(function (n, i) {
      return '<button class="spot-btn ' + (S.spot === i ? 'cur' : '') + '" data-spot="' + i + '">' + n + '</button>';
    }).join('');
    $('spotList').innerHTML = sh;
    Array.prototype.forEach.call(document.querySelectorAll('#depthList .depth-btn'), function (b) {
      b.classList.toggle('cur', Number(b.getAttribute('data-depth')) === S.depth);
    });
  }
  function setDepth(d) {
    if (S.spot === 0 && d > 0) { toast('浅滩只能钓浅水'); return; }
    if (S.spot === 1 && d > 1) { toast('礁石最深到中水'); return; }
    S.depth = d; YG.click(); renderSide(); toast('水深 → ' + ['浅','中','深'][d]);
  }
  function claimOrders() {
    S.orders.forEach(function (o) {
      if (o.got >= o.need && !o.done) { o.done = true; S.gold += o.reward; S.score += o.reward; banner('委托完成 +' + o.reward + '金'); YG.good(); }
    });
    hud(); renderSide();
  }

  /* ---------- 事件 ---------- */
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); press(); });
  document.addEventListener('pointerup', function () { release(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === ' ') { if (!e.repeat) press(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { setDepth(Math.max(0, (S.depth || 0) - 1)); e.preventDefault(); }
    if (e.key === 'ArrowDown') { setDepth(Math.min(2, (S.depth || 0) + 1)); e.preventDefault(); }
  });
  document.addEventListener('keyup', function (e) { if (e.key === ' ') release(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  $('nextDayBtn').addEventListener('click', function () { if (running) nextDay(); });
  $('claimBtn').addEventListener('click', claimOrders);
  $('spotList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-spot]'); if (!b) return;
    S.spot = Number(b.getAttribute('data-spot'));
    S.depth = Math.min(S.depth || 0, S.spot);
    renderSide(); toast('钓点 → ' + SPOT[S.spot]);
  });
  $('depthList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-depth]'); if (!b) return;
    setDepth(Number(b.getAttribute('data-depth')));
  });
  $('gearList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gear]'); if (!b || b.disabled) return;
    var key = b.getAttribute('data-gear'), lv = P.gear[key], cost = GEARS.filter(function (g) { return g.key === key; })[0].costs[lv + 1];
    if (cost == null || S.gold < cost) return;
    S.gold -= cost; P.gear[key]++; saveP(); hud(); renderSide();
    toast('升级成功！'); YG.good();
  });

  S.spot = 0; S.depth = 0;
  hud(); renderSide(); draw();
})();
