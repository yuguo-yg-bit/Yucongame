(function () {
  'use strict';
  var ID = 'jump_best';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('jumpCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520;

  // ===== 五大高度带 =====
  var ZONES = [
    { at: 0, name: '苔藓森林', desc: '普通平台，熟悉蓄力跳跃', sky: '#0a1f16', plat: '#1a5d37', acc: '#a3e635' },
    { at: 30, name: '赤炎沙漠', desc: '移动平台左右滑动，落点要预判', sky: '#241408', plat: '#8a4b1e', acc: '#fbbf24' },
    { at: 60, name: '寒霜冰原', desc: '易碎平台踩一次就碎，别回头', sky: '#0b1c2a', plat: '#2b5a7a', acc: '#7dd3fc' },
    { at: 90, name: '星云天海', desc: '弹射平台高弹、传送门送高处', sky: '#1a0f2e', plat: '#5b3a8a', acc: '#c4b5fd' },
    { at: 120, name: '云端天宫', desc: '综合机制，天空守卫在此把守', sky: '#2a2410', plat: '#8a7a2e', acc: '#f4c95d', boss: true }
  ];
  function zoneOf(h) { var z = ZONES[0]; for (var i = 0; i < ZONES.length; i++) if (h >= ZONES[i].at) z = ZONES[i]; return z; }

  // ===== 存档 =====
  var SKEY = 'yuconfin_jump_save';
  var save = { stars: 0, up: { legs: 0, guard: 0, magnet: 0, feather: 0 }, ach: {} };
  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SKEY) || 'null');
      if (s) { save.stars = s.stars || 0; if (s.up) for (var k in save.up) save.up[k] = s.up[k] || 0; if (s.ach) save.ach = s.ach; }
    } catch (e) {}
  }
  function store() { try { localStorage.setItem(SKEY, JSON.stringify(save)); } catch (e) {} }
  var ACH = [
    { k: 'h50', n: '半百登徒', d: '到达 50 层' },
    { k: 'h100', n: '百层勇者', d: '到达 100 层' },
    { k: 'combo30', n: '心如止水', d: '连击达到 30' },
    { k: 'noproxy', n: '赤手登顶', d: '不用道具登顶' },
    { k: 'guardian', n: '屠龙者', d: '击败天空守卫' }
  ];
  function ach(k) {
    if (save.ach[k]) return; save.ach[k] = 1; store();
    var d = ACH.filter(function (a) { return a.k === k; })[0];
    if (d) { banner('🎖 ' + d.n); YG.tone(880, .14, 'sine', .07); setTimeout(function () { YG.tone(1174, .2, 'sine', .07); }, 130); renderAch(); }
  }

  // ===== 运行时 =====
  var player = { x: 100, y: 400, vy: 0 }, platforms = [], starsOn = [], parts = [];
  var score = 0, combo = 0, maxCombo = 0, height = 0, curStars = 0, usedItem = false;
  var charging = false, charge = 0, state = 'menu', raf = 0, last = 0, camY = 0, bannerT = 0;
  var items = { shield: 0, magnet: 0, rocket: 0 }, shieldActive = false, rocketPending = false, platformCount = 0;
  var boss = null;

  function jumpPower() { return .4 + save.up.legs * .07; }
  function fallG() { return 640 - save.up.feather * 55; }
  function starValue() { return 1 + save.up.magnet; }
  function magnetRange() { return save.up.magnet * 34; }

  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); bannerT = 1.4; }
  function hud() {
    $('score').textContent = score; $('height').textContent = height; $('combo').textContent = combo;
    $('stars').textContent = save.stars; $('best').textContent = YG.best(ID) || '--';
    var z = zoneOf(height);
    $('zoneTag').textContent = '第 ' + (ZONES.indexOf(z) + 1) + ' 带 · ' + z.name;
    $('zoneDesc').textContent = z.desc;
    $('nShield').textContent = items.shield; $('nMagnet').textContent = items.magnet; $('nRocket').textContent = items.rocket;
  }
  function renderUp() {
    var map = { legs: ['cLegs', 4], guard: ['cGuard', 3], magnet: ['cMagnet', 3], feather: ['cFeather', 3] };
    for (var k in map) $(map[k][0]).textContent = save.up[k] + '/' + map[k][1];
    document.querySelectorAll('.up').forEach(function (b) {
      var k = b.getAttribute('data-up'); var max = map[k][1]; var cost = (save.up[k] + 1) * 12;
      var tag = b.querySelector('b');
      if (save.up[k] >= max) { b.disabled = true; tag.textContent = '已满'; }
      else { b.disabled = save.stars < cost; tag.textContent = cost + ' ★'; }
    });
  }
  function renderAch() {
    var el = $('achList'); el.innerHTML = '';
    ACH.forEach(function (a) { var d = document.createElement('div'); d.className = save.ach[a.k] ? 'got' : ''; d.textContent = (save.ach[a.k] ? '★ ' : '☆ ') + a.n + ' - ' + a.d; el.appendChild(d); });
  }

  function makePlatform(minY) {
    var z = zoneOf(height), lastP = platforms[platforms.length - 1];
    var gap = 70 + Math.min(46, height * .32) + Math.random() * 22;
    var w = Math.max(38, (72 - height * .18) + Math.random() * 26);
    var x = lastP ? Math.max(8, Math.min(W - w - 8, lastP.x + (Math.random() - .42) * 140)) : 70;
    var type = 'normal';
    if (height >= 120) { var r = Math.random(); type = r < .3 ? 'move' : r < .5 ? 'fragile' : r < .7 ? 'bounce' : r < .82 ? 'port' : 'normal'; }
    else if (height >= 90) { var r = Math.random(); type = r < .25 ? 'bounce' : r < .38 ? 'port' : r < .55 ? 'move' : 'normal'; }
    else if (height >= 60) { var r = Math.random(); type = r < .32 ? 'fragile' : r < .45 ? 'move' : 'normal'; }
    else if (height >= 30) { var r = Math.random(); type = r < .3 ? 'move' : 'normal'; }
    var p = { x: x, y: lastP ? lastP.y - gap : 440, w: w, type: type, baseX: x, dir: Math.random() < .5 ? -1 : 1, broken: false, used: false };
    platforms.push(p); platformCount++;

    // 星星
    if (Math.random() < .55 && type !== 'port') {
      starsOn.push({ x: x + w / 2 + (Math.random() - .5) * 30, y: p.y - 34, got: false, ph: Math.random() * 6 });
    }
    // BOSS 触发
    if (height >= 120 && !boss && platformCount % 5 === 0) spawnBoss(p);
  }

  function spawnBoss(p) {
    boss = { x: W / 2, y: p.y - 150, hp: 3, dir: 1, t: 0, hitT: 0 };
    banner('⚔️ 天空守卫现身！踩中它 3 次');
    YG.tone(120, .4, 'sawtooth', .08);
  }

  function reset() {
    platforms = []; starsOn = []; parts = []; boss = null;
    score = 0; combo = 0; maxCombo = 0; height = 0; curStars = 0; camY = 0; platformCount = 0; usedItem = false;
    items = { shield: 0, magnet: save.up.guard, rocket: 0 };
    shieldActive = save.up.guard > 0; rocketPending = false;
    makePlatform(440);
    player.x = platforms[0].x + platforms[0].w / 2; player.y = platforms[0].y - 16; player.vy = 0;
    charge = 0; charging = false;
    state = 'playing'; $('overlay').classList.add('hidden');
    hud(); last = performance.now();
  }

  function burst(x, y, color, n) {
    for (var i = 0; i < n; i++) parts.push({ x: x, y: y, vx: (Math.random() - .5) * 160, vy: (Math.random() - .5) * 160 - 40, life: .6, col: color });
  }

  function jump() {
    if (state !== 'playing' || !charging) return;
    charging = false;
    var pw = (280 + charge * 165) * (1 + jumpPower() * .5);
    if (rocketPending) { pw *= 1.45; rocketPending = false; items.rocket--; YG.tone(760, .25, 'sawtooth', .07); }
    player.vy = -pw;
    YG.tone(280 + charge * 420, .14, 'triangle', .07);
    charge = 0;
  }

  function land(p) {
    var center = p.x + p.w / 2, dist = Math.abs(player.x - center);
    if (dist < 13) { combo++; maxCombo = Math.max(maxCombo, combo); score += (2 + combo) * (combo >= 5 ? 2 : 1); }
    else { combo = 0; score += 1; }
    player.y = p.y - 16; player.vy = 0;
    burst(player.x, p.y, zoneOf(height).acc, 8);
    YG.click();
    if (p.type === 'fragile') { p.broken = true; }
    if (p.type === 'bounce') { player.vy = -470 * (1 + jumpPower() * .3); YG.tone(520, .12, 'square', .06); banner('🦘 弹射！'); }
    if (p.type === 'port') {
      makePlatform(p.y - 130);
      var dest = platforms[platforms.length - 1];
      player.x = dest.x + dest.w / 2; player.y = dest.y - 16; player.vy = 0;
      banner('🌀 传送！'); YG.tone(680, .18, 'sine', .07);
    }
    // 踩 BOSS
    if (boss && Math.abs(player.x - boss.x) < 34 && player.y < boss.y + 40 && boss.hitT <= 0) {
      boss.hp--; boss.hitT = .8; burst(boss.x, boss.y, '#f87171', 16); YG.tone(180, .18, 'sawtooth', .09);
      banner(boss.hp > 0 ? '⚔️ 命中！剩 ' + boss.hp : '🏆 守卫倒下！');
      if (boss.hp <= 0) { ach('guardian'); win(); return; }
    }
    while (platforms.length < 13) makePlatform(platforms[platforms.length - 1].y - 90);
    hud();
  }

  function over(reason) {
    state = 'over';
    var isNew = YG.best(ID, score);
    save.stars += curStars; store();
    $('ovTitle').textContent = '攀登结束';
    $('ovText').textContent = reason + ' · 到达 ' + height + ' 层 · 得分 ' + score + ' · 星辰 +' + curStars + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再次攀登';
    $('overlay').classList.remove('hidden');
    YG.bad(); renderUp(); hud();
  }
  function win() {
    state = 'win'; var isNew = YG.best(ID, score);
    save.stars += curStars + 20; store();
    if (!usedItem) ach('noproxy');
    $('ovTitle').textContent = '🏆 登顶天宫！';
    $('ovText').textContent = '你击败天空守卫，成为真正的登顶者！到达 ' + height + ' 层 · 得分 ' + score + ' · 星辰 +' + (curStars + 20) + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再登一次';
    $('overlay').classList.remove('hidden'); YG.good(); renderUp(); hud();
  }

  function update(dt) {
    if (state !== 'playing') return;
    if (charging) charge = Math.min(1, charge + dt * 1.25);
    var g = fallG();
    player.vy += g * dt;
    // 磁吸
    if (save.up.magnet > 0) {
      starsOn.forEach(function (s) {
        if (!s.got) { var dx = player.x - s.x, dy = player.y - s.y; var d = Math.hypot(dx, dy);
          if (d < magnetRange() && d > 1) { s.x += dx / d * 120 * dt; s.y += dy / d * 120 * dt; } }
      });
    }
    player.y += player.vy * dt;
    var target = Math.max(0, player.y - H * .52); camY += (target - camY) * Math.min(1, dt * 4);

    // 平台移动
    platforms.forEach(function (p) {
      if (p.type === 'move' && !p.broken) { p.x += p.dir * 46 * dt; if (p.x < 8 || p.x > W - p.w - 8) { p.dir *= -1; p.x = Math.max(8, Math.min(W - p.w - 8, p.x)); } }
    });

    // 落地检测
    if (player.vy > 0) {
      for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i]; if (p.broken || p.used) continue;
        if (player.x >= p.x - 4 && player.x <= p.x + p.w + 4 && player.y >= p.y - 18 && player.y <= p.y + 4 && player.y - player.vy * dt < p.y) {
          land(p); break;
        }
      }
    }
    // 收星
    starsOn.forEach(function (s) {
      if (!s.got && Math.abs(player.x - s.x) < 20 && Math.abs(player.y - s.y) < 22) {
        s.got = true; curStars += starValue(); score += 5 * starValue();
        burst(s.x, s.y, '#f4c95d', 10); YG.tone(720, .1, 'sine', .06); hud();
      }
    });
    // BOSS 移动
    if (boss) { boss.t += dt; boss.hitT -= dt; boss.x += boss.dir * (90 + (3 - boss.hp) * 30) * dt; if (boss.x < 60 || boss.x > W - 60) boss.dir *= -1; boss.y += Math.sin(boss.t * 2) * 12 * dt; }
    // 粒子
    for (var i = parts.length - 1; i >= 0; i--) { var pt = parts[i]; pt.x += pt.vx * dt; player.y += 0; pt.y += pt.vy * dt; pt.vy += 240 * dt; pt.life -= dt; if (pt.life <= 0) parts.splice(i, 1); }
    // 高度 / 成就
    var h = Math.max(0, Math.floor((440 - player.y) / 34));
    if (h > height) { height = h; if (h >= 50) ach('h50'); if (h >= 100) ach('h100'); hud(); }
    if (maxCombo >= 30) ach('combo30');
    // 世界延伸
    while (platforms.length < 18) makePlatform(platforms[platforms.length - 1].y - 90);
    // 坠落
    if (player.y - camY > H + 50) {
      if (shieldActive || items.shield > 0) {
        if (shieldActive) shieldActive = false; else items.shield--;
        banner('🛡 护盾抵消坠落！');
        var base = platforms.reduce(function (best, p) { return p.y < player.y && (!best || p.y > best.y) ? p : best; }, null);
        if (base) { player.x = base.x + base.w / 2; player.y = base.y - 16; player.vy = 0; }
        combo = 0; hud();
      } else over('坠入深渊');
    }
  }

  function draw() {
    var z = zoneOf(height);
    ctx.fillStyle = z.sky; ctx.fillRect(0, 0, W, H);
    // 背景星点
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (var i = 0; i < 40; i++) { var sy = (i * 97 % H); ctx.fillRect((i * 61) % W, (sy + camY * .3) % H, 2, 2); }
    ctx.save(); ctx.translate(0, -camY);
    // 平台
    for (var i = 0; i < platforms.length; i++) {
      var p = platforms[i]; if (p.broken) continue;
      ctx.fillStyle = p.type === 'fragile' ? '#7a3b3b' : z.plat;
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, 14, 6); ctx.fill();
      ctx.fillStyle = z.acc; ctx.fillRect(p.x + p.w / 2 - 2, p.y - 2, 4, 4);
      if (p.type === 'move') { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(p.x + 3, p.y + 4, 6, 6); }
      if (p.type === 'bounce') { ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y - 3, 5, 0, 7); ctx.fill(); }
      if (p.type === 'port') { ctx.fillStyle = '#a78bfa'; ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y - 4, 6, 0, 7); ctx.fill(); }
    }
    // 星星
    starsOn.forEach(function (s) { if (s.got) return; ctx.fillStyle = '#f4c95d'; ctx.save(); ctx.translate(s.x, s.y + Math.sin(performance.now() / 300 + s.ph) * 3); ctx.rotate(Math.PI / 4); ctx.fillRect(-5, -5, 10, 10); ctx.restore(); });
    // 粒子
    parts.forEach(function (pt) { ctx.globalAlpha = Math.max(0, pt.life / .6); ctx.fillStyle = pt.col; ctx.fillRect(pt.x, pt.y, 4, 4); }); ctx.globalAlpha = 1;
    // BOSS
    if (boss) {
      ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.arc(boss.x, boss.y, 30, 0, 7); ctx.fill();
      ctx.fillStyle = '#fca5a5'; ctx.beginPath(); ctx.arc(boss.x - 9, boss.y - 5, 4, 0, 7); ctx.arc(boss.x + 9, boss.y - 5, 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('守卫 ' + boss.hp + '/3', boss.x, boss.y - 40);
    }
    // 玩家
    ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.arc(player.x, player.y, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#04150d'; ctx.beginPath(); ctx.arc(player.x - 4, player.y - 3, 2, 0, 7); ctx.arc(player.x + 4, player.y - 3, 2, 0, 7); ctx.fill();
    if (charging) { ctx.strokeStyle = charge > .85 ? '#fb923c' : '#f4c95d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(player.x, player.y, 22, -Math.PI / 2, -Math.PI / 2 + charge * Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = 'rgba(233,247,239,.5)'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('高度 ' + height + ' 层 · ' + z.name, W / 2, 20);
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts;
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); }
    update(dt); draw();
  }

  function down() { if (state !== 'playing') return; charging = true; charge = 0; }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); down(); });
  cv.addEventListener('pointerup', function (e) { e.preventDefault(); jump(); });
  cv.addEventListener('pointercancel', jump);
  document.addEventListener('keydown', function (e) { if (e.code === 'Space' && !e.repeat) { e.preventDefault(); down(); } });
  document.addEventListener('keyup', function (e) { if (e.code === 'Space') { e.preventDefault(); jump(); } });

  document.querySelectorAll('.up').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-up'); var max = { legs: 4, guard: 3, magnet: 3, feather: 3 }[k];
      var cost = (save.up[k] + 1) * 12;
      if (save.up[k] >= max || save.stars < cost) return;
      save.stars -= cost; save.up[k]++; store(); YG.good(); renderUp(); hud();
    });
  });
  document.querySelectorAll('.item').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-item');
      if (state !== 'playing') return;
      if (k === 'shield') { if (items.shield > 0) return; items.shield = 1; }
      else if (k === 'magnet') { if (items.magnet > 0) return; items.magnet = 1; }
      else if (k === 'rocket') { if (items.rocket <= 0) return; rocketPending = true; }
      usedItem = true; YG.click(); hud();
    });
  });

  $('ovAgain').addEventListener('click', reset);
  $('newBtn').addEventListener('click', function () { $('overlay').classList.remove('hidden'); state = 'menu'; $('ovTitle').textContent = '云端天梯'; $('ovText').textContent = '按住空格/画面蓄力起跳，收集星辰升级，登顶天宫。'; $('ovAgain').textContent = '开始攀登'; hud(); });

  loadSave(); renderUp(); renderAch(); hud();
  $('overlay').classList.remove('hidden');
  last = performance.now(); raf = requestAnimationFrame(loop);
})();
