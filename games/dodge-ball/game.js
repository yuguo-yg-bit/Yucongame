/* 玉国游戏 · 弹幕试炼场：天球十二试炼
 * 12 关弹幕闯关 / 擦弹能量 / 连击倍率 / 护盾缓时清屏道具 / 天赋 / BOSS 三阶段 */
(function () {
  'use strict';
  var ID = 'dodge-ball';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_db_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_db_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    stars: jload('stars', {}), tal: jload('tal', { life: 0, energy: 0, guard: 0 }), ach: jload('ach', {}),
    spent: jload('spent', 0)
  };
  function saveP() { jsave('stars', P.stars); jsave('tal', P.tal); jsave('ach', P.ach); jsave('spent', P.spent); }
  function totalStars() { var n = 0; for (var k in P.stars) n += P.stars[k]; return n; }
  function availStars() { return Math.max(0, totalStars() - P.spent); }
  function ach(k, n) { if (!P.ach[k]) { P.ach[k] = 1; saveP(); banner('🏅 ' + n); YG.note(7); } }

  var LEVELS = [
    { n: '木球初落', dur: 12, rate: 620, kinds: ['straight'], goal: 800 },
    { n: '斜风细雨', dur: 14, rate: 540, kinds: ['straight', 'diag'], goal: 1400 },
    { n: '双球夹击', dur: 15, rate: 470, kinds: ['straight', 'diag'], goal: 2000, twin: true },
    { n: '折线迷踪', dur: 16, rate: 430, kinds: ['zig'], goal: 2600 },
    { n: '追魂弹', dur: 16, rate: 400, kinds: ['straight', 'homing'], goal: 3200 },
    { n: '箭雨连绵', dur: 18, rate: 330, kinds: ['diag', 'zig'], goal: 4000, twin: true },
    { n: '轻重交错', dur: 18, rate: 340, kinds: ['straight', 'big'], goal: 4800 },
    { n: '八方来球', dur: 20, rate: 300, kinds: ['diag', 'homing', 'zig'], goal: 5800, twin: true },
    { n: '怒涛弹幕', dur: 20, rate: 260, kinds: ['zig', 'homing', 'big'], goal: 6800, twin: true },
    { n: '天罗地网', dur: 22, rate: 240, kinds: ['diag', 'zig', 'homing'], goal: 8000, twin: true },
    { n: '尊者前夜', dur: 22, rate: 220, kinds: ['straight', 'diag', 'zig', 'homing', 'big'], goal: 9200, twin: true },
    { n: '天球尊者', dur: 26, rate: 200, kinds: ['straight', 'diag', 'zig', 'homing', 'big'], goal: 12000, boss: true }
  ];

  var S = {
    level: 0, score: 0, lives: 3, energy: 0, combo: 0, comboTimer: 0,
    t: 0, spawnT: 0, balls: [], particles: [], shield: 0, slow: 0,
    player: { x: W / 2, y: H - 70 }, keys: {}, running: false,
    grazed: {}, shake: 0, flash: 0,
    boss: null, bossPhase: 0
  };
  var raf = 0, last = 0, ovNext = function () { startLevel(S.level); };

  function banner(t) { var b = $('banner'); b.textContent = t; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 1600); }
  function comboMul() { return Math.min(3, 1 + S.combo * 0.08); }

  function startLevel(lv) {
    S.level = lv; var L = LEVELS[lv];
    S.score = 0; S.lives = 3 + P.tal.life; S.energy = 0; S.combo = 0; S.comboTimer = 0;
    S.t = 0; S.spawnT = 600; S.balls = []; S.particles = []; S.shield = 0; S.slow = 0;
    S.player.x = W / 2; S.player.y = H - 70; S.grazed = {}; S.shake = 0; S.flash = 0;
    S.boss = L.boss ? { hp: 100, max: 100, phase: 0, t: 0 } : null; S.bossPhase = 0;
    S.running = true; $('overlay').classList.add('hidden');
    banner(L.boss ? '⚠ 最终试炼 · 天球尊者' : '第 ' + (lv + 1) + ' 试炼 · ' + L.n);
    hud(); renderSide();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function restart() { startLevel(S.level); }

  function spawnBall(kind) {
    var L = LEVELS[S.level], speed = (150 + S.level * 12) * (0.9 + Math.random() * 0.35);
    var b = {
      kind: kind, x: 30 + Math.random() * (W - 60), y: -20, vx: 0, vy: speed,
      r: 11, spin: Math.random() * 6, grazed: false, t: 0
    };
    if (kind === 'diag') { b.vx = (Math.random() < .5 ? -1 : 1) * speed * 0.55; b.r = 10; }
    else if (kind === 'zig') { b.vx = (Math.random() < .5 ? -1 : 1) * speed * 0.7; b.r = 10; }
    else if (kind === 'big') { b.vy = speed * 0.7; b.r = 22; }
    else if (kind === 'homing') { b.vy = speed * 0.85; b.r = 9; }
    S.balls.push(b);
  }
  function useItem(type) {
    if (!S.running) return;
    if (type === 'shield') { if (S.energy < 30 || S.shield > 0) { toast('能量不足或已有护盾'); return; } S.energy -= 30; S.shield = 6; banner('🛡 护盾展开'); YG.tone(520, .15, 'sine', .07); }
    else if (type === 'slow') { if (S.energy < 40) { toast('能量不足'); return; } S.energy -= 40; S.slow = 3.2; banner('⏳ 时间减缓'); YG.tone(340, .25, 'triangle', .07); }
    else if (type === 'clear') { if (S.energy < 100) { toast('能量不足'); return; } S.energy -= 100; S.balls.forEach(function (b) { burst(b.x, b.y, '#f472b6'); }); S.balls = []; banner('💥 清屏！'); YG.tone(180, .3, 'sawtooth', .09); if (S.boss) S.boss.hp -= 12; }
    hud();
  }
  function toast(t) { banner(t); }
  function burst(x, y, color) { for (var i = 0; i < 8; i++) { var a = Math.random() * 6.28, s = 40 + Math.random() * 90; S.particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 1, color: color }); } }

  function hitPlayer() {
    if (S.shield > 0) { S.shield = 0; banner('护盾挡下！'); YG.tone(600, .12, 'sine', .06); return; }
    if (P.tal.guard > 0 && S.combo > 0) { S.combo = Math.max(0, S.combo - 5); }
    else S.combo = 0;
    S.lives--; S.shake = 1; S.flash = 1; YG.bad();
    if (S.lives <= 0) endLevel(false);
  }
  function addEnergy(n) { S.energy = Math.min(100, S.energy + n * (1 + P.tal.energy * 0.25)); }

  function update(dt) {
    var L = LEVELS[S.level], slowMul = S.slow > 0 ? 0.4 : 1;
    if (S.shield > 0) S.shield -= dt; if (S.slow > 0) S.slow -= dt;
    if (S.shake > 0) S.shake -= dt * 3; if (S.flash > 0) S.flash -= dt * 2.5;
    if (S.comboTimer > 0) { S.comboTimer -= dt; if (S.comboTimer <= 0 && S.combo > 0) { S.combo = Math.max(0, S.combo - 1); S.comboTimer = 1.2; } }
    // 移动
    var dir = 0; if (S.keys.left || S.keys.a) dir -= 1; if (S.keys.right || S.keys.d) dir += 1;
    S.player.x = Math.max(16, Math.min(W - 16, S.player.x + dir * 300 * dt));
    // 时间推进
    S.t += dt;
    // 生成弹幕
    if (S.boss) {
      // BOSS 三阶段
      var ratio = S.boss.hp / S.boss.max;
      S.boss.phase = ratio > 0.66 ? 0 : ratio > 0.33 ? 1 : 2;
      S.boss.t -= dt;
      if (S.boss.t <= 0) {
        S.boss.t = [0.75, 0.55, 0.38][S.boss.phase];
        if (S.boss.phase === 0) { // 扇形
          for (var k = -2; k <= 2; k++) { S.balls.push({ kind: 'diag', x: W / 2, y: 60, vx: k * 55, vy: 150, r: 10, spin: 0, grazed: false, t: 0 }); }
        } else if (S.boss.phase === 1) { // 追踪 + 折线
          spawnBall('homing'); spawnBall('zig');
        } else { // 爆发
          for (var q = 0; q < 6; q++) spawnBall(['straight','diag','big'][q % 3]);
        }
      }
      // BOSS 随时间缓慢回血压力：玩家靠擦弹清弹伤它
      S.balls.forEach(function (b) { if (b._bossHit) return; });
    } else if (S.t < L.dur) {
      S.spawnT -= dt * 1000;
      if (S.spawnT <= 0) {
        spawnBall(L.kinds[YG.randInt(L.kinds.length)]);
        if (L.twin && Math.random() < 0.5) spawnBall(L.kinds[YG.randInt(L.kinds.length)]);
        S.spawnT = L.rate * (0.8 + Math.random() * 0.4);
      }
    }
    // 弹幕更新
    for (var i = S.balls.length - 1; i >= 0; i--) {
      var b = S.balls[i]; b.t += dt;
      var m = slowMul;
      if (b.kind === 'homing') { var ax = (S.player.x - b.x) * 1.2; b.vx += ax * dt; b.vx = Math.max(-120, Math.min(120, b.vx)); }
      if (b.kind === 'zig') { b.vx = Math.sin(b.t * 5) * 110; }
      b.x += b.vx * dt * m; b.y += b.vy * dt * m; b.spin += dt * 4;
      if (b.x < 10 || b.x > W - 10) { b.vx *= -1; b.x = Math.max(10, Math.min(W - 10, b.x)); }
      // 碰撞判定
      var d = Math.hypot(b.x - S.player.x, b.y - S.player.y);
      var hitR = b.r + 13;
      if (d < hitR) { S.balls.splice(i, 1); burst(b.x, b.y, '#f87171'); hitPlayer(); if (!S.running) return; continue; }
      // 擦弹
      if (!b.grazed && d < hitR + 26) {
        b.grazed = true; S.combo++; S.comboTimer = 1.6;
        addEnergy(2.5); S.score += Math.round(12 * comboMul());
        burst(b.x, b.y, '#a3e635'); YG.tone(880, .04, 'sine', .03);
        if (S.boss) { S.boss.hp -= 1.2; }
      }
      if (b.y > H + 30) {
        S.balls.splice(i, 1);
        if (!S.boss) { S.combo++; S.comboTimer = 1.4; S.score += Math.round(8 * comboMul()); addEnergy(0.8); }
        continue;
      }
    }
    // BOSS 血归零
    if (S.boss && S.boss.hp <= 0) { S.score += 5000; endLevel(true); return; }
    // 粒子
    for (var pi = S.particles.length - 1; pi >= 0; pi--) {
      var p = S.particles[pi]; p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt * 2;
      if (p.t <= 0) S.particles.splice(pi, 1);
    }
    // 关卡结束条件
    if (!S.boss && S.t >= L.dur) { S.balls = []; endLevel(S.score >= L.goal); }
    hud();
  }

  function endLevel(win) {
    if (!S.running) return;
    S.running = false;
    var L = LEVELS[S.level];
    var isBossWin = S.boss && win;
    var st = win ? (S.score >= L.goal * 1.4 ? 3 : S.score >= L.goal * 1.1 ? 2 : 1) : 0;
    if (win && st > (P.stars[S.level] || 0)) { P.stars[S.level] = st; saveP(); }
    S.score += win ? 300 + st * 200 : 0;
    var isNew = YG.best(ID + '_best', S.score);
    if (isBossWin) ach('dragon', '击败天球尊者');
    if (win && S.combo >= 60) ach('combo', '六十连击');
    var canNext = win && S.level < 11;
    $('ovTitle').textContent = isBossWin ? '🏆 天球尊者伏诛' : win ? '✅ 试炼通过' : '❌ 试炼失败';
    $('ovText').innerHTML = '得分 <b>' + S.score + '</b> · 最高连击 ' + S.combo + ' · ' +
      (win ? '评级 ' + '⭐'.repeat(st) : '未达目标 ' + L.goal) + (isNew ? '<br>🎉 新纪录！' : '');
    if (canNext) { $('ovAgain').textContent = '进入第 ' + (S.level + 2) + ' 试炼'; ovNext = function () { startLevel(S.level + 1); }; }
    else if (isBossWin) { $('ovAgain').textContent = '再战十二试炼'; ovNext = function () { startLevel(0); }; }
    else { $('ovAgain').textContent = '重试本关'; ovNext = restart; }
    $('overlay').classList.remove('hidden'); hud(); renderSide();
    win ? YG.good() : YG.bad();
  }

  function draw() {
    ctx.save();
    if (S.shake > 0) ctx.translate((Math.random() - .5) * 12 * S.shake, (Math.random() - .5) * 12 * S.shake);
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1220'); g.addColorStop(1, '#131a2b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(148,163,184,.06)'; for (var y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // BOSS
    if (S.boss) {
      ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.arc(W / 2, 55, 30, 0, 7); ctx.fill();
      ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('尊', W / 2, 55);
      ctx.fillStyle = '#450a0a'; ctx.fillRect(W / 2 - 100, 16, 200, 8);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(W / 2 - 100, 16, 200 * Math.max(0, S.boss.hp / S.boss.max), 8);
      ctx.fillStyle = '#fecaca'; ctx.font = '11px sans-serif'; ctx.fillText('阶段 ' + ['Ⅰ','Ⅱ','Ⅲ'][S.boss.phase], W / 2, 40);
    }
    // 弹幕
    S.balls.forEach(function (b) {
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.spin);
      var col = b.kind === 'big' ? '#f97316' : b.kind === 'homing' ? '#c084fc' : b.kind === 'zig' ? '#38bdf8' : b.kind === 'diag' ? '#facc15' : '#f87171';
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-b.r * .3, -b.r * .3, b.r * .25, 0, 7); ctx.fill();
      ctx.restore();
      if (b.grazed) { ctx.strokeStyle = 'rgba(163,230,53,.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 24, 0, 7); ctx.stroke(); }
    });
    // 粒子
    S.particles.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.t); ctx.fillStyle = p.color; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); ctx.globalAlpha = 1; });
    // 玩家
    if (S.shield > 0) { ctx.strokeStyle = 'rgba(96,165,250,' + (0.5 + Math.sin(S.t * 8) * .3) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(S.player.x, S.player.y, 26, 0, 7); ctx.stroke(); }
    ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(S.player.x, S.player.y, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#052e16'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('忍', S.player.x, S.player.y);
    // 顶部
    ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(S.boss ? 'BOSS 战' : ('进度 ' + Math.min(100, Math.round(S.t / LEVELS[S.level].dur * 100)) + '% · 目标 ' + LEVELS[S.level].goal), 8, 12);
    ctx.textAlign = 'right'; ctx.fillText('护体 ' + '❤'.repeat(Math.max(0, S.lives)), W - 8, 12);
    if (S.slow > 0) { ctx.fillStyle = '#7dd3fc'; ctx.textAlign = 'center'; ctx.fillText('⏳ 缓时 ' + S.slow.toFixed(1) + 's', W / 2, 12); }
    ctx.textBaseline = 'alphabetic';
    if (S.flash > 0) { ctx.fillStyle = 'rgba(239,68,68,' + (S.flash * .4) + ')'; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
  }
  function loop(ts) {
    if (!S.running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    update(dt); draw();
  }

  function hud() {
    $('score').textContent = S.score; $('combo').textContent = '×' + comboMul().toFixed(1);
    $('energy').textContent = Math.round(S.energy); $('life').textContent = S.lives;
    $('best').textContent = YG.best(ID + '_best') || 0;
    $('lvTag').textContent = '第 ' + (S.level + 1) + ' 试炼 · ' + LEVELS[S.level].n;
    $('lvTag').classList.toggle('boss', !!LEVELS[S.level].boss);
  }
  function renderSide() {
    $('lvGrid').innerHTML = LEVELS.map(function (L, i) {
      var lock = i > 0 && !(P.stars[i - 1] > 0);
      var cls = 'lv' + (i === S.level ? ' cur' : '') + (lock ? ' lock' : '') + (L.boss ? ' boss' : '');
      return '<div class="' + cls + '" data-lv="' + i + '">' + (i + 1) + '<span class="s">' + (P.stars[i] ? '⭐'.repeat(P.stars[i]) : '') + '</span></div>';
    }).join('');
    $('tLife').textContent = 'Lv' + P.tal.life; $('tEnergy').textContent = 'Lv' + P.tal.energy; $('tGuard').textContent = 'Lv' + P.tal.guard;
  }

  /* events */
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { S.keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { S.keys.right = true; e.preventDefault(); }
    if (k === '1') useItem('shield'); if (k === '2') useItem('slow'); if (k === '3') useItem('clear');
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') S.keys.left = false;
    if (k === 'arrowright' || k === 'd') S.keys.right = false;
  });
  cv.addEventListener('pointerdown', function (e) { movePlayer(e); });
  cv.addEventListener('pointermove', function (e) { if (e.buttons) movePlayer(e); });
  function movePlayer(e) { var r = cv.getBoundingClientRect(); S.player.x = Math.max(16, Math.min(W - 16, (e.clientX - r.left) / r.width * W)); }
  $('newBtn').addEventListener('click', function () { YG.click(); ovNext = restart; restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); ovNext(); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-item]'), function (b) { b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); }); });
  $('lvGrid').addEventListener('click', function (e) {
    var el = e.target.closest('[data-lv]'); if (!el || el.classList.contains('lock')) return;
    var i = Number(el.getAttribute('data-lv')); YG.click(); ovNext = function () { startLevel(i); }; startLevel(i);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-tal]'), function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-tal');
      if (P.tal[k] >= 3) { toast('已满级'); return; }
      var cost = 2 + P.tal[k] * 2;
      if (availStars() < cost) { toast('可用星星不足'); YG.bad(); return; }
      P.spent += cost; P.tal[k]++; saveP(); toast('天赋提升！'); YG.good(); renderSide();
    });
  });

  hud(); renderSide(); draw();
})();
