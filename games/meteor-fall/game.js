(function () {
  'use strict';
  var ID = 'meteor-fall';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;

  /* ============ 波次配置（12 波） ============ */
  function waveCfg(w) {
    var spd = 150 + Math.min(w - 1, 10) * 15;
    var gap = Math.max(0.55, 1.15 - (w - 1) * 0.055);
    var heavy = w >= 4, split = w >= 5, boss = (w === 4 || w === 8 || w === 12);
    var spawn = 8 + w * 2;
    if (boss) spawn = 6 + w;
    return { spd: spd, gap: gap, heavy: heavy, split: split, boss: boss, spawn: spawn, w: w };
  }
  var BOSS_INFO = {
    4: { n: '陨石王·裂岩', hp: 18, e: '🪨' },
    8: { n: '陨石王·碎星', hp: 30, e: '☄️' },
    12: { n: '陨石王·灭世', hp: 46, e: '🌑' }
  };
  var ACH = [
    { k: 'first', n: '第一炮', d: '击碎第一颗陨石' },
    { k: 'combo20', n: '连锁风暴', d: '连击达到 20' },
    { k: 'boss1', n: '破岩者', d: '击碎第一个陨石王' },
    { k: 'boss3', n: '轨道守卫', d: '击碎全部 3 个陨石王' },
    { k: 'wave12', n: '防线永存', d: '通关第 12 波' },
    { k: 'nofit', n: '毫发无伤', d: '无伤通过任意一波' },
    { k: 'maxfire', n: '火力全开', d: '火力升到 Lv4' },
    { k: 'score3k', n: '深空王牌', d: '单局得分 ≥ 3000' }
  ];

  /* ============ 状态 ============ */
  var G = null;
  function fresh() {
    return {
      score: 0, wave: 1, energy: 0, lives: 3, bossKilled: 0,
      up: { fire: 1, rate: 1, shield: 0, magnet: 0, wing: 0 },
      ach: {}, maxCombo: 0, running: false, screen: 'menu',
      cfg: null, spawned: 0, killed: 0, hitThisWave: false,
      totalKilled: 0, pulses: 2, shieldBuy: 1, slowBuy: 1, autoFire: true,
      fireT: 0, spawnT: 0
    };
  }
  function upgradeCost(k, lv) { return Math.round(({ fire: 20, rate: 30, shield: 35, magnet: 24, wing: 60 })[k] * Math.pow(1.5, lv)); }
  function unlockAch(k) {
    if (G.ach[k]) return;
    G.ach[k] = 1;
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    toast('🏆 成就解锁：' + (a ? a.n : k)); YG.good();
  }
  function toast(t) { var el = $('wavemsg'); if (el) el.textContent = t; }

  /* ============ 局内对象 ============ */
  var ship, bullets, rocks, crystals, particles, floaties;
  var combo, shield, slowT, pulseFlash, last, raf, enemyRaf;
  function fireRate() { return Math.max(0.12, 0.42 - (G.up.rate - 1) * 0.055); }
  function bulletDmg() { return 1 + (G.up.fire - 1) * 0.7 + (G.up.wing > 0 ? 0.5 : 0); }
  function magnetR() { return 40 + G.up.magnet * 25; }

  function resetEntities() {
    ship = { x: W / 2, y: H - 60, w: 46 };
    bullets = []; rocks = []; crystals = []; particles = []; floaties = [];
    combo = 0; shield = G.up.shield >= 3 ? 1 : 0; slowT = 0; pulseFlash = 0;
  }
  function startWave() {
    if (G.screen === 'end') return;
    G.cfg = waveCfg(G.wave);
    G.spawned = 0; G.killed = 0; G.hitThisWave = false;
    resetEntities();
    $('overlay').classList.add('hidden');
    $('wavebar').classList.remove('hidden');
    G.running = true; G.screen = 'play';
    toast('第 ' + G.wave + ' 波 ' + (G.cfg.boss ? '· ⚠️ 陨石王来袭！' : '开始'));
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    updateHUD();
  }
  function endWave() {
    if (!G.running) return;
    G.running = false; cancelAnimationFrame(raf);
    if (!G.hitThisWave) unlockAch('nofit');
    $('wavebar').classList.add('hidden');
    if (G.wave >= 12) { endGame(true); return; }
    // 波间升级界面
    G.screen = 'shop';
    $('ovTitle').textContent = '🛰️ 第 ' + G.wave + ' 波完成';
    $('ovText').textContent = '剩余能量 ' + G.energy + '。选择升级路线，准备迎接第 ' + (G.wave + 1) + ' 波。';
    $('ovAgain').textContent = '升级并继续 →';
    $('overlay').classList.remove('hidden');
    renderShop();
  }
  function nextWave() {
    G.wave++;
    $('overlay').classList.add('hidden');
    startWave();
  }
  function endGame(win) {
    G.running = false; cancelAnimationFrame(raf);
    reportScore();
    if (G.score >= 3000) unlockAch('score3k');
    if (win) unlockAch('wave12');
    $('wavebar').classList.add('hidden');
    $('ovTitle').textContent = win ? '🌟 防线守住了' : '💥 战机坠落';
    $('ovText').textContent = '到达第 ' + G.wave + ' 波 · 击碎 ' + G.totalKilled + ' 颗 · BOSS ' + G.bossKilled + ' 个 · 最高连击 ' + G.maxCombo +
      ' · 得分 ' + G.score + (YG.best(ID) >= G.score ? '' : '　🎉 新纪录！');
    $('ovAgain').textContent = '再来一局';
    $('overlay').classList.remove('hidden');
    G.screen = 'end';
  }
  function reportScore() { YG.best(ID, Math.max(0, G.score)); }

  /* ============ 生成 ============ */
  function spawnRock() {
    var cfg = G.cfg;
    if (G.spawned >= cfg.spawn) return;
    var r = Math.random();
    var type = 'normal';
    if (cfg.boss && G.spawned === Math.floor(cfg.spawn / 2)) { type = 'boss'; }
    else if (cfg.heavy && r < 0.22) type = 'heavy';
    else if (cfg.split && r < 0.4) type = 'split';
    var isBoss = type === 'boss';
    var info = isBoss ? BOSS_INFO[G.wave] : null;
    rocks.push({
      type: type, x: 30 + Math.random() * (W - 60), y: isBoss ? -60 : -30,
      vy: (isBoss ? cfg.spd * 0.45 : cfg.spd * (0.85 + Math.random() * 0.4)) / (slowT > 0 ? 1 : 1),
      r: isBoss ? 46 : type === 'heavy' ? 24 : type === 'split' ? 19 : 13 + Math.random() * 10,
      hp: isBoss ? info.hp : type === 'heavy' ? 3 : 1,
      maxhp: isBoss ? info.hp : type === 'heavy' ? 3 : 1,
      rot: Math.random() * 6, spin: (Math.random() - 0.5) * 3,
      e: isBoss ? info.e : null, name: isBoss ? info.n : null, boss: isBoss
    });
    G.spawned++;
  }
  function spawnBullet(x, y) {
    bullets.push({ x: x, y: y, vy: -560, dmg: bulletDmg(), pierce: G.up.fire >= 3 ? 1 : 0 });
    if (G.up.wing > 0) { bullets.push({ x: x - 18, y: y, vy: -560, dmg: bulletDmg() * 0.6, pierce: 0 }); bullets.push({ x: x + 18, y: y, vy: -560, dmg: bulletDmg() * 0.6, pierce: 0 }); }
  }
  function burst(x, y, color, n) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 180;
      particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.5, col: color, r: 1.5 + Math.random() * 3 });
    }
  }
  function floaty(x, y, t, col) { floaties.push({ x: x, y: y, t: t, col: col || '#fff', life: 1 }); }

  function damageRock(rock, dmg, idx) {
    rock.hp -= dmg;
    burst(rock.x, rock.y, rock.boss ? '#c084fc' : '#fb923c', rock.boss ? 14 : 6);
    if (rock.hp > 0) { YG.click(); return; }
    // 击碎
    combo++; if (combo > G.maxCombo) G.maxCombo = combo;
    if (combo >= 20) unlockAch('combo20');
    if (!G.ach.first) unlockAch('first');
    var mult = 1 + Math.floor(combo / 5) * 0.5;
    var pts = Math.round((rock.boss ? 300 : rock.type === 'heavy' ? 30 : 10) * Math.min(4, mult));
    G.score += pts; G.killed++; G.totalKilled++;
    floaty(rock.x, rock.y, '+' + pts, rock.boss ? '#c084fc' : '#a3e635');
    var en = rock.boss ? 40 : rock.type === 'heavy' ? 6 : 2;
    if (!rock.boss) for (var i = 0; i < (rock.type === 'heavy' ? 3 : 1); i++) crystals.push({ x: rock.x + (Math.random() - .5) * 20, y: rock.y, vy: 0, val: Math.ceil(en / (rock.type === 'heavy' ? 3 : 1)) });
    if (rock.boss) {
      G.bossKilled++;
      if (G.bossKilled >= 3) unlockAch('boss3'); else unlockAch('boss1');
      burst(rock.x, rock.y, '#f0abfc', 40);
      shockwave = { x: rock.x, y: rock.y, r: 10, life: 1 };
      G.energy += 40;
    }
    // 分裂
    if (rock.type === 'split') {
      for (var j = 0; j < 2; j++) rocks.push({ type: 'normal', x: rock.x + (j ? 18 : -18), y: rock.y, vy: rock.vy * 1.1, r: 9, hp: 1, maxhp: 1, rot: 0, spin: 4, boss: false });
    }
    rocks.splice(idx, 1);
    YG.good();
  }

  var shockwave = null;
  function usePulse() {
    if (G.pulses <= 0 || !G.running) return;
    G.pulses--; pulseFlash = 0.6;
    shockwave = { x: W / 2, y: H / 2, r: 10, life: 1 };
    var count = rocks.length;
    for (var i = rocks.length - 1; i >= 0; i--) {
      var rk = rocks[i];
      if (rk.boss) { rk.hp -= 6; if (rk.hp <= 0) { rocks.splice(i, 1); G.bossKilled++; G.score += 300; } }
      else { burst(rk.x, rk.y, '#7dd3fc', 5); rocks.splice(i, 1); }
    }
    toast('💥 清屏脉冲！清空 ' + count + ' 颗'); YG.good(); updateHUD();
  }
  function useShield() { if (G.shieldBuy > 0 && shield < 1) { G.shieldBuy--; shield = 1; toast('🛡️ 护盾就位'); YG.good(); updateHUD(); } }
  function useSlow() { if (G.slowBuy > 0) { G.slowBuy--; slowT = 3; toast('⏳ 时缓 3 秒'); YG.good(); updateHUD(); } }

  function fireHeld() { if (!G.running) return; spawnBullet(ship.x, ship.y - 10); YG.click(); }
  var keyL = false, keyR = false, keyFire = false, touchX = null;
  function tick(now) {
    if (!G.running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (slowT > 0) slowT -= dt;
    if (pulseFlash > 0) pulseFlash -= dt;
    var slowMul = slowT > 0 ? 0.35 : 1;
    // 移动
    if (keyL) ship.x -= 400 * dt;
    if (keyR) ship.x += 400 * dt;
    if (touchX != null) ship.x += (touchX - ship.x) * Math.min(1, dt * 12);
    ship.x = Math.max(ship.w / 2, Math.min(W - ship.w / 2, ship.x));
    // 射击
    G.fireT = (G.fireT || 0) - dt;
    if ((keyFire || G.autoFire) && G.fireT <= 0) { spawnBullet(ship.x, ship.y - 10); G.fireT = fireRate(); }
    // 生成
    var interval = G.cfg.gap / slowMul * 0.6;
    G.spawnT = (G.spawnT || 0) - dt;
    if (G.spawnT <= 0 && G.spawned < G.cfg.spawn) { spawnRock(); G.spawnT = interval; }
    // 子弹
    for (var i = bullets.length - 1; i >= 0; i--) {
      var b = bullets[i]; b.y += b.vy * dt;
      if (b.y < -20) { bullets.splice(i, 1); continue; }
      for (var j = rocks.length - 1; j >= 0; j--) {
        var rk = rocks[j];
        if (Math.abs(b.x - rk.x) < rk.r + 4 && Math.abs(b.y - rk.y) < rk.r + 8) {
          damageRock(rk, b.dmg, j);
          if (b.pierce > 0) { b.pierce--; } else { bullets.splice(i, 1); }
          break;
        }
      }
    }
    // 陨石下落 + 碰撞
    for (i = rocks.length - 1; i >= 0; i--) {
      var r = rocks[i]; r.y += r.vy * dt * slowMul; r.rot += r.spin * dt;
      if (Math.abs(r.x - ship.x) < r.r + ship.w / 2 - 8 && Math.abs(r.y - ship.y) < r.r + 16) {
        if (shield > 0) { shield = 0; burst(r.x, r.y, '#7dd3fc', 18); rocks.splice(i, 1); toast('🛡️ 护盾抵挡！'); YG.good(); continue; }
        combo = 0; G.lives--; G.hitThisWave = true; burst(r.x, r.y, '#ef4444', 20); rocks.splice(i, 1); YG.bad();
        if (G.lives <= 0) { endGame(false); return; }
        continue;
      }
      if (r.y > H + 60) { rocks.splice(i, 1); combo = 0; }
    }
    // 晶体拾取
    for (i = crystals.length - 1; i >= 0; i--) {
      var cr = crystals[i]; cr.y += 90 * dt;
      var d = Math.hypot(cr.x - ship.x, cr.y - ship.y);
      if (d < magnetR()) { cr.x += (ship.x - cr.x) * Math.min(1, dt * 8); cr.y += (ship.y - cr.y) * Math.min(1, dt * 8); }
      if (d < 20) { G.energy += cr.val; crystals.splice(i, 1); YG.click(); }
      else if (cr.y > H + 20) crystals.splice(i, 1);
    }
    // 粒子/飘字
    for (i = particles.length - 1; i >= 0; i--) { var pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt; if (pt.life <= 0) particles.splice(i, 1); }
    for (i = floaties.length - 1; i >= 0; i--) { floaties[i].life -= dt * 1.3; floaties[i].y -= dt * 26; if (floaties[i].life <= 0) floaties.splice(i, 1); }
    if (shockwave) { shockwave.r += dt * 700; shockwave.life -= dt * 1.5; if (shockwave.life <= 0) shockwave = null; }
    // 波次结束判定
    if (G.spawned >= G.cfg.spawn && rocks.length === 0) { endWave(); return; }
    draw(); updateHUD();
    raf = requestAnimationFrame(tick);
  }

  function updateHUD() {
    var e;
    if ((e = $('score'))) e.textContent = G.score;
    if ((e = $('best'))) e.textContent = YG.best(ID) || '--';
    if ((e = $('extra'))) e.textContent = '第 ' + G.wave + '/12 波';
    if ((e = $('hudenergy'))) e.textContent = '⚡' + G.energy;
    if ((e = $('hudlives'))) e.textContent = '❤'.repeat(Math.max(0, G.lives));
    if ((e = $('hudcombo'))) e.textContent = combo > 1 ? ('连击 ×' + (1 + Math.floor(combo / 5) * 0.5).toFixed(1)) : '';
    if ((e = $('huditems'))) e.textContent = '脉冲×' + G.pulses + ' 护盾×' + G.shieldBuy + ' 时缓×' + G.slowBuy;
  }

  function draw() {
    c.fillStyle = '#060a18'; c.fillRect(0, 0, W, H);
    // 星空
    for (var i = 0; i < 70; i++) { var sx = (i * 137) % W, sy = (i * 83 + (last / 40)) % H; c.fillStyle = 'rgba(255,255,255,' + (0.15 + (i % 5) * 0.1) + ')'; c.fillRect(sx, sy, 2, 2); }
    if (slowT > 0) { c.fillStyle = 'rgba(96,165,250,.07)'; c.fillRect(0, 0, W, H); }
    // 冲击波
    if (shockwave) { c.strokeStyle = 'rgba(125,211,252,' + Math.max(0, shockwave.life) + ')'; c.lineWidth = 6; c.beginPath(); c.arc(shockwave.x, shockwave.y, shockwave.r, 0, 6.29); c.stroke(); }
    if (pulseFlash > 0) { c.fillStyle = 'rgba(125,211,252,' + (pulseFlash * 0.4) + ')'; c.fillRect(0, 0, W, H); }
    // 陨石
    for (i = 0; i < rocks.length; i++) {
      var r = rocks[i];
      c.save(); c.translate(r.x, r.y); c.rotate(r.rot);
      if (r.boss) {
        c.font = (r.r * 2.2) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(r.e, 0, 0);
      } else {
        c.fillStyle = r.type === 'heavy' ? '#7c5c4a' : r.type === 'split' ? '#a9714b' : '#9a5b3f';
        c.beginPath();
        for (var k = 0; k < 8; k++) { var a = k / 8 * 6.28, rr = r.r * (0.8 + ((k * 37) % 10) / 30); var px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (!k) c.moveTo(px, py); else c.lineTo(px, py); }
        c.closePath(); c.fill();
        c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(r.r * .2, -r.r * .2, r.r * .25, 0, 6.29); c.fill();
      }
      c.restore();
      if ((r.boss || r.type === 'heavy') && r.hp < r.maxhp) {
        var bw = r.r * 2; c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(r.x - bw / 2, r.y - r.r - 8, bw, 4);
        c.fillStyle = '#ef4444'; c.fillRect(r.x - bw / 2, r.y - r.r - 8, bw * (r.hp / r.maxhp), 4);
      }
    }
    // 子弹
    c.fillStyle = G.up.fire >= 3 ? '#c084fc' : '#7dd3fc';
    for (i = 0; i < bullets.length; i++) { var b = bullets[i]; c.fillRect(b.x - 2, b.y - 12, 4, 20); c.fillStyle = 'rgba(125,211,252,.35)'; c.fillRect(b.x - 1, b.y, 2, 30); c.fillStyle = G.up.fire >= 3 ? '#c084fc' : '#7dd3fc'; }
    // 晶体
    for (i = 0; i < crystals.length; i++) { var cr = crystals[i]; c.fillStyle = '#fbbf24'; c.font = '14px sans-serif'; c.textAlign = 'center'; c.fillText('◆', cr.x, cr.y); }
    // 粒子
    for (i = 0; i < particles.length; i++) { var pt = particles[i]; c.globalAlpha = Math.max(0, pt.life); c.fillStyle = pt.col; c.beginPath(); c.arc(pt.x, pt.y, pt.r, 0, 6.29); c.fill(); }
    c.globalAlpha = 1;
    // 飞船
    if (shield > 0) { c.strokeStyle = 'rgba(125,211,252,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(ship.x, ship.y, 34, 0, 6.29); c.stroke(); }
    c.fillStyle = '#60a5fa'; c.beginPath(); c.moveTo(ship.x, ship.y - 24); c.lineTo(ship.x - ship.w / 2, ship.y + 18); c.lineTo(ship.x + ship.w / 2, ship.y + 18); c.closePath(); c.fill();
    c.fillStyle = '#a3e635'; c.fillRect(ship.x - 8, ship.y + 10, 16, 14);
    c.fillStyle = '#fde047'; c.fillRect(ship.x - 4, ship.y - 12, 8, 10);
    // 飘字
    for (i = 0; i < floaties.length; i++) { var f = floaties[i]; c.globalAlpha = Math.max(0, f.life); c.fillStyle = f.col; c.font = 'bold 17px sans-serif'; c.textAlign = 'center'; c.fillText(f.t, f.x, f.y); }
    c.globalAlpha = 1;
    // BOSS 血条
    var boss = null;
    for (i = 0; i < rocks.length; i++) if (rocks[i].boss) { boss = rocks[i]; break; }
    if (boss) { c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(W / 2 - 150, 20, 300, 10); c.fillStyle = '#c084fc'; c.fillRect(W / 2 - 150, 20, 300 * (boss.hp / boss.maxhp), 10); c.fillStyle = '#e9d5ff'; c.font = '13px sans-serif'; c.textAlign = 'center'; c.fillText(boss.name, W / 2, 48); }
    // 提示
    c.textAlign = 'left'; c.fillStyle = 'rgba(233,247,239,.8)'; c.font = '12px sans-serif'; c.fillText('← → / A D 移动　空格齐射　Q脉冲 E护盾 F时缓', 12, H - 12);
  }

  /* ============ 波间商店 ============ */
  function renderShop() {
    var box = $('upgrades');
    if (!box) return;
    var items = [
      { k: 'fire', n: '火力', e: '🔥', lv: G.up.fire, max: 5, d: '炮弹伤害 +0.7，Lv3 穿透' },
      { k: 'rate', n: '射速', e: '⚡', lv: G.up.rate, max: 6, d: '射击间隔 -0.055s' },
      { k: 'shield', n: '护盾', e: '🛡️', lv: G.up.shield, max: 3, d: '每波开局护盾，Lv3 常驻' },
      { k: 'magnet', n: '磁力', e: '🧲', lv: G.up.magnet, max: 4, d: '拾取半径 +25' },
      { k: 'wing', n: '僚机', e: '🛩️', lv: G.up.wing, max: 2, d: '额外两侧炮口' }
    ];
    box.innerHTML = items.map(function (it) {
      var cost = upgradeCost(it.k, it.lv), dis = G.energy < cost || it.lv >= it.max;
      return '<div class="up-row"><span class="upn">' + it.e + ' ' + it.n + ' <small>Lv.' + it.lv + '</small></span>' +
        '<span class="upd">' + it.d + '</span>' +
        '<button class="act" data-k="' + it.k + '" ' + (dis ? 'disabled' : '') + '>' + (it.lv >= it.max ? '满级' : '⚡' + cost) + '</button></div>';
    }).join('') +
      '<div class="buy-row"><button class="act" id="buyLife">❤ 补命 ⚡40</button><button class="act" id="buyPulse">💥 脉冲 ⚡25</button><button class="act" id="buyShieldB">🛡️ 护盾 ⚡25</button><button class="act" id="buySlow">⏳ 时缓 ⚡20</button></div>';
    Array.prototype.forEach.call(box.querySelectorAll('[data-k]'), function (btn) {
      btn.onclick = function () {
        var k = btn.getAttribute('data-k'), cost = upgradeCost(k, G.up[k]);
        if (G.energy < cost) return;
        G.energy -= cost; G.up[k]++;
        if (k === 'fire' && G.up.fire >= 4) unlockAch('maxfire');
        YG.good(); updateHUD(); renderShop();
        $('ovText').textContent = '剩余能量 ⚡' + G.energy + '。选择升级路线，准备迎接第 ' + (G.wave + 1) + ' 波。';
      };
    });
    $('buyLife').onclick = function () { if (G.energy >= 40) { G.energy -= 40; G.lives++; YG.good(); updateHUD(); renderShop(); } };
    $('buyPulse').onclick = function () { if (G.energy >= 25) { G.energy -= 25; G.pulses++; YG.good(); updateHUD(); renderShop(); } };
    $('buyShieldB').onclick = function () { if (G.energy >= 25) { G.energy -= 25; G.shieldBuy++; YG.good(); updateHUD(); renderShop(); } };
    $('buySlow').onclick = function () { if (G.energy >= 20) { G.energy -= 20; G.slowBuy++; YG.good(); updateHUD(); renderShop(); } };
  }

  /* ============ 输入 ============ */
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keyL = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keyR = true; e.preventDefault(); }
    else if (k === ' ') { keyFire = true; e.preventDefault(); }
    else if (k === 'q') usePulse();
    else if (k === 'e') useShield();
    else if (k === 'f') useSlow();
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keyL = false;
    else if (k === 'arrowright' || k === 'd') keyR = false;
    else if (k === ' ') keyFire = false;
  });
  function setTouch(e) { var r = cv.getBoundingClientRect(); touchX = (e.clientX - r.left) * (W / r.width); }
  cv.addEventListener('pointerdown', function (e) { if (G.screen === 'play') { setTouch(e); keyFire = true; e.preventDefault(); } });
  cv.addEventListener('pointermove', function (e) { if (G.screen === 'play') setTouch(e); });
  window.addEventListener('pointerup', function () { touchX = null; keyFire = false; });

  /* ============ 生命周期 ============ */
  function startGame() {
    G = fresh();
    $('wavebar').classList.remove('hidden');
    $('upgrades').innerHTML = '';
    startWave();
  }
  $('newBtn').onclick = function () { YG.click(); startGame(); };
  $('ovAgain').onclick = function () {
    YG.click();
    if (G.screen === 'shop') nextWave(); else startGame();
  };
  $('btnPulse') && ($('btnPulse').onclick = usePulse);
  $('btnShield') && ($('btnShield').onclick = useShield);
  $('btnSlow') && ($('btnSlow').onclick = useSlow);

  G = fresh();
  $('wavebar').classList.add('hidden');
  updateHUD();
})();
