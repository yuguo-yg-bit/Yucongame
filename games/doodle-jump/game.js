/* 玉国游戏 · 弹跳大师：天梯攀登者
 * 12 段攀登 / 营地永久升级 / 星星与体力 / 特殊平台 / 天空守卫 BOSS */
(function () {
  'use strict';
  var ID = 'doodle-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('djCanvas'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var KEY = ID + '_meta';
  var meta = (function () {
    var m = { seg: 1, stars: 0, up: { jump: 0, stamina: 0, shield: 0, magnet: 0, double: 0 }, ach: {}, best: 0, cleared: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.seg = p.seg || 1; m.stars = p.stars || 0; m.up = p.up || m.up; m.ach = p.ach || {}; m.best = p.best || 0; m.cleared = p.cleared || 0; } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }
  var ZONE = ['晨雾森林', '流金沙海', '霜寒冰原', '雷暴天梯', '云端神殿'];
  var UP = [
    { k: 'jump', n: '弹跳强化', ic: '🦘', max: 5, cost: function (l) { return 12 + l * 10; } },
    { k: 'stamina', n: '体力上限', ic: '💚', max: 5, cost: function (l) { return 10 + l * 9; } },
    { k: 'shield', n: '护盾', ic: '🛡️', max: 2, cost: function (l) { return 25 + l * 30; } },
    { k: 'magnet', n: '星星磁吸', ic: '🧲', max: 3, cost: function (l) { return 15 + l * 15; } },
    { k: 'double', n: '二段跳', ic: '🪽', max: 1, cost: function () { return 40; } }
  ];
  var ACH = [
    { k: 'first', n: '第一步', d: '完成第一段攀登' }, { k: 'star50', n: '摘星人', d: '累计收集 50 颗星' },
    { k: 'seg6', n: '云上行者', d: '到达第 6 段' }, { k: 'boss', n: '守卫克星', d: '击败天空守卫' },
    { k: 'nFall', n: '稳如磐石', d: '一段不坠落完成 3 段' }, { k: 'all', n: '登顶者', d: '完成全部 12 段' }
  ];
  var S = null, running = false, raf = 0, leftDown = false, rightDown = false, toastT = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 ' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }
  function segH() { return 900 + S.seg * 60; }
  function mPerPx() { return 3; }
  function hud() {
    $('score').textContent = Math.round(totalScore());
    $('extra').textContent = Math.floor(S.height / mPerPx()) + 'm';
    $('best').textContent = YG.best(ID) || '--';
    $('status').textContent = '❤' + Math.max(0, Math.round(S.stamina)) + ' ⭐' + S.collected + ' 🛡️' + S.shield;
  }
  function totalScore() {
    return Math.round(meta.best + meta.cleared * 100 + meta.stars * 5 +
      Object.keys(meta.ach).filter(function (k) { return meta.ach[k]; }).length * 150);
  }
  function newRun() {
    var hseg = segH();
    S.height = 0; S.cam = 0; S.topY = 470; S.maxH = 0;
    S.player = { x: W / 2, y: 430, vx: 0, vy: -1.5, jumps: 0 };
    S.platforms = [{ x: 135, y: 470, w: 94, type: 'normal', dx: 0 }];
    S.items = []; S.rocks = []; S.stamina = 100 + meta.up.stamina * 20;
    S.collected = 0; S.score = 0; S.combo = 0; S.shield = meta.up.shield; S.bossHp = S.seg === 12 ? 3 : 0;
    S.bossY = -120; S.bossCooldown = 0; S.rockT = 2; S.falls = 0;
    while (S.topY > S.cam - 160) genPlatform();
    hud();
  }
  function genPlatform() {
    var seg = S.seg;
    S.topY -= (seg <= 3 ? 54 : 62) + YG.randInt(seg <= 3 ? 24 : 34);
    var r = Math.random(), type = 'normal';
    if (seg >= 4 && r < .14) type = 'break';
    else if (r < .22) type = 'spring';
    else if (seg >= 3 && r < .34) type = 'move';
    else if (seg >= 6 && r < .40) type = 'toxic';
    S.platforms.push({ x: YG.randInt(W - 76), y: S.topY, w: 50 + YG.randInt(38), type: type, dx: (Math.random() * 2 - 1) * (type === 'move' ? 55 : 0) });
    if (Math.random() < .58) {
      var n = 1 + (Math.random() < .25 ? 1 : 0);
      for (var i = 0; i < n; i++) S.items.push({ x: YG.randInt(W - 40) + 20, y: S.topY - 26 - i * 24, got: false, t: 0 });
    }
  }
  function startLevel(seg) {
    S = { seg: seg };
    newRun(); running = true;
    $('overlay').classList.add('hidden'); $('camp').classList.add('hidden'); $('play').classList.remove('hidden');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    toast(seg === 12 ? '👑 最终段：天空守卫' : '🦘 第 ' + seg + ' 段 · ' + ZONE[Math.min(4, Math.floor((seg - 1) / 3))]);
  }
  function openCamp() {
    running = false; cancelAnimationFrame(raf);
    $('camp').classList.remove('hidden'); $('play').classList.add('hidden');
    $('campInfo').innerHTML = '🏕️ 第 ' + S.seg + ' 段营地 · 已收集 ⭐' + S.collected +
      '<br><small>库存星星 ' + meta.stars + '　已通关 ' + meta.cleared + ' 段</small>';
    $('campUp').innerHTML = UP.map(function (u) {
      var l = meta.up[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' Lv' + l + '/' + u.max +
        '<small>' + (l >= u.max ? '满级' : '⭐' + c) + '</small></button>';
    }).join('');
    $('nextBtn').textContent = S.seg >= 12 ? '🏆 完成攀登' : '⬆️ 继续攀登第 ' + (S.seg + 1) + ' 段';
    hud0();
  }
  function hud0() { $('score').textContent = totalScore(); $('extra').textContent = '⭐' + meta.stars; $('best').textContent = YG.best(ID) || '--'; $('status').textContent = '第 ' + Math.min(12, meta.seg) + ' 段'; }
  function buy(k) {
    var u = UP.filter(function (x) { return x.k === k; })[0], l = meta.up[k], c = u.cost(l);
    if (l >= u.max) return;
    if (meta.stars < c) { toast('星星不足，需要 ' + c); YG.bad(); return; }
    meta.stars -= c; meta.up[k]++; save(); YG.good(); toast(u.n + ' 升到 Lv' + meta.up[k]); openCamp();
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
    if (win) {
      meta.stars += S.collected;
      if (!meta.cleared || S.seg > meta.cleared) meta.cleared = S.seg;
      if (S.seg >= meta.seg && meta.seg < 12) meta.seg = Math.min(12, S.seg + 1);
      if (S.seg === 12) { ach('boss'); ach('all'); }
      ach('first');
      if (meta.stars >= 50) ach('star50');
      if (meta.seg >= 6) ach('seg6');
      meta.best = Math.max(meta.best, Math.floor(S.height / mPerPx()) * 3);
    } else {
      var keep = Math.floor(S.collected * .5);
      meta.stars += keep; toast('⭐ 保住 ' + keep + ' 颗星');
    }
    var sc = totalScore(); YG.best(ID, sc); save();
    if (win && S.seg < 12) {
      showOverlay('🏕️ 抵达营地', '第 ' + S.seg + ' 段完成！高度 ' + Math.floor(S.height / mPerPx()) + 'm · 收集 ⭐' + S.collected +
        '<br>星星已入库，可以在营地升级装备。', '进入营地', function () { $('overlay').classList.add('hidden'); openCamp(); });
    } else {
      showOverlay(win ? '🏆 登顶成功' : '💥 坠落了',
        (reason || '') + '<br>第 ' + S.seg + ' 段 · 高度 ' + Math.floor(S.height / mPerPx()) + 'm · 收集 ⭐' + S.collected +
        '<br>已解锁段位与升级永久保留。',
        win ? '回到段位图' : '从本段重来', function () { $('overlay').classList.add('hidden'); if (win) openMap(); else startLevel(S.seg); },
        '回到段位图', function () { $('overlay').classList.add('hidden'); openMap(); });
    }
    YG[win ? 'good' : 'bad'](); hud();
  }
  function openMap() {
    running = false; cancelAnimationFrame(raf);
    $('camp').classList.add('hidden'); $('play').classList.add('hidden');
    $('mapBox').classList.remove('hidden');
    $('mapInfo').innerHTML = '云海通天塔 · 第 <b>' + Math.min(12, meta.seg) + '</b>/12 段　⭐库存 ' + meta.stars +
      '<br><small>累计高度 ' + meta.best + ' · 已通关 ' + meta.cleared + ' 段</small>';
    $('mapList').innerHTML = STARS();
    $('mapStart').textContent = '🦘 进入第 ' + Math.min(12, meta.seg) + ' 段';
    hud0();
  }
  function STARS() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (i < meta.seg ? 'done' : i === meta.seg ? 'now' : '') + '">' + (i > meta.cleared ? i : '✓') + '</span>'; return s; }
  function doubleJump() {
    if (!running) return;
    var p = S.player;
    if (meta.up.double && p.jumps < 1 && p.vy > -4) { p.vy = -8.4 + meta.up.jump * .4; p.jumps++; YG.good(); toast('🪽 二段跳！'); }
  }
  function loop() {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var p = S.player;
    var dir = (rightDown ? 1 : 0) - (leftDown ? 1 : 0);
    p.vy += .38;
    var prevBottom = p.y + 13;
    p.y += p.vy;
    p.vx += (dir * 4.4 - p.vx) * .22;
    p.x += p.vx;
    if (p.x < 0) p.x += W;
    if (p.x > W) p.x -= W;
    var i, j;
    for (i = 0; i < S.platforms.length; i++) {
      var pl = S.platforms[i];
      if (pl.type === 'move') { pl.x += pl.dx * .016; if (pl.x < 0 || pl.x + pl.w > W) pl.dx *= -1; }
      if (p.vy > 0 && prevBottom <= pl.y + 3 && p.y + 13 >= pl.y && p.y + 13 <= pl.y + 17 &&
          p.x + 11 > pl.x && p.x - 11 < pl.x + pl.w) {
        p.vy = -(9.2 + meta.up.jump * .55) * (pl.type === 'spring' ? 1.35 : 1);
        p.y = pl.y - 13; p.jumps = 0;
        if (pl.type === 'toxic') { S.stamina -= 18; toast('☠️ 毒刺平台！体力 -18'); }
        if (pl.type === 'break') pl.dead = true;
        YG.tone(pl.type === 'spring' ? 880 : 620, .07, 'sine', .04);
        break;
      }
    }
    S.platforms = S.platforms.filter(function (x) { return !x.dead && x.y < S.cam + H + 120; });
    if (p.y - S.cam < 190) S.cam = p.y - 190;
    S.height = Math.max(S.height, 430 - p.y + (S.seg - 1) * segH());
    var magnet = 20 + meta.up.magnet * 24;
    for (i = S.items.length - 1; i >= 0; i--) {
      var it = S.items[i]; it.t += .05;
      if (Math.abs(p.x - it.x) < magnet && Math.abs(p.y - it.y) < magnet) {
        S.items.splice(i, 1); S.collected++; S.stamina = Math.min(100 + meta.up.stamina * 20, S.stamina + 10);
        S.score += 25; YG.note(7);
      } else if (it.y > S.cam + H + 60) S.items.splice(i, 1);
    }
    S.stamina -= (1.4 + S.seg * .04) * .016;
    if (S.stamina <= 0) { end(false, '体力耗尽，从云端跌落。'); return; }
    while (S.topY > S.cam - 160) genPlatform();
    // BOSS 段
    if (S.seg === 12 && S.height > segH() * .55) {
      S.bossY += 1.4;
      if (S.bossY > 130) S.bossY = -110;
      S.rockT -= .016;
      if (S.rockT <= 0) { S.rockT = 1.5; S.rocks.push({ x: YG.randInt(W), y: -20, v: 2.6 + Math.random() * 1.6 }); }
      if (S.bossCooldown > 0) S.bossCooldown -= .016;
      if (Math.abs(p.x - W / 2) < 42 && Math.abs(p.y - S.bossY) < 30 && p.vy > 0 && S.bossCooldown <= 0) {
        p.vy = -10; S.bossHp--; S.bossCooldown = 1.4; YG.good(); toast('👑 击中守卫！剩余 ' + S.bossHp);
      }
      for (i = S.rocks.length - 1; i >= 0; i--) {
        var rk = S.rocks[i]; rk.y += rk.v;
        if (Math.abs(p.x - rk.x) < 18 && Math.abs(p.y - rk.y) < 20) {
          S.rocks.splice(i, 1);
          if (S.shield > 0) { S.shield--; toast('🛡️ 护盾挡下落石'); }
          else { S.stamina -= 15; S.combo = 0; YG.bad(); }
        } else if (rk.y > S.cam + H + 40) S.rocks.splice(i, 1);
      }
    } else if (S.seg !== 12 && S.seg % 3 === 0 && Math.random() < .004) {
      toast('🌬️ 侧风带！'); p.vx += (Math.random() < .5 ? -6 : 6);
    }
    if (p.y > S.cam + H + 40) { end(false, '踩空了，掉进了云海。'); return; }
    if (S.height >= segH()) {
      if (S.seg === 12 && S.bossHp > 0) { S.height = segH() - 30; S.cam -= 30; toast('👑 先击败天空守卫！'); }
      else {
        meta.best = Math.max(meta.best, Math.floor(S.height / mPerPx()) * 3);
        end(true); return;
      }
    }
    hud(); draw();
  }
  function draw() {
    var seg = S ? S.seg : 1;
    var zone = Math.min(4, Math.floor((seg - 1) / 3));
    var bg = ['#0a1710', '#1d1608', '#0c1626', '#160f26', '#171029'][zone];
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    if (!S || !S.platforms) return;
    var cols = ['#3fbf6b', '#c98a30', '#7dd3fc', '#a78bfa', '#f0abfc'];
    S.platforms.forEach(function (pl) {
      var py = pl.y - S.cam; if (py < -25 || py > H + 25) return;
      ctx.fillStyle = pl.type === 'toxic' ? '#be123c' : pl.type === 'spring' ? '#facc15' : cols[zone];
      ctx.beginPath(); ctx.roundRect(pl.x, py, pl.w, 12, 6); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(pl.x + 5, py + 2, pl.w - 10, 3);
      if (pl.type === 'spring') { ctx.fillStyle = '#fde047'; ctx.font = '12px sans-serif'; ctx.fillText('⇧', pl.x + pl.w / 2 - 4, py - 3); }
    });
    S.items.forEach(function (it) {
      var iy = it.y - S.cam; if (iy < -20 || iy > H + 20) return;
      ctx.fillStyle = '#facc15'; ctx.beginPath();
      for (var k = 0; k < 5; k++) {
        var a = -Math.PI / 2 + k * Math.PI * 2 / 5 + it.t;
        var x = it.x + Math.cos(a) * 9, y = iy + Math.sin(a) * 9;
        k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath(); ctx.fill();
    });
    S.rocks.forEach(function (rk) {
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.arc(rk.x, rk.y - S.cam, 13, 0, 7); ctx.fill();
    });
    if (S.seg === 12 && S.bossHp > 0 && S.height > segH() * .55) {
      var by = S.bossY - S.cam * 0;
      ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.roundRect(W / 2 - 42, by - 22, 84, 44, 14); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👁', W / 2, by + 6);
      ctx.fillStyle = '#fca5a5'; for (var h = 0; h < S.bossHp; h++) ctx.fillRect(W / 2 - 24 + h * 18, by - 34, 13, 5);
    }
    var py2 = S.player.y - S.cam;
    ctx.fillStyle = zone === 1 ? '#fbbf24' : '#a3e635';
    ctx.beginPath(); ctx.roundRect(S.player.x - 12, py2 - 13, 24, 26, 8); ctx.fill();
    ctx.fillStyle = '#0b2a1b'; ctx.fillRect(S.player.x - 6, py2 - 5, 4, 5); ctx.fillRect(S.player.x + 3, py2 - 5, 4, 5);
    ctx.fillRect(S.player.x - 4, py2 + 4, 8, 2);
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') { leftDown = true; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') { rightDown = true; e.preventDefault(); }
    if (e.key === ' ' || e.key === 'ArrowUp') { doubleJump(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') leftDown = false;
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') rightDown = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    e.preventDefault();
    var rect = cv.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 2) leftDown = true; else rightDown = true;
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
  });
  function release() { leftDown = false; rightDown = false; }
  cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
  $('campUp').addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) buy(b.getAttribute('data-u')); });
  $('nextBtn').addEventListener('click', function () {
    YG.click(); $('overlay').classList.add('hidden');
    if (S.seg >= 12) openMap(); else startLevel(S.seg + 1);
  });
  $('mapStart').addEventListener('click', function () { YG.click(); $('mapBox').classList.add('hidden'); startLevel(Math.min(12, meta.seg)); });
  $('newBtn').addEventListener('click', function () {
    YG.click(); meta.seg = 1; meta.stars = 0; meta.best = 0; meta.cleared = 0; meta.ach = {};
    meta.up = { jump: 0, stamina: 0, shield: 0, magnet: 0, double: 0 }; save();
    openMap(); showOverlay('🦘 天梯攀登者', '12 段通天塔：踩平台向上，收集星星补体力，在营地永久升级。' +
      '<br>弹簧、破碎、移动与毒刺平台逐段出现；第 12 段要击败天空守卫。' +
      '<br>坠落只损失本段一半星星，解锁的段位与升级永不丢失。', '开始攀登', function () { $('overlay').classList.add('hidden'); openMap(); });
  });
  S = { seg: 1, height: 0, cam: 0, platforms: [], items: [], rocks: [], collected: 0, shield: 0, stamina: 100, bossHp: 0, player: { x: W / 2, y: 430, vx: 0, vy: -1.5 }, topY: 470 };
  openMap();
  showOverlay('🦘 天梯攀登者', '12 段通天塔：踩平台向上，收集星星补体力，在营地永久升级。' +
    '<br>弹簧、破碎、移动与毒刺平台逐段出现；第 12 段要击败天空守卫。' +
    '<br>坠落只损失本段一半星星，解锁的段位与升级永不丢失。', '开始攀登', function () { $('overlay').classList.add('hidden'); openMap(); });
})();
