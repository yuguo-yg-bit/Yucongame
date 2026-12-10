/* 玉国游戏 · 跨栏飞奔：驿路风云 — 12 段驿路 / 跳滑闪避 / 急件与体力 / 山贼追击 */
(function () {
  'use strict';
  var ID = 'barrier-run';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var KEY = ID + '_meta', GROUND = 400;

  var CH = ['中原官道', '江南烟雨', '西域戈壁', '烽火边关'];
  var ACH = [
    { k: 'first', n: '初任信使', d: '送达第一段驿路' }, { k: 'combo20', n: '踏障碍如飞', d: '连过 20 个障碍' },
    { k: 'urgent', n: '一诺千金', d: '一关内送达全部急件' }, { k: 'boss', n: '甩脱山贼', d: '击败一位追击首领' },
    { k: 'clean', n: '毫发无伤', d: '零碰撞完成一关' }, { k: 'all', n: '飞骑信使', d: '跑完全部 12 段驿路' }
  ];
  var UP = [
    { k: 'horse', n: '骏马', ic: '🐎', max: 5, cost: function (l) { return 140 + l * 90; } },
    { k: 'jump', n: '轻功', ic: '🦘', max: 4, cost: function (l) { return 160 + l * 100; } },
    { k: 'water', n: '水囊', ic: '💧', max: 4, cost: function (l) { return 130 + l * 80; } },
    { k: 'charm', n: '护身符', ic: '🧿', max: 3, cost: function (l) { return 220 + l * 140; } }
  ];

  function loadMeta() {
    var m = { level: 1, stars: {}, coins: 0, up: { horse: 0, jump: 0, water: 0, charm: 0 }, ach: {}, total: 0, bestDist: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.coins = p.coins || 0; m.up = p.up || m.up; m.ach = p.ach || {}; m.total = p.total || 0; m.bestDist = p.bestDist || 0; } } catch (e) {}
    return m;
  }
  var meta = loadMeta();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var S = null, running = false, raf = 0, last = 0, toastT = 0, shake = 0;

  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1900); }
  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function cfg() {
    var lv = S.level;
    return {
      target: 600 + lv * 110,
      time: Math.min(70, 48 + lv),
      speed: (290 + lv * 8) * (1 + meta.up.horse * .08),
      spawn: Math.max(.68, 1.6 - lv * .065),
      needScroll: Math.min(4, 1 + Math.floor(lv / 4)),
      boss: lv % 4 === 0,
      weather: Math.floor((lv - 1) / 3)
    };
  }
  function hud() {
    $('score').textContent = meta.total + (S ? Math.floor(S.score) : 0);
    $('extra').textContent = S ? (Math.floor(S.dist) + 'm') : '--';
    $('res').textContent = S ? ('💧' + Math.round(S.stam) + ' ⭐' + S.rep + ' 📜' + S.delivered + '/' + S.scrollNeed) : '--';
    $('best').textContent = YG.best(ID) || '--';
  }
  function renderBench() {
    var map = '';
    for (var i = 1; i <= 12; i++) {
      var cls = meta.stars[i] ? 'on' : (i === meta.level ? 'now' : '');
      map += '<span class="' + cls + '" title="第' + i + '关">' + (meta.stars[i] || i) + '</span>';
    }
    $('lvMap').innerHTML = map;
    $('lvInfo').innerHTML = '<b>' + (meta.level > 12 ? '全部驿路贯通' : '驿站 ' + meta.level + '/12 · ' + CH[Math.min(3, Math.floor((meta.level - 1) / 3))]) + '</b><br>' +
      '铜钱 ' + meta.coins + ' · 最远 ' + meta.bestDist + 'm · 成就 ' + Object.keys(meta.ach).length + '/' + ACH.length;
    var ups = '';
    UP.forEach(function (u) {
      var lv = meta.up[u.k], cost = u.cost(lv);
      ups += '<button data-up="' + u.k + '"' + (lv >= u.max || meta.coins < cost ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' L' + lv + '<small>' + (lv >= u.max ? '满级' : '🪙' + cost) + '</small></button>';
    });
    $('upList').innerHTML = ups;
    var aw = '';
    ACH.forEach(function (a) { aw += '<span class="' + (meta.ach[a.k] ? 'got' : '') + '" title="' + a.d + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + a.n + '</span>'; });
    $('achList').innerHTML = aw;
  }
  function spawn() {
    var lv = S.level, r = Math.random();
    var type = r < .48 ? 'hurdle' : r < .7 ? 'bar' : r < .86 ? 'rock' : 'gap';
    if (lv < 4 && type === 'bar') type = 'hurdle';
    if (lv < 7 && type === 'gap') type = 'hurdle';
    S.obs.push({ type: type, x: W + 30, w: type === 'gap' ? 68 + Math.random() * 34 : 26 + Math.random() * 14, h: 34 + Math.random() * 28, passed: false });
  }
  function spawnScroll() {
    var y = Math.random() < .5 ? GROUND - 130 : GROUND - 60;
    S.items.push({ type: 'scroll', x: W + 20, y: y, ttl: 13 - Math.min(4, S.level * .3), got: false });
  }
  function startLevel() {
    var cf;
    S = { level: Math.min(12, meta.level), dist: 0, score: 0, stam: 100 + meta.up.water * 20, maxStam: 100 + meta.up.water * 20,
      rep: 100, hits: 0, combo: 0, coins: 0, delivered: 0, scrollNeed: 0, jumpY: 0, jumpV: 0, slide: 0, sprint: false,
      obs: [], items: [], spawnT: .8, scrollT: 3, time: 0, chase: 100, wave: 0, shield: meta.up.charm, invuln: 0 };
    cf = cfg();
    S.time = cf.time; S.scrollNeed = cf.needScroll;
    running = true; $('overlay').classList.add('hidden'); $('bench').classList.add('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); hud();
  }
  function jump() {
    if (!running || S.jumpY > 0 || S.slide > 0) return;
    S.jumpV = -560 - meta.up.jump * 22; YG.tone(520, .08, 'square', .05);
  }
  function slide() {
    if (!running) return;
    S.slide = .55; YG.tone(210, .08, 'triangle', .04);
  }
  function hit() {
    S.invuln = 1;
    if (S.shield > 0) { S.shield--; toast('🧿 护身符挡下一次碰撞'); YG.tone(720, .12, 'sine', .06); return; }
    S.hits++; S.rep -= 12; S.combo = 0; shake = 1; YG.bad();
    if (S.chase > 0) S.chase -= 22;
    toast('💥 碰撞！信誉 -12' + (S.chase > 0 ? '，追兵逼近' : ''));
    if (S.hits >= 3 || S.rep <= 0 || (S.chase > 0 && S.chase <= 0)) finish(false);
  }
  function finish(pass) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var cf = cfg(), stars = 0;
    if (pass) {
      stars = S.rep >= 80 && S.hits === 0 && S.time > 8 ? 3 : S.rep >= 50 ? 2 : 1;
      var gain = S.coins + 40 + S.level * 8 + stars * 20;
      meta.coins += gain;
      var pts = Math.round(S.score + stars * 120 + S.delivered * 40);
      meta.total += pts;
      meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
      meta.bestDist = Math.max(meta.bestDist, Math.floor(S.dist));
      YG.best(ID, meta.total);
      if (S.level === 1) ach('first');
      if (S.combo >= 20) ach('combo20');
      if (S.delivered >= S.scrollNeed && S.scrollNeed > 0) ach('urgent');
      if (S.hits === 0) ach('clean');
      if (cf.boss) ach('boss');
      if (S.level >= 12) ach('all');
      meta.level = Math.min(13, S.level + 1);
      save(); YG.good();
      $('ovTitle').textContent = S.level === 12 ? '🏆 边关捷报！' : '📮 抵达第 ' + S.level + ' 座驿站';
      $('ovText').textContent = '★'.repeat(stars) + '　送达急件 ' + S.delivered + '/' + S.scrollNeed + '　碰撞 ' + S.hits + '　+' + gain + ' 铜钱';
    } else {
      meta.coins = Math.floor(meta.coins * .5); save(); YG.bad();
      $('ovTitle').textContent = S.rep <= 0 ? '📉 信誉扫地' : S.chase > 0 && S.chase <= 0 ? '🗡️ 被山贼追上' : S.hits >= 3 ? '💥 人仰马翻' : '⌛ 误了时限';
      $('ovText').textContent = '跑到 ' + Math.floor(S.dist) + 'm / 目标 ' + cf.target + 'm。铜钱保留一半。';
    }
    $('ovAgain').textContent = pass ? (S.level >= 12 ? '再跑一趟' : '前往下一站') : '重跑本关';
    $('ovBtn2').textContent = '返回驿馆'; $('ovBtn2').classList.remove('hidden');
    $('overlay').classList.remove('hidden'); hud(); renderBench();
  }
  function playerBox() {
    var sliding = S.slide > 0, h = sliding ? 24 : 46;
    return { x: 150, y: GROUND - h - S.jumpY, w: 32, h: h };
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    var cf = cfg();
    S.time -= dt; if (S.time <= 0) { finish(false); return; }
    S.jumpV += 1750 * dt; S.jumpY += S.jumpV * dt; if (S.jumpY < 0) S.jumpY = 0;
    S.slide = Math.max(0, S.slide - dt);
    var spd = cf.speed * (S.sprint ? 1.5 : 1) * (S.stam <= 0 ? .6 : 1);
    S.dist += spd * dt / 8;
    S.stam = Math.max(0, S.stam - (S.sprint ? 8.5 : 2.5) * dt);
    S.score += spd * dt / 8 * (S.sprint ? 2 : 1);
    if (cf.boss) { S.chase = Math.min(100, S.chase + (S.sprint ? 7 : 1.5) * dt); if (S.chase <= 0) { finish(false); return; } }
    S.spawnT -= dt;
    if (S.spawnT <= 0) { S.spawnT = cf.spawn * (.75 + Math.random() * .5); spawn(); }
    S.scrollT -= dt;
    if (S.scrollT <= 0) { S.scrollT = 7 + Math.random() * 6; if (S.delivered < S.scrollNeed) spawnScroll(); }
    var pb = playerBox();
    for (var i = S.obs.length - 1; i >= 0; i--) {
      var o = S.obs[i]; o.x -= spd * dt;
      if (!o.passed && o.x + o.w < pb.x) {
        o.passed = true; S.combo++; S.score += 12 + S.combo * 3;
        if (S.combo >= 20) ach('combo20');
      }
      var overlap = pb.x + pb.w > o.x && pb.x < o.x + o.w;
      if (S.invuln > 0) overlap = false;
      if (overlap && o.type !== 'gap') {
        var bad = o.type === 'bar' ? S.slide <= 0 : pb.y + pb.h > GROUND - o.h + 10;
        if (bad) { hit(); if (!running) return; }
      } else if (overlap && o.type === 'gap') {
        if (S.jumpY < 12) { hit(); if (!running) return; }
      }
      if (o.x + o.w < -20) S.obs.splice(i, 1);
    }
    for (var j = S.items.length - 1; j >= 0; j--) {
      var it = S.items[j]; it.x -= spd * dt; it.ttl -= dt;
      if (it.ttl <= 0 && it.type === 'scroll') { S.rep -= 10; toast('📜 急件超时，信誉 -10'); if (S.rep <= 0) { finish(false); return; } S.items.splice(j, 1); continue; }
      var ix = pb.x + pb.w / 2, iy = pb.y + pb.h / 2;
      if (Math.abs(it.x - ix) < 30 && Math.abs(it.y - iy) < 42) {
        if (it.type === 'scroll') { S.delivered++; S.score += 180; S.rep = Math.min(100, S.rep + 2); if (cf.boss) S.chase = Math.min(100, S.chase + 12); YG.good(); toast('📜 急件送达 +180'); }
        else if (it.type === 'water') { S.stam = Math.min(S.maxStam, S.stam + 25); YG.tone(660, .1, 'sine', .05); toast('💧 体力 +25'); }
        else { S.coins++; S.score += 40; YG.tone(880, .07, 'sine', .05); }
        S.items.splice(j, 1);
      } else if (it.x < -20) S.items.splice(j, 1);
    }
    if (cf.boss && S.wave < 2 && S.dist > cf.target * (S.wave + 1) / 3) { S.wave++; spawn(); spawn(); toast('⚔️ 山贼第 ' + (S.wave + 1) + ' 波猛攻！'); }
    if (S.dist >= cf.target) finish(true);
    shake = Math.max(0, shake - dt * 2);
    S.invuln = Math.max(0, S.invuln - dt);
    hud(); draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    if (!S) return;
    c.save();
    if (shake > 0) c.translate((Math.random() - .5) * 10 * shake, (Math.random() - .5) * 8 * shake);
    var sky = ['#12202a', '#1b2638', '#2b2030', '#2a1212'][cfg().weather];
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(250,204,21,.18)'; c.beginPath(); c.arc(690, 90, 40, 0, Math.PI * 2); c.fill();
    for (var m = 0; m < 3; m++) {
      c.fillStyle = 'rgba(255,255,255,' + (.04 + m * .02) + ')';
      var off = (S.dist * (m + 1) * 2) % 300;
      for (var k = -1; k < 4; k++) { c.beginPath(); c.moveTo(k * 300 - off, GROUND); c.lineTo(k * 300 - off + 130, 190 + m * 40); c.lineTo(k * 300 - off + 270, GROUND); c.fill(); }
    }
    c.fillStyle = cfg().weather === 3 ? '#301a16' : '#123522'; c.fillRect(0, GROUND, W, H - GROUND);
    c.strokeStyle = 'rgba(163,230,53,.35)'; c.lineWidth = 2;
    for (var g = 0; g < 16; g++) { var gx = (g * 70 - (S.dist * 6) % 70); c.beginPath(); c.moveTo(gx, GROUND + 6); c.lineTo(gx - 24, H); c.stroke(); }
    if (cfg().weather === 1) { c.strokeStyle = 'rgba(160,200,255,.35)'; for (var r = 0; r < 40; r++) { var rx = (r * 53 + performance.now() * .3) % W, ry = (r * 91 + performance.now() * .55) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 14); c.stroke(); } }
    if (cfg().weather === 2) { c.fillStyle = 'rgba(220,180,120,.13)'; for (var s = 0; s < 30; s++) { var sx = (s * 71 + performance.now() * .4) % W, sy = (s * 137) % H; c.fillRect(sx, sy, 22, 2); } }
    S.obs.forEach(function (o) {
      if (o.type === 'gap') { c.fillStyle = '#0b0f0e'; c.fillRect(o.x, GROUND - 4, o.w, 34); c.strokeStyle = '#ef4444'; c.strokeRect(o.x, GROUND - 4, o.w, 34); return; }
      if (o.type === 'bar') { c.fillStyle = '#dc2626'; c.fillRect(o.x, GROUND - 150, o.w, 12); c.fillStyle = '#7f1d1d'; c.fillRect(o.x, GROUND - 150, 6, 60); c.fillRect(o.x + o.w - 6, GROUND - 150, 6, 60); return; }
      c.fillStyle = o.type === 'rock' ? '#64748b' : '#b45309'; c.fillRect(o.x, GROUND - o.h, o.w, o.h);
      c.fillStyle = o.type === 'rock' ? '#94a3b8' : '#fbbf24'; c.fillRect(o.x, GROUND - o.h, o.w, 6);
    });
    S.items.forEach(function (it) {
      c.font = '26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(it.type === 'scroll' ? '📜' : it.type === 'water' ? '💧' : '🪙', it.x, it.y);
      if (it.type === 'scroll') { c.fillStyle = it.ttl < 4 ? '#ef4444' : '#fde68a'; c.font = '11px sans-serif'; c.fillText(Math.ceil(it.ttl) + 's', it.x, it.y - 22); }
    });
    var pb = playerBox();
    c.fillStyle = S.slide > 0 ? '#f59e0b' : '#a3e635'; c.fillRect(pb.x, pb.y, pb.w, pb.h);
    c.fillStyle = '#166534'; c.fillRect(pb.x - 3, pb.y + pb.h, pb.w + 6, 8);
    c.fillStyle = '#04150d'; c.beginPath(); c.arc(pb.x + 23, pb.y + 10, 3, 0, Math.PI * 2); c.fill();
    if (S.sprint) { c.fillStyle = 'rgba(253,224,71,.5)'; for (var d = 0; d < 4; d++) c.fillRect(pb.x - 20 - d * 16, pb.y + 16 + d * 6, 12, 3); }
    if (cfg().boss) {
      c.fillStyle = '#7f1d1d'; c.font = '40px sans-serif'; c.textAlign = 'left'; c.fillText('🗡️', 12, GROUND - 24);
      c.fillStyle = '#ef4444'; c.fillRect(12, GROUND + 12, 120, 7);
      c.fillStyle = '#22c55e'; c.fillRect(12, GROUND + 12, 120 * Math.max(0, S.chase) / 100, 7);
      c.fillStyle = '#fca5a5'; c.font = '12px sans-serif'; c.fillText('追兵', 12, GROUND + 36);
    }
    c.textAlign = 'center'; c.fillStyle = '#e9f7ef'; c.font = '13px sans-serif';
    c.fillText('距离 ' + Math.floor(S.dist) + '/' + cfg().target + 'm　时间 ' + Math.ceil(S.time) + 's　连击 x' + S.combo + (S.sprint ? '　🏃冲刺中' : ''), W / 2, 26);
    c.fillStyle = S.stam < 25 ? '#ef4444' : '#38bdf8'; c.fillRect(300, 36, 200, 6);
    c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(300 + 200 * S.stam / S.maxStam, 36, 200 * (1 - S.stam / S.maxStam), 6);
    c.restore();
  }
  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  cv.addEventListener('pointerdown', function (e) { YG.click(); var p = ptr(e); if (p.y > H * .62) slide(); else jump(); });
  window.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'ArrowUp') { jump(); e.preventDefault(); }
    if (e.key === 'ArrowDown') { slide(); e.preventDefault(); }
    if (e.key === 'Shift') S && (S.sprint = true);
  });
  window.addEventListener('keyup', function (e) { if (e.key === 'Shift' && S) S.sprint = false; });
  $('sprintBtn').addEventListener('pointerdown', function (e) { e.preventDefault(); if (S) S.sprint = true; });
  $('sprintBtn').addEventListener('pointerup', function () { if (S) S.sprint = false; });
  $('sprintBtn').addEventListener('pointerleave', function () { if (S) S.sprint = false; });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(); });
  $('newBtn').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); startLevel(); });
  $('ovBtn2').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('upList').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-up]'); if (!b) return;
    var k = b.getAttribute('data-up'), u = UP.filter(function (x) { return x.k === k; })[0], lv = meta.up[k];
    if (lv >= u.max || meta.coins < u.cost(lv)) return;
    meta.coins -= u.cost(lv); meta.up[k]++; save(); YG.good(); toast('⬆️ ' + u.n + ' 升到 L' + meta.up[k]); hud(); renderBench();
  });
  renderBench(); hud(); draw();
})();
