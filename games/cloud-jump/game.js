/* 玉国游戏 · 云朵跳跃：云端天梯 · 登云者物语
 * 12云段 / 5种平台(普通·移动·易碎·弹射·传送) / 星辰收集 / 体力系统 / 道具 /营地永久升级 / 天空守卫BOSS */
(function () {
  'use strict';
  var ID = 'cloud-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_cj_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_cj_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    dust: jload('dust', 0), gear: jload('gear', { bounce: 0, stamina: 0, magnet: 0, shield: 0 }),
    stars: jload('stars', {}), ach: jload('ach', {}), cleared: jload('cleared', 0), best: jload('best', 0)
  };
  function saveP() { jsave('dust', P.dust); jsave('gear', P.gear); jsave('stars', P.stars); jsave('ach', P.ach); jsave('cleared', P.cleared); jsave('best', P.best); }
  var ACH = [
    { k: 'allstars', n: '单段收集全部星辰' }, { k: 'summit', n: '登顶天空之城' },
    { k: 'bounce', n: '满级弹跳' }, { k: 'nofall', n: '零坠落通关一段' }
  ];
  function ach(k, n) { if (P.ach[k]) return; P.ach[k] = 1; saveP(); banner('🏅 ' + n); YG.note(7); }

  var GEARS = [
    { key: 'bounce', n: '弹跳力', desc: '起跳更强', costs: [0, 120, 320, 640, 1000], icons: ['基础', '强化', '轻盈', '涡轮', '火箭'] },
    { key: 'stamina', n: '体力上限', desc: '上限 +15', costs: [0, 140, 360, 720], icons: ['100', '115', '130', '145'] },
    { key: 'magnet', n: '星辰吸附', desc: '吸附范围 +', costs: [0, 110, 300, 620], icons: ['无', '近', '中', '远'] },
    { key: 'shield', n: '护盾充能', desc: '免疫坠落/易碎', costs: [0, 300, 700], icons: ['无', '1 次', '2 次'] }
  ];
  var LEVELS = [
    { n: '初升云海', h: 300, stars: 5, types: ['normal'], drift: 0, dur: 60 },
    { n: '风起云涌', h: 450, stars: 6, types: ['normal'], drift: 0, dur: 60 },
    { n: '层云叠嶂', h: 600, stars: 8, types: ['normal', 'moving'], drift: 0.3, dur: 60 },
    { n: '流云渡口', h: 750, stars: 10, types: ['normal', 'moving'], drift: 0.5, dur: 58 },
    { n: '碎云深渊', h: 950, stars: 12, types: ['normal', 'moving', 'fragile'], drift: 0.6, dur: 58 },
    { n: '薄冰云带', h: 1150, stars: 14, types: ['moving', 'fragile'], drift: 0.7, dur: 56 },
    { n: '弹性云层', h: 1400, stars: 16, types: ['normal', 'fragile', 'bounce'], drift: 0.8, dur: 56 },
    { n: '跃迁云梯', h: 1650, stars: 19, types: ['moving', 'bounce', 'fragile'], drift: 0.9, dur: 54 },
    { n: '传送迷云', h: 1900, stars: 22, types: ['normal', 'moving', 'bounce', 'portal'], drift: 1.0, dur: 54 },
    { n: '万仞云崖', h: 2150, stars: 26, types: ['moving', 'fragile', 'bounce', 'portal'], drift: 1.1, dur: 52 },
    { n: '风暴之巅', h: 2400, stars: 30, types: ['fragile', 'bounce', 'portal', 'moving'], drift: 1.2, dur: 52 },
    { n: '天空守卫', h: 0, stars: 8, types: ['moving', 'fragile', 'bounce'], drift: 1.3, boss: true, dur: 60 }
  ];
  var PTYPE = {
    normal: { color: '#a3e635', label: '' }, moving: { color: '#60a5fa', label: '↔' },
    fragile: { color: '#f0abfc', label: '▒' }, bounce: { color: '#fb923c', label: '▲' }, portal: { color: '#c084fc', label: '◎' }
  };

  var S = {
    level: 0, score: 0, levelScore: 0, dust: 0, running: false, last: 0, raf: 0,
    player: { x: 400, y: 300, vy: 0 }, clouds: [], stars: [], camY: 0, startY: 0,
    stamina: 100, maxStamina: 100, collected: 0, energy: 0, shield: 0,
    jumpFx: 0, left: false, right: false, leftTouch: false, rightTouch: false,
    falls: 0, maxH: 0, timeLeft: 60, ovAction: null
  };
  var bannerTimer = 0;
  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { el.classList.remove('show'); }, 1300); }
  function floatText(x, y, txt, color) { S.floats.push({ x: x, y: y, txt: txt, color: color, life: 0.9 }); }
  S.floats = [];
  function jumpPower() { return 12.5 + P.gear.bounce * 1.3; }
  function maxStamina() { return 100 + P.gear.stamina * 15; }
  function magnetR() { return 26 + P.gear.magnet * 22; }
  function height() { return Math.max(0, Math.floor((S.startY - S.player.y) / 4)); }

  function renderShop() {
    var html = '';
    for (var i = 0; i < GEARS.length; i++) {
      var g = GEARS[i], lv = P.gear[g.key], cost = g.costs[lv + 1], max = lv >= g.costs.length - 1;
      html += '<button class="shop" data-gear="' + g.key + '" ' + (max || P.dust < cost ? 'disabled' : '') + '>' +
        '<span>' + g.icons[lv] + ' · ' + g.n + '<br><small class="muted">' + g.desc + '</small></span><b>' + (max ? '满级' : '✨' + cost) + '</b></button>';
    }
    $('shopList').innerHTML = html;
  }
  function renderLevels() {
    var html = '';
    for (var i = 0; i < LEVELS.length; i++) { var un = i <= P.cleared, st = P.stars[i] || 0; html += '<button class="lv" data-lv="' + i + '" ' + (un ? '' : 'disabled') + '><span>' + (i + 1) + '. ' + LEVELS[i].n + (LEVELS[i].boss ? ' ☁️' : '') + '</span><b>' + (un ? (st ? '★'.repeat(st) : '—') : '🔒') + '</b></button>'; }
    $('levelList').innerHTML = html;
  }
  function hud() {
    $('score').textContent = S.score; $('height').textContent = height() + 'm';
    $('stamina').textContent = Math.ceil(S.stamina) + '/' + S.maxStamina;
    $('stars').textContent = S.collected + '/' + LEVELS[S.level].stars;
    $('dust').textContent = P.dust; $('best').textContent = Math.max(YG.best(ID + '_best') || 0, P.best);
    var L = LEVELS[S.level];
    $('lvTag').textContent = '第 ' + (S.level + 1) + ' 云段 · ' + L.n + (L.boss ? ' · BOSS' : '');
    $('lvTag').classList.toggle('boss', !!L.boss);
    renderShop();
  }

  function newCloud(y, type) {
    return { x: 90 + Math.random() * (W - 180), y: y, w: 90 + Math.random() * 30, type: type || 'normal', phase: Math.random() * 6, broken: 0, used: false };
  }
  function buildLevel(L) {
    S.clouds = []; S.stars = [];
    S.clouds.push({ x: 340, y: S.startY + 40, w: 130, type: 'normal', phase: 0, broken: 0, used: false });
    var y = S.startY + 40, i;
    for (i = 0; i < 18; i++) {
      y -= 66 + Math.random() * 26;
      var t = L.types[YG.randInt(L.types.length)];
      S.clouds.push(newCloud(y, t));
      if (Math.random() < 0.55) S.stars.push({ x: 60 + Math.random() * (W - 120), y: y - 34, got: false, phase: Math.random() * 6 });
    }
  }
  function useItem(k) {
    if (!S.running || S.energy < 30) return;
    S.energy -= 30; YG.click();
    if (k === 0) { S.player.vy = -jumpPower() * 1.5; banner('🚀 火箭冲刺'); YG.note(7); }
    else if (k === 1) { for (var i = 0; i < S.stars.length; i++) if (!S.stars[i].got && Math.abs(S.stars[i].y - S.player.y) < 260) { S.stars[i].got = true; collectStar(); } banner('🧲 磁吸星辰'); }
    else if (k === 2) { S.shield += 1; banner('🛡 护盾 +1'); }
    hud();
  }
  function collectStar() {
    S.collected++; S.stamina = Math.min(S.maxStamina, S.stamina + 14); S.energy = Math.min(100, S.energy + 10);
    S.levelScore += 50; S.score += 50; YG.note(YG.randInt(8));
    if (S.collected >= LEVELS[S.level].stars) ach('allstars', ACH[0].n);
  }

  function startLevel(lv) {
    S.level = lv; if (lv === 0) S.score = 0;
    var L = LEVELS[lv];
    S.levelScore = 0; S.dust = 0; S.player.x = 400; S.player.vy = -jumpPower();
    S.startY = 300; S.player.y = S.startY; S.camY = 0;
    S.maxStamina = maxStamina(); S.stamina = S.maxStamina; S.collected = 0; S.energy = 0;
    S.shield = P.gear.shield; S.falls = 0; S.maxH = 0; S.timeLeft = L.dur; S.floats = []; S.left = S.right = S.leftTouch = S.rightTouch = false;
    buildLevel(L); S.running = true;
    $('overlay').classList.add('hidden'); banner(L.boss ? '☁️ 天空守卫 · 点亮 8 星' : ('第 ' + (lv + 1) + ' 云段 · ' + L.n));
    hud(); cancelAnimationFrame(S.raf); S.last = performance.now(); S.raf = requestAnimationFrame(tick);
  }
  function restart() { S.score = 0; startLevel(S.level); }
  function endLevel(pass) {
    if (!S.running) return; S.running = false; cancelAnimationFrame(S.raf);
    var L = LEVELS[S.level], h = height();
    var ok = L.boss ? (S.collected >= L.stars) : (pass && h >= L.h && S.collected >= L.stars);
    var isNew = S.score > (YG.best(ID + '_best') || 0); YG.best(ID + '_best', S.score);
    if (S.score > P.best) P.best = S.score;
    var stars = 0;
    if (ok) {
      var ratio = h / L.h; stars = ratio >= 1.4 ? 3 : (ratio >= 1 ? 2 : 1);
      var prev = P.stars[S.level] || 0; if (stars > prev) P.stars[S.level] = stars;
      S.dust += 40 * stars + S.level * 12; P.dust += 40 * stars + S.level * 12;
      if (S.level + 1 > P.cleared && S.level < LEVELS.length - 1) P.cleared = S.level + 1;
      if (S.falls === 0) ach('nofall', ACH[3].n);
      if (L.boss) ach('summit', ACH[1].n);
      if (P.gear.bounce >= GEARS[0].costs.length - 1) ach('bounce', ACH[2].n);
      saveP();
    }
    $('ovTitle').textContent = ok ? (L.boss ? '🌈 登顶天空之城！' : '✅ 云段通过') : '❌ 坠落云端';
    $('ovText').innerHTML = (ok ? ('星级 <b>' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · ') : '') +
      '高度 <b>' + h + 'm</b> / ' + L.h + 'm · 星辰 ' + S.collected + '/' + L.stars + ' · 总分 <b>' + S.score + '</b>' + (isNew ? ' · 🎉新纪录' : '') +
      '<br><small class="muted">星尘 ' + P.dust + ' ✨ · 坠落 ' + S.falls + ' 次</small>';
    if (ok && S.level < LEVELS.length - 1) { S.ovAction = function () { startLevel(S.level + 1); }; $('ovAgain').textContent = '下一段 →'; }
    else if (ok && L.boss) { S.ovAction = function () { S.score = 0; startLevel(0); }; $('ovAgain').textContent = '再登一次'; }
    else { S.ovAction = function () { startLevel(S.level); }; $('ovAgain').textContent = '重试本段'; }
    $('overlay').classList.remove('hidden');
    if (ok) { YG.good(); setTimeout(function () { YG.note(6); }, 140); }
    hud();
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.04, (now - S.last) / 1000); S.last = now;
    var L = LEVELS[S.level];
    S.timeLeft -= dt;
    if (S.left || S.leftTouch) S.player.x -= 320 * dt;
    if (S.right || S.rightTouch) S.player.x += 320 * dt;
    S.player.x = Math.max(24, Math.min(W - 24, S.player.x));
    S.player.vy += 0.5; S.player.y += S.player.vy;
    S.stamina -= 6 * dt; if (S.stamina <= 0) { S.stamina = 0; S.player.vy = Math.max(S.player.vy, 6); }
    if (S.jumpFx > 0) S.jumpFx -= dt;

    // 踩云
    if (S.player.vy > 0) {
      for (var i = 0; i < S.clouds.length; i++) {
        var cl = S.clouds[i];
        if (cl.broken > 0) continue;
        if (S.player.y >= cl.y && S.player.y <= cl.y + 16 && Math.abs(S.player.x - cl.x) < cl.w / 2 + 8) {
          var vx = 0;
          if (cl.type === 'moving') vx = Math.sin(S.player.y * 0.05 + cl.phase) * 2;
          if (cl.type === 'fragile') { cl.broken = 1; floatText(cl.x, cl.y - 20, '易碎!', '#f0abfc'); }
          if (cl.type === 'bounce') { S.player.vy = -jumpPower() * 1.35; floatText(cl.x, cl.y - 20, '弹射!', '#fb923c'); YG.note(4); }
          else if (cl.type === 'portal') {
            var target = S.clouds[Math.max(0, i - 3)]; S.player.x = target.x; S.player.y = target.y - 30; S.player.vy = -jumpPower();
            floatText(cl.x, cl.y - 20, '传送!', '#c084fc'); YG.note(6);
          } else S.player.vy = -jumpPower() + vx;
          YG.note(i % 8); S.jumpFx = 0.15; S.stamina = Math.min(S.maxStamina, S.stamina + 4);
          cl.used = true;
          break;
        }
      }
    }
    // 星辰吸附
    for (var s = 0; s < S.stars.length; s++) {
      var st = S.stars[s]; if (st.got) continue;
      var d = Math.hypot(st.x - S.player.x, st.y - S.player.y);
      if (d < magnetR()) { st.got = true; collectStar(); floatText(st.x, st.y, '✨+50', '#fde047'); }
    }
    // 云朵漂移
    if (L.drift > 0) for (var m = 0; m < S.clouds.length; m++) { var cm = S.clouds[m]; if (cm.type === 'moving') cm.x += Math.sin(now / 400 + cm.phase) * L.drift; }
    // 摄像机
    if (S.player.y < 240) S.camY = 240 - S.player.y;
    // 生成新云
    var top = S.clouds[S.clouds.length - 1].y;
    while (top > S.camY - 120) {
      top -= 70 + Math.random() * 22;
      var t = L.types[YG.randInt(L.types.length)];
      S.clouds.push(newCloud(top, t));
      if (Math.random() < 0.5) S.stars.push({ x: 60 + Math.random() * (W - 120), y: top - 34, got: false, phase: Math.random() * 6 });
    }
    if (S.clouds[0].y > S.camY + H + 120) S.clouds.shift();
    // 坠落
    if (S.player.y > S.camY + H + 40) {
      if (S.shield > 0) { S.shield--; banner('🛡 护盾救你一命'); S.player.y = S.camY + 200; S.player.vy = -jumpPower(); }
      else { S.falls++; endLevel(false); return; }
    }
    // 高度得分（每上升 10m +10 分）
    var hNow = height();
    if (hNow > S.maxH) { var dh = hNow - S.maxH; S.score += dh * 10; S.levelScore += dh * 10; S.maxH = hNow; }
    // 终点判定
    if (L.boss) { if (S.collected >= L.stars) { S.levelScore += 3000; S.score += 3000; endLevel(true); return; } }
    else { if (hNow >= L.h && S.collected >= L.stars) { endLevel(true); return; } }
    if (S.timeLeft <= 0) { endLevel(false); return; }
    if (S.jumpFx > 0 || S.collected > 0 || hNow > 0) hud();
    draw(); S.raf = requestAnimationFrame(tick);
  }

  function draw() {
    c.fillStyle = '#0c1424'; c.fillRect(0, 0, W, H);
    c.save(); c.translate(0, S.camY);
    // 视差星点
    for (var s = 0; s < 30; s++) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect((s * 97 % W), (S.camY * 0.3 + s * 61) % (H + 400) - 200, 2, 2); }
    // 云朵
    for (var i = 0; i < S.clouds.length; i++) {
      var cl = S.clouds[i], pt = PTYPE[cl.type];
      if (cl.broken > 0) continue;
      c.fillStyle = pt.color + '44'; c.strokeStyle = pt.color; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(cl.x, cl.y, cl.w / 2, 12, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      if (pt.label) { c.fillStyle = pt.color; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.fillText(pt.label, cl.x, cl.y + 4); }
    }
    // 星辰
    for (var st = 0; st < S.stars.length; st++) {
      var s = S.stars[st]; if (s.got) continue;
      var bob = Math.sin(S.player.y * 0.02 + s.phase) * 3;
      c.fillStyle = '#fde047'; c.shadowColor = '#fde047'; c.shadowBlur = 12; c.font = '20px sans-serif'; c.textAlign = 'center'; c.fillText('✨', s.x, s.y + bob); c.shadowBlur = 0;
    }
    // 玩家
    c.fillStyle = '#fbbf24'; c.shadowColor = '#fbbf24'; c.shadowBlur = 12; c.beginPath(); c.arc(S.player.x, S.player.y, 14, 0, Math.PI * 2); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#04150d'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.fillText('• •', S.player.x, S.player.y + 4);
    if (S.shield > 0) { c.strokeStyle = '#7dd3fc'; c.lineWidth = 2; c.beginPath(); c.arc(S.player.x, S.player.y, 20, 0, Math.PI * 2); c.stroke(); }
    c.restore();
    // HUD
    c.fillStyle = '#8fa8c0'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('高度 ' + height() + '/' + LEVELS[S.level].h + 'm · ✨' + S.collected + '/' + LEVELS[S.level].stars + ' · ⏱' + Math.ceil(S.timeLeft) + 's', 16, 24);
    var sw = 160; c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(W - sw - 16, 18, sw, 10);
    c.fillStyle = S.stamina < 25 ? '#f87171' : '#a3e635'; c.fillRect(W - sw - 16, 18, sw * S.stamina / S.maxStamina, 10);
    c.fillStyle = '#8fa8c0'; c.font = '11px sans-serif'; c.textAlign = 'right'; c.fillText('体力', W - 16, 44);
    c.textAlign = 'center';
    for (var f = 0; f < S.floats.length; f++) { var fl = S.floats[f]; c.globalAlpha = Math.min(1, fl.life); c.fillStyle = fl.color; c.font = 'bold 16px sans-serif'; c.fillText(fl.txt, fl.x, fl.y - S.camY - (0.9 - fl.life) * 32); c.globalAlpha = 1; }
  }

  function ptrSide(e) { var r = cv.getBoundingClientRect(); return (e.clientX - r.left) < r.width / 2 ? 'left' : 'right'; }
  cv.addEventListener('pointerdown', function (e) { if (!S.running) return; if (ptrSide(e) === 'left') S.leftTouch = true; else S.rightTouch = true; e.preventDefault(); });
  window.addEventListener('pointerup', function () { S.leftTouch = S.rightTouch = false; });
  window.addEventListener('keydown', function (e) { var k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') { S.left = true; e.preventDefault(); } else if (k === 'arrowright' || k === 'd') { S.right = true; e.preventDefault(); } else if (k === '1') useItem(0); else if (k === '2') useItem(1); else if (k === '3') useItem(2); });
  window.addEventListener('keyup', function (e) { var k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') S.left = false; else if (k === 'arrowright' || k === 'd') S.right = false; });
  $('itemList').addEventListener('click', function (e) { var b = e.target.closest('[data-itm]'); if (b) useItem(Number(b.getAttribute('data-itm'))); });
  $('shopList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gear]'); if (!b) return; var key = b.getAttribute('data-gear'), g = null;
    for (var i = 0; i < GEARS.length; i++) if (GEARS[i].key === key) g = GEARS[i];
    if (!g) return; var lv = P.gear[key], cost = g.costs[lv + 1];
    if (lv >= g.costs.length - 1 || P.dust < cost) return;
    P.dust -= cost; P.gear[key] = lv + 1; saveP(); YG.note(5); banner('⬆ ' + g.icons[P.gear[key]]); hud();
  });
  $('levelList').addEventListener('click', function (e) { var b = e.target.closest('[data-lv]'); if (!b || b.disabled) return; YG.click(); S.score = 0; startLevel(Number(b.getAttribute('data-lv'))); });
  $('newBtn').addEventListener('click', function () { YG.click(); restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); if (S.ovAction) S.ovAction(); });

  S.ovAction = function () { S.score = 0; startLevel(0); };
  renderLevels(); hud(); draw();
})();
