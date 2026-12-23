/* 秘境回廊 · 九转迷宫：12 层机关迷宫 / 钥匙符文 / 守卫石门 / 永久升级 */
(function () {
  'use strict';
  var ID = 'maze-racer-3d';
  var $ = function (id) { return document.getElementById(id); };
  var LAYERS = 12;
  var UPGRADES = [
    { k: 'compass', n: '罗盘视野', desc: '小地图探索半径 +1 格/级', max: 3, cost: [90, 170, 280] },
    { k: 'boots', n: '疾步靴', desc: '移动速度 +12%/级', max: 3, cost: [80, 150, 250] },
    { k: 'hourglass', n: '时间沙漏', desc: '每层起始时间 +6 秒/级', max: 3, cost: [100, 180, 300] },
    { k: 'charm', n: '护身符', desc: '生命上限 +1/级', max: 2, cost: [140, 260] },
    { k: 'sense', n: '符文感知', desc: '墨玉符得分 +20%/级', max: 3, cost: [110, 200, 320] },
    { k: 'silent', n: '静音步', desc: '受击无敌时间 +0.6 秒/级', max: 2, cost: [120, 220] }
  ];
  var ACHV = [
    { k: 'first', n: '初入回廊', d: '完成第 1 层' },
    { k: 'allrune', n: '全符收集', d: '单层收齐全部墨玉符' },
    { k: 'nohit', n: '零伤通关', d: '无伤通过任意一层' },
    { k: 'combo10', n: '十连符文', d: '达成 10 连符文' },
    { k: 'fog', n: '雾中行者', d: '通过第 5 层' },
    { k: 'gate', n: '机关通晓', d: '通过第 7 层' },
    { k: 'allstar', n: '十二星辉', d: '累计获得 12 颗星' },
    { k: 'day6', n: '深廊探险家', d: '完成第 6 层' },
    { k: 'day12', n: '机关心继承者', d: '完成第 12 层迷宫之心' },
    { k: 'rich', n: '墨门藏家', d: '累计获得 500 机关币' }
  ];
  var LORE = {
    3: '残卷一 · 墨门以机关守护青松岭地脉，凡入廊者须先辨路，再论取舍。',
    6: '残卷二 · 第七层石门每十二息开合一次，原是给守门弟子留的暗号。',
    9: '残卷三 · 掌门将机关心藏于第十二层，只为等一个不为贪念而来的人。',
    12: '终卷 · 回廊尽头并无宝藏，只有让后来者在迷雾中学会辨路的心意。'
  };
  var ITEM_INFO = {
    hourglass: { n: '⏳ 沙漏', d: '+8 秒' },
    compass: { n: '🧭 全图罗盘', d: '10 秒全图可见' },
    shield: { n: '🛡 护盾', d: '挡一次守卫' },
    haste: { n: '⚡ 疾风', d: '6 秒提速 40%' }
  };

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_mz_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_mz_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function makeRng(seed) { var s = seed | 0; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  var S = {
    phase: 'idle', level: 1, score: 0, coins: 0, unlocked: 1, stars: {}, up: {}, achv: {}, totalCoins: 0,
    size: 9, grid: [], explored: [], runes: [], keys: [], gates: [], guards: [], pickups: [],
    px: 0, pz: 0, yaw: 0, pitch: -0.06, timeLeft: 0, timeMax: 0, hp: 3, hpMax: 3,
    keysGot: 0, runesGot: 0, runesTotal: 0, combo: 0, bestCombo: 0, hits: 0, invuln: 0,
    items: { hourglass: 1, compass: 0, shield: 0, haste: 0 },
    fullMapT: 0, hasteT: 0, slowT: 0, t: 0, uiT: 0, toastT: 0, hurtT: 0
  };
  S.coins = load('coins', 0); S.unlocked = load('unlocked', 1); S.stars = load('stars', {});
  S.up = load('up', {}); S.achv = load('achv', {}); S.totalCoins = load('total', 0);
  var cv = $('cv'), r = null, glOK = false;
  try { r = new M3D.Renderer(cv); glOK = !!(r && !r.glError); } catch (e) { glOK = false; }
  var mm = $('minimap'), mctx = mm ? mm.getContext('2d') : null;
  function resize() {
    var w = cv.clientWidth || 900;
    cv.width = Math.min(1200, Math.round(w * Math.min(2, window.devicePixelRatio || 1)));
    cv.height = Math.round(cv.width * 500 / 900);
  }
  window.addEventListener('resize', resize); resize();

  function say(t) { /* 关卡内提示由 toast / hud 展示 */ }
  function toast(text) { var t = $('toast'); if (!t) return; t.textContent = text; t.classList.add('show'); S.toastT = 1.6; }
  function popCombo() {
    var c = $('comboPop');
    c.textContent = '×' + (1 + Math.min(1.5, S.combo * 0.15)).toFixed(2) + ' 连击 ' + S.combo;
    c.classList.add('show'); setTimeout(function () { c.classList.remove('show'); }, 850);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .18, 'sine', .06); }, 130); }
    else if (kind === 'coin') { YG.tone(880, .07, 'triangle', .06); setTimeout(function () { YG.tone(1174, .1, 'triangle', .05); }, 55); }
    else YG.click();
  }
  function addScore(n) { S.score = Math.max(0, S.score + Math.round(n)); if (window.YG) YG.best(ID, S.score); $('score').textContent = S.score; }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      addScore(150); sfx('perfect'); renderPanels();
    }
  }
  function addCoins(n) {
    S.coins += n; S.totalCoins += n;
    save('coins', S.coins); save('total', S.totalCoins);
    if (S.totalCoins >= 500) grantAchv('rich');
  }
  function sizeFor(lv) { return 9 + Math.floor((lv - 1) / 2) * 2; }
  function keysFor(lv) { return lv >= 10 ? 3 : (lv >= 4 ? 2 : 1); }
  function guardsFor(lv) { return lv === 12 ? 4 : Math.min(4, Math.floor(lv / 3)); }
  function timeFor(lv) { return Math.max(52, 82 - lv * 2) + (S.up.hourglass || 0) * 6; }
  function gateCount(lv) { return lv >= 7 ? Math.min(5, 1 + Math.floor((lv - 7) / 2)) : 0; }
  function wx(gx) { return gx - S.size / 2 + 0.5; }
  function wz(gz) { return gz - S.size / 2 + 0.5; }

  function buildMaze(lv) {
    var sz = sizeFor(lv), rng = makeRng(7919 * lv + 313);
    S.size = sz; S.yaw = 0;
    var g = [];
    for (var y = 0; y < sz; y++) { g[y] = []; for (var x = 0; x < sz; x++) g[y][x] = 1; }
    var stack = [[1, 1]]; g[1][1] = 0;
    while (stack.length) {
      var cur = stack[stack.length - 1], dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
      // 洗牌
      for (var i = dirs.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var tmp = dirs[i]; dirs[i] = dirs[j]; dirs[j] = tmp; }
      var moved = false;
      for (var d = 0; d < 4; d++) {
        var nx = cur[0] + dirs[d][0], nz = cur[1] + dirs[d][1];
        if (nx > 0 && nz > 0 && nx < sz - 1 && nz < sz - 1 && g[nz][nx] === 1) {
          g[cur[1] + dirs[d][1] / 2][cur[0] + dirs[d][0] / 2] = 0;
          g[nz][nx] = 0; stack.push([nx, nz]); moved = true; break;
        }
      }
      if (!moved) stack.pop();
    }
    // 打通回路（层数越高越开放）
    var loops = Math.floor(sz * (0.35 + lv * 0.03));
    for (var k = 0; k < loops; k++) {
      var x2 = 1 + Math.floor(rng() * (sz - 2)), y2 = 1 + Math.floor(rng() * (sz - 2));
      if (g[y2][x2] === 1 && ((g[y2 - 1][x2] === 0 && g[y2 + 1][x2] === 0) || (g[y2][x2 - 1] === 0 && g[y2][x2 + 1] === 0))) g[y2][x2] = 0;
    }
    S.grid = g;
    // BFS 距离
    var dist = [], q = [[1, 1]];
    for (var a = 0; a < sz; a++) { dist[a] = []; for (var b = 0; b < sz; b++) dist[a][b] = -1; }
    dist[1][1] = 0;
    while (q.length) {
      var c = q.shift(), dd = dist[c[1]][c[0]];
      var nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var n = 0; n < 4; n++) {
        var tx = c[0] + nb[n][0], ty = c[1] + nb[n][1];
        if (tx > 0 && ty > 0 && tx < sz - 1 && ty < sz - 1 && g[ty][tx] === 0 && dist[ty][tx] < 0) {
          dist[ty][tx] = dd + 1; q.push([tx, ty]);
        }
      }
    }
    var cells = [];
    for (var yy = 1; yy < sz - 1; yy++) for (var xx = 1; xx < sz - 1; xx++) if (g[yy][xx] === 0 && dist[yy][xx] > 0) cells.push({ x: xx, y: yy, d: dist[yy][xx] });
    cells.sort(function (p, q2) { return q2.d - p.d; });
    var exit = cells[0];
    S.exit = { x: exit.x, y: exit.y };
    // 远距格选钥匙、中近距格选符文与道具
    var pool = cells.slice(1);
    S.keys = []; S.runes = []; S.pickups = []; S.gates = []; S.guards = [];
    var keyN = keysFor(lv);
    for (var ki = 0; ki < keyN && pool.length; ki++) {
      var idx = Math.min(pool.length - 1, Math.floor(rng() * Math.min(pool.length, Math.max(3, Math.floor(pool.length * 0.4)))));
      S.keys.push({ x: pool[idx].x, y: pool[idx].y, got: false }); pool.splice(idx, 1);
    }
    var runeN = Math.min(20, 6 + lv * 2);
    for (var ri = 0; ri < runeN && pool.length; ri++) {
      var idx2 = Math.floor(rng() * Math.min(pool.length, Math.max(4, Math.floor(pool.length * 0.85))));
      S.runes.push({ x: pool[idx2].x, y: pool[idx2].y, got: false }); pool.splice(idx2, 1);
    }
    S.runesTotal = S.runes.length;
    // 保证起点正前方通路有 1 个符文，开场即可获得反馈
    var startDirs = [[1, 2], [2, 1], [1, 0], [0, 1]];
    for (var sd = 0; sd < startDirs.length; sd++) {
      var sfx2 = startDirs[sd][0], sfy2 = startDirs[sd][1];
      if (sfx2 > 0 && sfy2 > 0 && sfx2 < sz - 1 && sfy2 < sz - 1 && g[sfy2][sfx2] === 0) {
        S.runes.push({ x: sfx2, y: sfy2, got: false });
        S.runesTotal = S.runes.length;
        S.yaw = Math.atan2(wx(sfx2) - wx(1), -(wz(sfy2) - wz(1)));
        break;
      }
    }
    var itemTypes = ['hourglass', 'compass', 'shield', 'haste'];
    for (var pi = 0; pi < 3 && pool.length; pi++) {
      var idx3 = Math.floor(rng() * pool.length);
      S.pickups.push({ x: pool[idx3].x, y: pool[idx3].y, kind: itemTypes[(lv + pi) % 4], got: false }); pool.splice(idx3, 1);
    }
    // 定时石门（放在通道上）
    var gateN = gateCount(lv);
    var corridors = cells.filter(function (c) { return c.d > 3 && (g[c.y - 1][c.x] + g[c.y + 1][c.x] === 1) && (g[c.y][c.x - 1] + g[c.y][c.x + 1] === 1) && !(c.x === S.exit.x && c.y === S.exit.y); });
    for (var gi = 0; gi < gateN && corridors.length; gi++) {
      var cidx = Math.floor(rng() * corridors.length), cc = corridors.splice(cidx, 1)[0];
      S.gates.push({ x: cc.x, y: cc.y, period: 4.8 + (gi % 2), offset: gi * 1.7 });
    }
    // 守卫（在通路上巡逻，远离起点）
    var guardN = guardsFor(lv);
    var gpool = cells.filter(function (c) { return c.d > Math.max(3, sz * 0.7); });
    if (!gpool.length) gpool = cells.slice(2);
    for (var ui = 0; ui < guardN && gpool.length; ui++) {
      var uidx = Math.floor(rng() * gpool.length), uc = gpool.splice(uidx, 1)[0];
      S.guards.push({ x: wx(uc.x), z: wz(uc.y), gx: uc.x, gy: uc.y, dir: Math.floor(rng() * 4), moveT: 0.6, speed: 1.6 + lv * 0.07 });
    }
    S.explored = [];
    for (var ey = 0; ey < sz; ey++) { S.explored[ey] = []; for (var ex = 0; ex < sz; ex++) S.explored[ey][ex] = false; }
    S.px = wx(1); S.pz = wz(1); S.pitch = -0.06;
    S.timeMax = timeFor(lv); S.timeLeft = S.timeMax;
    S.hpMax = 3 + (S.up.charm || 0); S.hp = S.hpMax;
    S.keysGot = 0; S.runesGot = 0; S.combo = 0; S.bestCombo = 0; S.hits = 0; S.invuln = 0;
    S.fullMapT = 0; S.hasteT = 0; S.slowT = 0; S.t = 0;
    S.items = { hourglass: 1, compass: (S.up.compass || 0) >= 2 ? 1 : 0, shield: (S.up.charm || 0) >= 1 ? 1 : 0, haste: 0 };
    reveal();
  }
  function reveal() {
    var rad = 1 + (S.up.compass || 0);
    if (S.fullMapT > 0) rad = 99;
    var gx = Math.floor(S.px + S.size / 2), gz = Math.floor(S.pz + S.size / 2);
    for (var y = Math.max(0, gz - rad); y <= Math.min(S.size - 1, gz + rad); y++)
      for (var x = Math.max(0, gx - rad); x <= Math.min(S.size - 1, gx + rad); x++)
        if (S.explored[y]) S.explored[y][x] = true;
  }
  function gateClosed(gt) { return ((S.t + gt.offset) % gt.period) < gt.period * 0.45; }
  function blockedAt(x, z) {
    var gx = Math.floor(x + S.size / 2), gz = Math.floor(z + S.size / 2);
    if (gx < 0 || gz < 0 || gx >= S.size || gz >= S.size) return true;
    if (S.grid[gz][gx] === 1) return true;
    for (var i = 0; i < S.gates.length; i++) if (S.gates[i].x === gx && S.gates[i].y === gz && gateClosed(S.gates[i])) return true;
    return false;
  }
  function canStand(x, z) {
    var rad = 0.27;
    return !blockedAt(x + rad, z + rad) && !blockedAt(x - rad, z + rad) && !blockedAt(x + rad, z - rad) && !blockedAt(x - rad, z - rad);
  }

  function startLevel(lv) {
    if (lv > S.unlocked) { toast('先通过前一层才能解锁'); return; }
    S.level = lv; S.phase = 'playing'; buildMaze(lv);
    $('overlay').classList.add('hidden');
    toast('🌀 进入第 ' + lv + ' 层 · ' + (lv === 12 ? '迷宫之心' : '墨门回廊'));
    sfx('good'); renderUI(); renderPanels();
  }
  function resetAll() {
    S.phase = 'idle'; S.level = 1; S.score = 0;
    S.up = load('up', {}); S.achv = load('achv', {});
    S.unlocked = load('unlocked', 1); S.stars = load('stars', {});
    S.coins = load('coins', 0);
    showOverlay('🌀 秘境回廊', '墨门十二层机关回廊。集齐钥匙、连收符文、躲开守卫与石门，取回机关心。', '进入第 1 层');
    renderPanels();
  }
  function buyUpgrade(k) {
    var u = null; for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) u = UPGRADES[i];
    if (!u) return;
    var lv = S.up[k] || 0; if (lv >= u.max) return;
    var c = upCost(u, lv);
    if (S.coins < c) { sfx('bad'); toast('机关币不足，需要 ' + c); return; }
    S.coins -= c; S.up[k] = lv + 1; save('coins', S.coins); save('up', S.up);
    sfx('perfect'); toast('🔧 ' + u.n + ' Lv.' + (lv + 1)); renderPanels();
  }
  function useItem() {
    var order = [];
    if (S.timeLeft < 25 && S.items.hourglass > 0) order.push('hourglass');
    if (S.items.shield > 0) order.push('shield');
    if (S.items.haste > 0) order.push('haste');
    if (S.items.compass > 0) order.push('compass');
    if (S.items.hourglass > 0) order.push('hourglass');
    if (!order.length) { toast('背包里没有可用道具'); return; }
    var k = order[0]; S.items[k]--;
    if (k === 'hourglass') { S.timeLeft += 8; toast('⏳ 沙漏：+8 秒'); }
    else if (k === 'compass') { S.fullMapT = 10; reveal(); toast('🧭 全图罗盘：10 秒全图可见'); }
    else if (k === 'shield') { S.shield = true; toast('🛡 护盾：抵挡一次守卫'); }
    else if (k === 'haste') { S.hasteT = 6; toast('⚡ 疾风：6 秒提速'); }
    sfx('perfect'); renderUI();
  }
  function hurt(reason) {
    if (S.invuln > 0) return;
    if (S.shield) { S.shield = false; S.invuln = 1.2; toast('🛡 护盾挡下了' + reason); sfx('good'); return; }
    S.hp--; S.hits++; S.combo = 0; S.timeLeft = Math.max(0, S.timeLeft - 5);
    S.invuln = 1.2 + (S.up.silent || 0) * 0.6; S.hurtT = 0.45;
    $('hurtFlash').classList.add('on');
    sfx('bad'); toast('💥 ' + reason + '：生命 −1，时间 −5s');
    if (S.hp <= 0) finish(false, '生命耗尽');
    renderUI();
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html; $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden'); renderPanels();
  }
  function finish(win, reason) {
    if (S.phase !== 'playing') return;
    S.phase = win ? 'win' : 'over';
    var collected = S.runesGot, total = S.runesTotal;
    var star = 0;
    if (win) {
      star = (S.hits === 0 && S.timeLeft > S.timeMax * 0.2 && collected >= total * 0.7) ? 3 :
        (S.timeLeft > 8 ? 2 : 1);
      var bonus = Math.round(S.timeLeft * 6 + star * 100 + (S.level === 12 ? 800 : 0));
      addScore(bonus);
      var coinGain = Math.round(30 + S.level * 8 + S.timeLeft * 2 + collected * 5 + star * 20);
      addCoins(coinGain);
      if (star > (S.stars[S.level] || 0)) { S.stars[S.level] = star; save('stars', S.stars); }
      if (S.level + 1 > S.unlocked && S.level < LAYERS) { S.unlocked = S.level + 1; save('unlocked', S.unlocked); }
      if (S.level === 1) grantAchv('first');
      if (S.level >= 5) grantAchv('fog');
      if (S.level >= 6) grantAchv('day6');
      if (S.level >= 7) grantAchv('gate');
      if (S.level === 12) grantAchv('day12');
      if (collected >= total && total > 0) grantAchv('allrune');
      if (S.hits === 0) grantAchv('nohit');
      var sum = 0; for (var k in S.stars) sum += S.stars[k];
      if (sum >= 12) grantAchv('allstar');
      sfx('perfect');
      var loreTxt = LORE[S.level] ? '<br><span style="color:#f4c95d">' + LORE[S.level] + '</span>' : '';
      if (S.level >= LAYERS) {
        showOverlay('🏆 墨门机关心', '你走通了十二层回廊，取回了机关心！<br>最终得分 <b>' + S.score + '</b> · 机关币 ' + S.coins +
          ' · 累计星数 ' + sum + ' · 最高连击 ' + S.bestCombo + loreTxt, '再闯一次');
      } else {
        showOverlay('✨ 第 ' + S.level + ' 层通过 ' + new Array(star + 1).join('⭐'),
          '时间奖励 +' + Math.round(S.timeLeft * 6) + ' · 星级 +' + star * 100 + ' · 机关币 +' + coinGain +
          '<br>墨玉符 ' + collected + '/' + total + ' · 最高连击 ' + S.bestCombo + ' · 受击 ' + S.hits +
          '<br><span style="color:#a3e635">第 ' + (S.level + 1) + ' 层已解锁</span>' + loreTxt,
          '进入第 ' + (S.level + 1) + ' 层');
      }
    } else {
      addCoins(Math.round((30 + S.level * 8) * 0.5));
      sfx('bad');
      showOverlay('🛑 折戟第 ' + S.level + ' 层', reason + '。已收集墨玉符 ' + collected + '/' + total +
        '，钥匙 ' + S.keysGot + '/' + S.keys.length + '，最高连击 ' + S.bestCombo +
        '<br>本局得分 ' + S.score + ' · 最佳 ' + (YG.best(ID) || 0) + ' · 保留 50% 机关币', '重试第 ' + S.level + ' 层');
    }
    renderUI();
  }
  function retreat() {
    if (S.phase !== 'playing') return;
    finish(false, '主动撤退回入口');
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.hurtT > 0) { S.hurtT -= dt; if (S.hurtT <= 0) $('hurtFlash').classList.remove('on'); }
    if (S.phase !== 'playing') return;
    var d = dt, k = S.ctrl;
    S.t += d; S.timeLeft -= d;
    if (S.invuln > 0) S.invuln -= d;
    if (S.fullMapT > 0) { S.fullMapT -= d; if (S.fullMapT <= 0) reveal(); }
    if (S.hasteT > 0) S.hasteT -= d;
    if (S.slowT > 0) S.slowT -= d;
    // 转向
    var turn = 2.1 * d;
    if (k.q || k.arrowleft) S.yaw -= turn;
    if (k.r || k.arrowright) S.yaw += turn;
    // 移动
    var fwd = ((k.w || k.arrowup) ? 1 : 0) - ((k.s || k.arrowdown) ? 1 : 0) + S.touchZ;
    var str = (k.d ? 1 : 0) - (k.a ? 1 : 0) + S.touchX;
    var mag = Math.hypot(fwd, str); if (mag > 1) { fwd /= mag; str /= mag; }
    var spd = (2.9 + (S.up.boots || 0) * 0.35) * (S.hasteT > 0 ? 1.4 : 1) * (S.slowT > 0 ? 0.55 : 1) * d;
    var fx = Math.sin(S.yaw), fz = -Math.cos(S.yaw), rx = Math.cos(S.yaw), rz = Math.sin(S.yaw);
    var vx = (fx * fwd + rx * str) * spd, vz = (fz * fwd + rz * str) * spd;
    if (canStand(S.px + vx, S.pz)) S.px += vx;
    if (canStand(S.px, S.pz + vz)) S.pz += vz;
    reveal();
    // 拾取
    for (var i = 0; i < S.runes.length; i++) {
      var o = S.runes[i]; if (o.got) continue;
      if (Math.hypot(S.px - wx(o.x), S.pz - wz(o.y)) < 0.6) {
        o.got = true; S.runesGot++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
        var mult = 1 + Math.min(1.5, S.combo * 0.15);
        addScore(25 * mult * (1 + (S.up.sense || 0) * 0.2));
        sfx('coin'); popCombo();
        if (S.combo >= 10) grantAchv('combo10');
      }
    }
    for (var j = 0; j < S.keys.length; j++) {
      var ky = S.keys[j]; if (ky.got) continue;
      if (Math.hypot(S.px - wx(ky.x), S.pz - wz(ky.y)) < 0.65) {
        ky.got = true; S.keysGot++; addScore(90); sfx('perfect'); toast('🔑 拾取钥匙 ' + S.keysGot + '/' + S.keys.length);
      }
    }
    for (var p = 0; p < S.pickups.length; p++) {
      var pk = S.pickups[p]; if (pk.got) continue;
      if (Math.hypot(S.px - wx(pk.x), S.pz - wz(pk.y)) < 0.65) {
        pk.got = true; S.items[pk.kind] = (S.items[pk.kind] || 0) + 1;
        addScore(20); sfx('good'); toast('🎒 获得道具 ' + ITEM_INFO[pk.kind].n);
      }
    }
    // 守卫巡逻
    var dirs = [[0, -1], [0, 1], [1, 0], [-1, 0]];
    for (var g = 0; g < S.guards.length; g++) {
      var gd = S.guards[g];
      gd.moveT -= d * (S.level === 12 ? 1 + (1 - S.timeLeft / S.timeMax) * 0.9 : 1);
      if (gd.moveT <= 0) {
        gd.moveT = 1 / gd.speed;
        var dd = dirs[gd.dir], nx = gd.gx + dd[0], ny = gd.gy + dd[1];
        if (nx > 0 && ny > 0 && nx < S.size - 1 && ny < S.size - 1 && S.grid[ny][nx] === 0) {
          gd.gx = nx; gd.gy = ny;
        } else {
          var turned = false;
          for (var t = 1; t <= 3; t++) {
            var nd = (gd.dir + t) % 4, tx = gd.gx + dirs[nd][0], ty = gd.gy + dirs[nd][1];
            if (tx > 0 && ty > 0 && tx < S.size - 1 && ty < S.size - 1 && S.grid[ty][tx] === 0) { gd.dir = nd; turned = true; break; }
          }
          if (!turned) gd.dir = (gd.dir + 2) % 4;
        }
      }
      gd.x += (wx(gd.gx) - gd.x) * Math.min(1, d * 6);
      gd.z += (wz(gd.gy) - gd.z) * Math.min(1, d * 6);
      if (Math.hypot(S.px - gd.x, S.pz - gd.z) < 0.62) hurt('撞上巡逻石像');
    }
    // 出口
    if (Math.hypot(S.px - wx(S.exit.x), S.pz - wz(S.exit.y)) < 0.75) {
      if (S.keysGot >= S.keys.length) finish(true, '出口开启');
      else if (S.toastT <= 0) toast('🔒 出口未开启，还需 ' + (S.keys.length - S.keysGot) + ' 把钥匙');
    }
    if (S.timeLeft <= 0) { S.timeLeft = 0; finish(false, '时间耗尽'); return; }
    S.uiT += d;
    if (S.uiT >= 0.15) { S.uiT = 0; renderUI(); }
  }

  function renderUI() {
    $('score').textContent = S.score;
    $('extra').textContent = Math.max(0, Math.ceil(S.timeLeft)) + 's';
    $('vitals').textContent = S.hp + '/' + S.hpMax + ' · 🔑' + S.keysGot + '/' + S.keys.length;
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best(ID) || '--';
    var itemList = [];
    for (var k in S.items) if (S.items[k] > 0) itemList.push(ITEM_INFO[k].n + '×' + S.items[k]);
    $('hudline').textContent = '第 ' + S.level + '/' + LAYERS + ' 层' + (S.level === 12 ? ' · 迷宫之心' : '') +
      ' · 钥匙 ' + S.keysGot + '/' + S.keys.length + ' · 墨玉符 ' + S.runesGot + '/' + S.runesTotal +
      ' · 连击 ' + S.combo + ' · 生命 ' + S.hp + '/' + S.hpMax +
      (itemList.length ? ' · 背包 ' + itemList.join(' ') : ' · 背包空');
    // 罗盘指向最近目标
    var target = null, tname = '';
    if (S.keysGot < S.keys.length) {
      var bestD = 999;
      for (var i = 0; i < S.keys.length; i++) if (!S.keys[i].got) {
        var dd = Math.hypot(wx(S.keys[i].x) - S.px, wz(S.keys[i].y) - S.pz);
        if (dd < bestD) { bestD = dd; target = S.keys[i]; tname = '🔑 钥匙'; }
      }
    } else { target = S.exit; tname = '🚪 出口'; }
    if (target) {
      var ang = Math.atan2(wx(target.x) - S.px, -(wz(target.y) - S.pz)) - S.yaw;
      var deg = Math.round(ang * 180 / Math.PI);
      var arrow = deg > 22 && deg < 158 ? '↱ 右' : (deg < -22 && deg > -158 ? '↰ 左' : (Math.abs(deg) >= 158 ? '↺ 后方' : '↑ 正前'));
      $('compass').textContent = '🧭 ' + tname + ' ' + arrow + ' · ' + Math.round(Math.hypot(wx(target.x) - S.px, wz(target.y) - S.pz)) + ' 格';
    }
  }
  function renderMinimap() {
    if (!mctx) return;
    var cell = 128 / S.size;
    mctx.clearRect(0, 0, 128, 128);
    mctx.fillStyle = 'rgba(3,14,9,.92)'; mctx.fillRect(0, 0, 128, 128);
    for (var y = 0; y < S.size; y++) for (var x = 0; x < S.size; x++) {
      if (S.explored[y][x] || S.fullMapT > 0) {
        mctx.fillStyle = S.grid[y][x] === 1 ? '#2a4a3a' : '#0f2a1e';
        mctx.fillRect(x * cell, y * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
    if (S.fullMapT > 0 || S.explored[S.exit.y][S.exit.x]) {
      mctx.fillStyle = S.keysGot >= S.keys.length ? '#38bdf8' : '#64748b';
      mctx.fillRect(S.exit.x * cell, S.exit.y * cell, Math.ceil(cell), Math.ceil(cell));
    }
    for (var i = 0; i < S.keys.length; i++) if (!S.keys[i].got && (S.fullMapT > 0 || S.explored[S.keys[i].y][S.keys[i].x])) {
      mctx.fillStyle = '#facc15'; mctx.fillRect(S.keys[i].x * cell, S.keys[i].y * cell, Math.ceil(cell), Math.ceil(cell));
    }
    var px = (S.px + S.size / 2) * cell, pz = (S.pz + S.size / 2) * cell;
    mctx.fillStyle = '#a3e635';
    mctx.beginPath(); mctx.arc(px, pz, Math.max(2.5, cell * .32), 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#f4c95d'; mctx.lineWidth = 1.5;
    mctx.beginPath(); mctx.moveTo(px, pz); mctx.lineTo(px + Math.sin(S.yaw) * cell * 1.1, pz - Math.cos(S.yaw) * cell * 1.1); mctx.stroke();
  }
  function renderPanels() {
    var sum = 0; for (var k in S.stars) sum += S.stars[k];
    $('starSum').textContent = sum + ' ★';
    $('coinHint').textContent = '机关币 ' + S.coins;
    var gh = '';
    for (var lv = 1; lv <= LAYERS; lv++) {
      var locked = lv > S.unlocked;
      gh += '<div class="lv' + (locked ? ' lock' : '') + (S.level === lv && S.phase === 'playing' ? ' on' : '') + '" data-act="level" data-lv="' + lv + '">' +
        '<b>' + (lv === 12 ? '👑' : lv) + '</b>' + (locked ? '🔒' : new Array((S.stars[lv] || 0) + 1).join('★') || '·') + '</div>';
    }
    $('levelGrid').innerHTML = gh;
    var ltxt = [];
    for (var lk in LORE) if (S.unlocked >= Number(lk)) ltxt.push(LORE[lk]);
    $('lore').innerHTML = ltxt.length ? ltxt.join('<br>') : '每通过 3 层，解锁一段墨门残卷……';
    var uh = '';
    for (var u = 0; u < UPGRADES.length; u++) {
      var it = UPGRADES[u], lv2 = S.up[it.k] || 0, maxed = lv2 >= it.max;
      uh += '<div class="item"><span><b style="color:var(--soft)">' + it.n + '</b> Lv.' + lv2 + '/' + it.max +
        '<br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        '<button class="mini' + (maxed ? '' : ' gold') + '" data-act="up" data-k="' + it.k + '"' + (maxed ? ' disabled' : '') + '>' +
        (maxed ? '满级' : '🪙' + upCost(it, lv2)) + '</button></div>';
    }
    $('upgradeList').innerHTML = uh;
    var ah = '';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    $('achv').innerHTML = ah;
  }

  function drawScene() {
    if (!glOK || !r || S.phase === 'idle') return;
    var fog = 8 + (S.level >= 5 ? 3 : 0) - (S.up.compass || 0) * 0.6;
    var fx = Math.sin(S.yaw) * Math.cos(S.pitch), fy = Math.sin(S.pitch), fz = -Math.cos(S.yaw) * Math.cos(S.pitch);
    var eye = [S.px, 1.45, S.pz], target = [S.px + fx, 1.45 + fy, S.pz + fz];
    r.begin(eye, target, 70, fog * 0.45, fog);
    var wallColor = ['#4b6357', '#526a5e', '#5b6a72', '#6b5f7a', '#7a6252'][Math.min(4, Math.floor(S.level / 3))];
    r.draw('plane', { pos: [0, -.02, 0], scl: [S.size + 4, 1, S.size + 4], color: '#182c22' });
    var gx0 = Math.floor(S.px + S.size / 2), gz0 = Math.floor(S.pz + S.size / 2);
    var range = 7;
    for (var y = Math.max(0, gz0 - range); y <= Math.min(S.size - 1, gz0 + range); y++) {
      for (var x = Math.max(0, gx0 - range); x <= Math.min(S.size - 1, gx0 + range); x++) {
        if (S.grid[y][x] === 1) {
          r.draw('box', { pos: [wx(x), 1.4, wz(y)], scl: [1.02, 2.8, 1.02], color: wallColor });
          if ((x + y) % 5 === 0) r.draw('sphere', { pos: [wx(x), 2.25, wz(y)], scl: [.14, .18, .14], color: '#f59e0b', emis: .8 });
        }
      }
    }
    for (var gi = 0; gi < S.gates.length; gi++) {
      var gt = S.gates[gi];
      if (gateClosed(gt)) r.draw('box', { pos: [wx(gt.x), 1.3, wz(gt.y)], scl: [.92, 2.6, .92], color: '#ef4444', emis: .45 });
      else r.draw('box', { pos: [wx(gt.x), .06, wz(gt.y)], scl: [.9, .08, .9], color: '#a3e635', emis: .4 });
    }
    var now = performance.now() / 1000;
    for (var ri = 0; ri < S.runes.length; ri++) {
      var o = S.runes[ri]; if (o.got) continue;
      if (Math.abs(o.x - gx0) > range || Math.abs(o.y - gz0) > range) continue;
      r.push(); r.translate(wx(o.x), Math.sin(now * 3 + ri) * .08, wz(o.y));
      M3D.models.gem(r, { color: '#38bdf8', s: .55 });
      r.pop();
    }
    for (var ki = 0; ki < S.keys.length; ki++) {
      var ky = S.keys[ki]; if (ky.got) continue;
      r.push(); r.translate(wx(ky.x), Math.sin(now * 3 + ki) * .1, wz(ky.y)); r.rotateY(now * 2);
      M3D.models.star(r, { color: '#facc15', s: .8 });
      r.pop();
    }
    for (var pi = 0; pi < S.pickups.length; pi++) {
      var pk = S.pickups[pi]; if (pk.got) continue;
      r.push(); r.translate(wx(pk.x), .1, wz(pk.y)); r.rotateY(now);
      M3D.models.crate(r, { color: '#a78bfa', s: .55 });
      r.pop();
    }
    // 出口
    r.push(); r.translate(wx(S.exit.x), 0, wz(S.exit.y));
    M3D.models.portal(r, { color: S.keysGot >= S.keys.length ? '#38bdf8' : '#64748b' });
    if (S.keysGot >= S.keys.length) r.draw('torus', { pos: [0, 1.6, 0], scl: [1.3 + Math.sin(now * 4) * .1, 1.3, 1.3], color: '#38bdf8', emis: .7, ry: now });
    r.pop();
    // 守卫
    for (var ui = 0; ui < S.guards.length; ui++) {
      var gd = S.guards[ui];
      r.push(); r.translate(gd.x, 0, gd.z); r.rotateY(now * 1.2);
      M3D.models.robot(r, { color: '#ef4444', s: .82 });
      r.pop();
    }
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    update(dt); drawScene(); renderMinimap();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var keys = {};
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === ' ' || k === 'e') { e.preventDefault(); if (S.phase === 'playing') useItem(); return; }
    if (k === 'enter') { if (S.phase !== 'playing') onOverlay(); return; }
    keys[k === 'arrowup' ? 'arrowup' : k === 'arrowdown' ? 'arrowdown' : k === 'arrowleft' ? 'arrowleft' : k === 'arrowright' ? 'arrowright' : k] = true;
    if (['w', 'a', 's', 'd', 'q', 'r', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) e.preventDefault();
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    keys[k === 'arrowup' ? 'arrowup' : k === 'arrowdown' ? 'arrowdown' : k === 'arrowleft' ? 'arrowleft' : k === 'arrowright' ? 'arrowright' : k] = false;
  });
  S.ctrl = keys; S.touchX = 0; S.touchZ = 0;
  function hold(id, dx, dz) {
    var el = $(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { S.touchX = dx; S.touchZ = dz; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { if (S.touchX === dx && S.touchZ === dz) { S.touchX = 0; S.touchZ = 0; } }); });
  }
  hold('mFwd', 0, 1); hold('mBack', 0, -1); hold('mLeft', -1, 0); hold('mRight', 1, 0);
  $('itemBtn').addEventListener('click', useItem);
  $('retreatBtn').addEventListener('click', retreat);
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'level') startLevel(Number(t.getAttribute('data-lv')));
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
  });
  function onOverlay() {
    if (S.phase === 'win' && S.level < LAYERS) startLevel(S.level + 1);
    else if (S.phase === 'over') startLevel(S.level);
    else startLevel(1);
  }
  $('ovAgain').addEventListener('click', onOverlay);
  $('newBtn').addEventListener('click', resetAll);
  $('soundBtn').addEventListener('click', function () { this.textContent = YG.toggleSound() ? '🔊 音效开' : '🔇 音效关'; });
  $('best').textContent = YG.best(ID) || '--';
  renderPanels(); buildMaze(1); S.phase = 'idle'; renderUI(); drawScene();
})();
