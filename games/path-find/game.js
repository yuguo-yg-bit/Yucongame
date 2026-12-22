/* 玉国游戏 · 迷渊远征：12 层地宫探索 / 火把视野 / 守卫博弈 / 资源取舍 / 营地升级 / BOSS */
(function () {
  'use strict';
  var ID = 'path-find', BEST_KEY = 'path_find_best', SAVE_KEY = 'path_find_save';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
  var MAX_LV = 12;
  var ACH = [
    { k: 'first', n: '初探地宫', d: '抵达第 2 层' },
    { k: 'rune10', n: '符文收藏家', d: '累计收集 10 枚符文' },
    { k: 'clean', n: '毫发无伤', d: '零受伤通过任意一层' },
    { k: 'torch', n: '火把不灭', d: '带着 ≥50 火油通过一层' },
    { k: 'dodge', n: '鬼影步', d: '累计回避守卫 8 次' },
    { k: 'rich', n: '地宫富商', d: '单局累计获得 400 金币' },
    { k: 'boss', n: '迷渊征服者', d: '破除迷渊之心' }
  ];
  var S = {}, fx = [], banner = null, shake = 0, redFlash = 0, lastT = 0, raf = 0;

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        coinBank: S.coinBank, upOil: S.upOil, upHp: S.upHp, upBag: S.upBag,
        ach: S.ach, maxLv: S.maxLv, stars: S.stars
      }));
    } catch (e) {}
  }
  function sfx(kind) {
    if (kind === 'step') YG.tone(160, .04, 'triangle', .025);
    else if (kind === 'pick') { YG.tone(660, .08, 'sine', .06); setTimeout(function () { YG.tone(990, .12, 'sine', .05); }, 60); }
    else if (kind === 'chest') { YG.note(0); setTimeout(function () { YG.note(2); }, 90); setTimeout(function () { YG.note(4); }, 180); }
    else if (kind === 'hurt') YG.tone(190, .22, 'sawtooth', .08);
    else if (kind === 'door') { YG.tone(300, .12, 'square', .05); setTimeout(function () { YG.tone(440, .14, 'triangle', .05); }, 80); }
    else if (kind === 'down') { YG.note(0); setTimeout(function () { YG.note(2); }, 80); setTimeout(function () { YG.note(4); }, 160); setTimeout(function () { YG.note(7); }, 240); }
    else if (kind === 'boss') { YG.tone(110, .35, 'sawtooth', .09); setTimeout(function () { YG.tone(82, .4, 'sawtooth', .08); }, 160); }
    else if (kind === 'ach') { YG.note(4); setTimeout(function () { YG.note(7); }, 110); }
    else YG.click();
  }
  function toast(text, color) {
    fx.push({ type: 'text', text: text, x: W / 2, y: 110, vy: -22, life: 1.6, color: color || '#a3e635' });
  }
  function floatAt(x, y, text, color) {
    fx.push({ type: 'text', text: text, x: x, y: y, vy: -32, life: 1.2, color: color || '#f4c95d' });
  }
  function burst(x, y, color, n) {
    for (var i = 0; i < (n || 10); i++) {
      var a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 90;
      fx.push({ type: 'dot', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: .55, color: color });
    }
  }
  function showBanner(title, sub) { banner = { t: title, s: sub || '', life: 2.0 }; }
  function unlockAch(k) {
    if (S.ach.indexOf(k) >= 0) return;
    S.ach.push(k);
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n, '#f4c95d'); sfx('ach'); }
    writeSave(); renderAch();
  }
  function renderAch() {
    $('achBox').innerHTML = ACH.map(function (a) {
      return (S.ach.indexOf(a.k) >= 0 ? '<b>🏅 ' + a.n + '</b>' : '🔒 ' + a.n) + ' · ' + a.d;
    }).join('<br>');
  }
  function upgradeCost(k) {
    var lv = k === 'oil' ? S.upOil : k === 'hp' ? S.upHp : S.upBag;
    return Math.round(60 * Math.pow(1.65, lv - 1) / 10) * 10;
  }
  function renderUpgrades() {
    var defs = [['oil', 'upOil'], ['hp', 'upHp'], ['bag', 'upBag']];
    defs.forEach(function (d) {
      var lv = S[d[1]], cost = upgradeCost(d[0]), btn = $(d[1]);
      btn.textContent = 'Lv.' + lv + ' · ' + cost;
      btn.disabled = lv >= 4 || S.coinBank < cost;
    });
  }
  function buyUpgrade(k) {
    var field = k === 'oil' ? 'upOil' : k === 'hp' ? 'upHp' : 'upBag';
    if (S[field] >= 4) return;
    var cost = upgradeCost(k);
    if (S.coinBank < cost) { YG.bad(); return; }
    S.coinBank -= cost; S[field]++;
    if (k === 'oil') { S.oilMax = oilCap(); S.oil = Math.min(S.oilMax, S.oil + 25); }
    if (k === 'hp') { S.hpMax = hpCap(); S.hp = Math.min(S.hpMax, S.hp + 1); }
    sfx('ach'); toast('⬆️ 营地升级成功！', '#a3e635');
    writeSave(); renderUpgrades(); renderHud();
  }
  function oilCap() { return 100 + (S.upOil - 1) * 25; }
  function hpCap() { return 3 + (S.upHp - 1); }

  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, coins: 0, coinBank: sv.coinBank || 0,
      upOil: sv.upOil || 1, upHp: sv.upHp || 1, upBag: sv.upBag || 1,
      ach: sv.ach || [], maxLv: sv.maxLv || 1, stars: sv.stars || {},
      hp: hpCap(), hpMax: hpCap(), oil: oilCap(), oilMax: oilCap(),
      keys: 1, lockpicks: 0, combo: 0, maxCombo: 0,
      items: { oil: 1, heal: sv.upBag || 1, map: 1, bait: 1 },
      runes: 0, runeTotal: 0, runeNeed: 0, seals: 0, sealNeed: 0,
      steps: 0, layerHurt: 0, runeAll: 0, goldAll: 0, dodges: 0,
      guardTimer: 0, bossPulse: 6, running: false, shopMode: false
    };
    renderAch(); renderUpgrades();
  }

  function dims(lv) {
    if (lv <= 3) return { cols: 13, rows: 9 };
    if (lv <= 9) return { cols: 15, rows: 10 };
    return { cols: 17, rows: 11 };
  }
  function bfsReach(map, cols, rows, sx, sy, passDoor) {
    var seen = {}, q = [[sx, sy]], head = 0, cnt = 0;
    seen[sx + ',' + sy] = 1;
    var d = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (head < q.length) {
      var p = q[head++]; cnt++;
      for (var i = 0; i < 4; i++) {
        var nx = p[0] + d[i][0], ny = p[1] + d[i][1], k = nx + ',' + ny;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || seen[k]) continue;
        var t = map[ny][nx];
        if (t === 1 || (t === 4 && !passDoor)) continue;
        seen[k] = 1; q.push([nx, ny]);
      }
    }
    return { seen: seen, count: cnt };
  }
  function genFloor(lv) {
    var d = dims(lv), cols = d.cols, rows = d.rows;
    var map = [], obj = [];
    for (var y = 0; y < rows; y++) {
      map[y] = []; obj[y] = [];
      for (var x = 0; x < cols; x++) { map[y][x] = 0; obj[y][x] = null; }
    }
    var wallRate = Math.min(.27, .16 + lv * .009);
    for (var y2 = 0; y2 < rows; y2++) for (var x2 = 0; x2 < cols; x2++) {
      if (x2 <= 1 && y2 <= 1) continue;
      if (x2 >= cols - 2 && y2 >= rows - 2) continue;
      map[y2][x2] = Math.random() < wallRate ? 1 : 0;
    }
    var r = bfsReach(map, cols, rows, 1, 1, true);
    for (var y3 = 0; y3 < rows; y3++) for (var x3 = 0; x3 < cols; x3++) {
      if (!r.seen[x3 + ',' + y3] && map[y3][x3] === 1) map[y3][x3] = 0;
    }
    map[1][1] = 0; map[1][0] = 0; map[0][1] = 0;
    map[rows - 2][cols - 2] = 5; map[rows - 1][cols - 2] = 0; map[rows - 2][cols - 1] = 0;

    var hazard = Math.min(.13, .04 + lv * .008);
    for (var y4 = 0; y4 < rows; y4++) for (var x4 = 0; x4 < cols; x4++) {
      if (map[y4][x4] !== 0 || (x4 === 1 && y4 === 1) || (x4 === cols - 2 && y4 === rows - 2) || (x4 <= 2 && y4 <= 2)) continue;
      var rr = Math.random();
      if (rr < hazard * .55) map[y4][x4] = 2;
      else if (rr < hazard) map[y4][x4] = 3;
    }
    var doorN = lv >= 7 ? 2 : 1;
    for (var dn = 0; dn < doorN; dn++) {
      for (var dt = 0; dt < 40; dt++) {
        var dx = 3 + YG.randInt(cols - 6), dy = 2 + YG.randInt(rows - 4);
        if (map[dy][dx] !== 0) continue;
        map[dy][dx] = 4;
        var chk = bfsReach(map, cols, rows, 1, 1, false);
        if (chk.count >= cols * rows * .72) break;
        map[dy][dx] = 0;
      }
    }
    var free = [];
    for (var y5 = 0; y5 < rows; y5++) for (var x5 = 0; x5 < cols; x5++) {
      if (map[y5][x5] === 0 && !(x5 === 1 && y5 === 1) && !(x5 === cols - 2 && y5 === rows - 2)) free.push([x5, y5]);
    }
    YG.shuffle(free);
    var fi = 0;
    function place(type) {
      while (fi < free.length) {
        var p = free[fi++];
        if (map[p[1]][p[0]] === 0 && !obj[p[1]][p[0]]) { obj[p[1]][p[0]] = type; return; }
      }
    }
    S.runeNeed = lv === MAX_LV ? 0 : Math.min(5, 2 + Math.floor(lv / 3));
    S.sealNeed = lv === MAX_LV ? 3 : 0;
    S.runes = 0; S.seals = 0;
    for (var i = 0; i < S.runeNeed; i++) place('rune');
    for (var j = 0; j < S.sealNeed; j++) place('seal');
    var chestN = 2 + (lv % 3 === 0 ? 1 : 0);
    for (var k = 0; k < chestN; k++) place('chest');
    place('key');
    if (lv >= 4) place('key');
    if (lv >= 8) place('bait');
    var trapN = lv <= 2 ? 1 : Math.min(6, 1 + Math.floor(lv / 2));
    for (var t2 = 0; t2 < trapN; t2++) place('trap');

    var guards = [];
    var gN = lv === 1 ? 0 : lv <= 3 ? 1 : lv <= 6 ? 2 : 3;
    for (var g = 0; g < gN && fi < free.length; g++) {
      var gp;
      do { gp = free[fi++]; } while (gp && (map[gp[1]][gp[0]] !== 0 || obj[gp[1]][gp[0]] || (gp[0] === 1 && gp[1] === 1)));
      if (!gp) break;
      var horiz = Math.random() < .5;
      guards.push({ x: gp[0], y: gp[1], ax: gp[0], ay: gp[1], horiz: horiz, dir: Math.random() < .5 ? 1 : -1, range: 2 + YG.randInt(3) });
    }
    S.map = map; S.obj = obj; S.guards = guards;
    S.cols = cols; S.rows = rows; S.px = 1; S.py = 1;
    S.seen = [];
    for (var sy = 0; sy < rows; sy++) { S.seen[sy] = []; for (var sx = 0; sx < cols; sx++) S.seen[sy][sx] = 0; }
    S.layerHurt = 0; S.bossPulse = 6;
    updateVision();
  }
  function visionRadius() {
    if (S.oil > S.oilMax * .6) return 4;
    if (S.oil > S.oilMax * .3) return 3;
    if (S.oil > 0) return 2;
    return 1;
  }
  function updateVision() {
    var r = visionRadius();
    for (var y = 0; y < S.rows; y++) for (var x = 0; x < S.cols; x++) {
      if (S.seen[y][x] === 2) S.seen[y][x] = 1;
    }
    for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
      if (Math.abs(dx) + Math.abs(dy) > r + 1) continue;
      var nx = S.px + dx, ny = S.py + dy;
      if (nx >= 0 && ny >= 0 && nx < S.cols && ny < S.rows) S.seen[ny][nx] = 2;
    }
  }
  function cellRect(x, y) {
    var cell = Math.min(Math.floor((W - 50) / S.cols), Math.floor((H - 64) / S.rows));
    var ox = (W - cell * S.cols) / 2, oy = (H - 52 - cell * S.rows) / 2 + 38;
    return { x: ox + x * cell, y: oy + y * cell, s: cell };
  }
  function hurt(n, why) {
    S.hp -= n; S.layerHurt += n; S.combo = 0; shake = 8; redFlash = .55;
    sfx('hurt'); toast(why + ' −' + n + ' ❤️', '#f87171');
    if (S.hp <= 0) { S.hp = 0; endRun(false, why); }
  }
  function addScore(n) {
    S.score += n;
    if (S.score > YG.best(BEST_KEY)) YG.best(BEST_KEY, S.score);
    renderHud();
  }
  function addCoins(n) {
    S.coins += n; S.coinBank += n; S.goldAll += n;
    if (S.goldAll >= 400) unlockAch('rich');
    writeSave(); renderHud(); renderUpgrades();
  }
  function useItem(k) {
    if (!S.running || S.shopMode) return;
    if (!S.items[k]) { YG.bad(); return; }
    S.items[k]--;
    if (k === 'oil') { S.oil = Math.min(S.oilMax, S.oil + 35); toast('🔥 火油 +35', '#facc15'); }
    else if (k === 'heal') { S.hp = Math.min(S.hpMax, S.hp + 2); toast('❤️ 生命 +2', '#f87171'); }
    else if (k === 'map') { for (var y = 0; y < S.rows; y++) for (var x = 0; x < S.cols; x++) if (S.seen[y][x] === 0) S.seen[y][x] = 1; toast('🗺️ 全层地形已探明', '#86efac'); }
    else if (k === 'bait') { S.guardTimer = 4; toast('🪤 守卫定身 4 回合', '#c084fc'); }
    sfx('pick'); renderHud();
  }
  function step(dx, dy) {
    if (!S.running || S.shopMode) return;
    var nx = S.px + dx, ny = S.py + dy;
    if (nx < 0 || ny < 0 || nx >= S.cols || ny >= S.rows) { YG.bad(); return; }
    var t = S.map[ny][nx];
    if (t === 1) { YG.bad(); return; }
    if (t === 4) {
      if (S.keys > 0) S.keys--;
      else if (S.lockpicks > 0) S.lockpicks--;
      else { YG.bad(); toast('🔒 机关门需要钥匙或撬锁器', '#f87171'); return; }
      S.map[ny][nx] = 0; sfx('door');
      var dr = cellRect(nx, ny); floatAt(dr.x + dr.s / 2, dr.y, '门开！', '#a3e635');
      addScore(15);
    }
    S.px = nx; S.py = ny; S.steps++;
    var cost = t === 3 ? 2 : 1;
    S.oil = Math.max(0, S.oil - cost);
    sfx('step');
    if (t === 2) hurt(1, '☠️ 毒沼');
    if (t === 3) { var sr = cellRect(nx, ny); floatAt(sr.x + sr.s / 2, sr.y, '流沙 ×2', '#f4c95d'); }
    if (S.oil <= 0) hurt(1, '🌑 黑暗侵蚀');
    if (!S.running) return;

    var o = S.obj[ny][nx];
    if (o) {
      var r = cellRect(nx, ny);
      if (o === 'rune') {
        S.obj[ny][nx] = null; S.runes++; S.runeAll++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        var pts = 40 + Math.min(40, S.combo * 3);
        addScore(pts); addCoins(25); burst(r.x + r.s / 2, r.y + r.s / 2, '#a3e635', 12);
        floatAt(r.x + r.s / 2, r.y, '符文 +' + pts, '#a3e635'); sfx('pick');
        if (S.runeAll >= 10) unlockAch('rune10');
      } else if (o === 'seal') {
        S.obj[ny][nx] = null; S.seals++;
        addScore(90); addCoins(40); burst(r.x + r.s / 2, r.y + r.s / 2, '#f472b6', 16);
        floatAt(r.x + r.s / 2, r.y, '封印钥匙 ' + S.seals + '/' + S.sealNeed, '#f472b6'); sfx('chest');
      } else if (o === 'key') {
        S.obj[ny][nx] = null; S.keys++;
        floatAt(r.x + r.s / 2, r.y, '🗝️ 钥匙 +1', '#f4c95d'); sfx('pick');
      } else if (o === 'chest') {
        S.obj[ny][nx] = null; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        var gold = 30 + YG.randInt(41) + S.level * 3;
        addScore(60 + S.level * 5); addCoins(gold);
        burst(r.x + r.s / 2, r.y + r.s / 2, '#f4c95d', 16); sfx('chest');
        var roll = Math.random(), label = '宝箱 +' + gold + '金';
        if (roll < .22) { S.items.oil++; label = '🔥 火油 +' + gold + '金'; }
        else if (roll < .42) { S.items.heal++; label = '❤️ 药膏 +' + gold + '金'; }
        else if (roll < .58) { S.lockpicks++; label = '🔧 撬锁器 +' + gold + '金'; }
        else if (roll < .72) { S.items.bait++; label = '🪤 诱饵 +' + gold + '金'; }
        floatAt(r.x + r.s / 2, r.y, label, '#f4c95d');
      } else if (o === 'trap') {
        S.obj[ny][nx] = null;
        hurt(1, '💥 暗藏陷阱');
      }
    }
    if (!S.running) return;

    if (S.guardTimer > 0) S.guardTimer--;
    for (var gi = 0; gi < S.guards.length; gi++) {
      var g = S.guards[gi];
      if (S.guardTimer <= 0) {
        var dist = Math.abs(g.x - S.px) + Math.abs(g.y - S.py);
        var tx, ty;
        if (dist <= 2 && dist > 0) {
          tx = g.x + (Math.abs(S.px - g.x) >= Math.abs(S.py - g.y) ? Math.sign(S.px - g.x) : 0);
          ty = g.y + (Math.abs(S.py - g.y) > Math.abs(S.px - g.x) ? Math.sign(S.py - g.y) : 0);
        } else {
          tx = g.x + (g.horiz ? g.dir : 0); ty = g.y + (g.horiz ? 0 : g.dir);
          if (tx < g.ax - g.range || tx > g.ax + g.range || ty < g.ay - g.range || ty > g.ay + g.range ||
              tx < 0 || ty < 0 || tx >= S.cols || ty >= S.rows || S.map[ty][tx] === 1 || S.map[ty][tx] === 4) {
            g.dir *= -1; tx = g.x + (g.horiz ? g.dir : 0); ty = g.y + (g.horiz ? 0 : g.dir);
          }
        }
        if (tx >= 0 && ty >= 0 && tx < S.cols && ty < S.rows && S.map[ty][tx] !== 1 && S.map[ty][tx] !== 4) { g.x = tx; g.y = ty; }
      }
      if (g.x === S.px && g.y === S.py) {
        hurt(1, '👹 守卫撞击');
        S.px -= dx; S.py -= dy;
        if (!S.running) return;
      } else if (S.guardTimer > 0 && Math.abs(g.x - S.px) + Math.abs(g.y - S.py) === 1) {
        S.dodges++; if (S.dodges >= 8) unlockAch('dodge');
      }
    }
    if (S.level === MAX_LV) {
      S.bossPulse--;
      if (S.bossPulse <= 0) {
        S.bossPulse = 6;
        var cx = Math.floor(S.cols / 2), cy = Math.floor(S.rows / 2);
        toast('🌋 迷渊之心喷发毒雾！', '#f87171'); sfx('boss');
        if (Math.abs(S.px - cx) + Math.abs(S.py - cy) < 5) hurt(1, '🌋 毒雾');
      }
    }
    if (!S.running) return;
    updateVision();

    var unlocked = S.level === MAX_LV ? (S.seals >= S.sealNeed) : (S.runes >= S.runeNeed);
    if (S.px === S.cols - 2 && S.py === S.rows - 2) {
      if (unlocked) clearFloor();
      else {
        var er = cellRect(S.px, S.py);
        floatAt(er.x + er.s / 2, er.y,
          S.level === MAX_LV ? ('需 ' + S.sealNeed + ' 把封印钥匙') : ('还需 ' + (S.runeNeed - S.runes) + ' 枚符文'), '#f87171');
      }
    }
    renderHud();
  }
  function clearFloor() {
    var star = 1 + (S.layerHurt === 0 ? 1 : 0) + (S.oil >= S.oilMax * .4 ? 1 : 0);
    S.stars[S.level] = Math.max(S.stars[S.level] || 0, star);
    var bonus = 150 * S.level + S.oil * 2 + (S.layerHurt === 0 ? 120 : 0);
    addScore(bonus); addCoins(20 + S.level * 8);
    if (S.layerHurt === 0) unlockAch('clean');
    if (S.oil >= 50) unlockAch('torch');
    if (S.level >= 2) unlockAch('first');
    sfx('down');
    if (S.level >= MAX_LV) { unlockAch('boss'); endRun(true, '迷渊之心已破'); return; }
    if (S.maxLv < S.level + 1) S.maxLv = S.level + 1;
    writeSave();
    showBanner('第 ' + S.level + ' 层突破 · ' + '★'.repeat(star), '通关奖励 +' + bonus + ' 分');
    S.level++;
    S.hp = Math.min(S.hpMax, S.hp + 1);
    S.oil = Math.min(S.oilMax, S.oil + 25);
    if (S.level % 3 === 1 && S.level > 1) openShop();
    else { genFloor(S.level); showBanner('第 ' + S.level + ' 层', S.level === MAX_LV ? '迷渊之心 · 集齐 3 把封印钥匙' : '目标：' + S.runeNeed + ' 枚符文'); }
    renderHud();
  }
  function openShop() {
    S.shopMode = true;
    var offers = [
      { n: '🔥 添火油 ×1', p: 35, f: function () { S.items.oil++; } },
      { n: '❤️ 药膏 ×1', p: 45, f: function () { S.items.heal++; } },
      { n: '🗺️ 地图卷轴 ×1', p: 40, f: function () { S.items.map++; } },
      { n: '🪤 诱饵 ×1', p: 40, f: function () { S.items.bait++; } },
      { n: '🔧 撬锁器 ×1', p: 55, f: function () { S.lockpicks++; } },
      { n: '❤️ 立即回血 +2', p: 60, f: function () { S.hp = Math.min(S.hpMax, S.hp + 2); } }
    ];
    var box = $('shopList'); box.innerHTML = '';
    offers.forEach(function (o) {
      var line = document.createElement('div'); line.className = 'shop-line';
      var sp = document.createElement('span'); sp.textContent = o.n + ' · ' + o.p + ' 金';
      var btn = document.createElement('button'); btn.className = 'gbtn'; btn.textContent = '购买';
      btn.disabled = S.coins < o.p;
      btn.onclick = function () {
        if (S.coins < o.p) return;
        S.coins -= o.p; o.f(); sfx('pick'); openShop(); renderHud();
      };
      line.appendChild(sp); line.appendChild(btn); box.appendChild(line);
    });
    $('shopMsg').textContent = '「火把、药膏、地图，都是拿命换的买卖。」　持有 ' + S.coins + ' 金币';
    $('shopOv').classList.remove('hidden');
  }
  function closeShop() {
    S.shopMode = false; $('shopOv').classList.add('hidden');
    genFloor(S.level);
    showBanner('第 ' + S.level + ' 层', S.level === MAX_LV ? '迷渊之心 BOSS' : '目标：' + S.runeNeed + ' 枚符文');
    renderHud();
  }
  function endRun(win, why) {
    S.running = false; S.shopMode = false;
    $('shopOv').classList.add('hidden');
    var keep = Math.floor(S.coins * .5);
    S.coinBank += keep; writeSave();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = win ? '🏆 迷渊之心已破！' : (isNew ? '🎉 新纪录！' : '远征结束');
    $('ovText').textContent = (win ? '你带回了迷渊之心！' : why + '。') +
      ' 抵达第 ' + S.level + ' 层，收集 ' + S.runeAll + ' 枚符文，最高连击 ' + S.maxCombo +
      '，得分 ' + S.score + '。营地保留 ' + keep + ' 金币用于升级。';
    $('ovAgain').textContent = '再次远征';
    $('overlay').classList.remove('hidden');
    renderHud(); renderUpgrades();
    if (win) sfx('down'); else sfx('hurt');
  }
  function start() {
    var keepBank = S.coinBank, keepAch = S.ach, keepMax = S.maxLv, keepStars = S.stars;
    fresh();
    S.coinBank = keepBank; S.ach = keepAch; S.maxLv = keepMax; S.stars = keepStars;
    S.running = true;
    fx = []; banner = null; shake = 0; redFlash = 0;
    $('overlay').classList.add('hidden'); $('shopOv').classList.add('hidden');
    genFloor(1);
    showBanner('第 1 层', '收集 ' + S.runeNeed + ' 枚符文开启出口');
    renderHud(); renderAch(); renderUpgrades();
  }
  function renderHud() {
    $('score').textContent = S.score;
    $('extra').textContent = S.level + ' / ' + (S.level === MAX_LV ? S.seals + '/' + S.sealNeed : S.runes + '/' + S.runeNeed);
    $('best').textContent = YG.best(BEST_KEY) || '--';
    $('uiHp').textContent = S.hp + '/' + S.hpMax;
    $('barHp').style.width = (S.hp / S.hpMax * 100) + '%';
    $('uiOil').textContent = S.oil + '/' + S.oilMax;
    $('barOil').style.width = (S.oil / S.oilMax * 100) + '%';
    $('uiKey').textContent = S.keys + ' / ' + S.lockpicks;
    $('uiCoin').textContent = S.coins + '（营地 ' + S.coinBank + '）';
    $('uiCombo').textContent = S.combo + '（最高 ' + S.maxCombo + '）';
    $('nOil').textContent = '×' + S.items.oil; $('nHeal').textContent = '×' + S.items.heal;
    $('nMap').textContent = '×' + S.items.map; $('nBait').textContent = '×' + S.items.bait;
    $('itOil').disabled = !S.items.oil; $('itHeal').disabled = !S.items.heal;
    $('itMap').disabled = !S.items.map; $('itBait').disabled = !S.items.bait;
    $('pfGoal').textContent = S.level === MAX_LV
      ? ('BOSS：集齐 ' + S.sealNeed + ' 把封印钥匙，小心每 6 回合毒雾（' + S.bossPulse + '）')
      : ('目标：收集 ' + S.runeNeed + ' 枚符文（已得 ' + S.runes + '），然后抵达 🚩');
    var html = '';
    for (var i = 1; i <= MAX_LV; i++) {
      var cl = 'pf-lv' + (i < S.level ? ' done' : i === S.level ? ' cur' : '') + (i === MAX_LV ? ' boss' : '');
      html += '<div class="' + cl + '">' + (i === MAX_LV ? '👑' : i) + (S.stars[i] ? ' ' + '★'.repeat(S.stars[i]) : '') + '</div>';
    }
    $('lvMap').innerHTML = html;
  }

  function draw(now) {
    var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    c.save();
    if (shake > 0) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 26); }
    c.fillStyle = '#07120d'; c.fillRect(0, 0, W, H);
    if (S.map && S.cols) {
      var cell = Math.min(Math.floor((W - 50) / S.cols), Math.floor((H - 64) / S.rows));
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#86efac'; c.font = 'bold 14px sans-serif';
      c.fillText('第 ' + S.level + ' / ' + MAX_LV + ' 层 · ' + (S.level === MAX_LV ? '迷渊之心 BOSS' : '符文 ' + S.runes + '/' + S.runeNeed), W / 2, 20);
      c.fillStyle = '#8fae9e'; c.font = '11px sans-serif';
      c.fillText('步数 ' + S.steps + ' · 视野半径 ' + visionRadius() + ' · 火油 ' + S.oil, W / 2, 38);
      var ox = (W - cell * S.cols) / 2, oy = (H - 52 - cell * S.rows) / 2 + 38;
      for (var y = 0; y < S.rows; y++) for (var x = 0; x < S.cols; x++) {
        var xx = ox + x * cell, yy = oy + y * cell, vis = S.seen[y][x];
        if (vis === 0) { c.fillStyle = '#050c09'; c.fillRect(xx, yy, cell - 1, cell - 1); continue; }
        var t = S.map[y][x];
        var bg = t === 1 ? '#183a29' : t === 2 ? '#16402f' : t === 3 ? '#3a321c' : t === 4 ? '#3d2a18' : t === 5 ? '#1c3c2b' : '#0d2017';
        c.fillStyle = bg; c.fillRect(xx, yy, cell - 1, cell - 1);
        if (vis === 1) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(xx, yy, cell - 1, cell - 1); }
        c.strokeStyle = 'rgba(74,222,128,.12)'; c.lineWidth = 1; c.strokeRect(xx + .5, yy + .5, cell - 2, cell - 2);
        if (t === 1) { c.fillStyle = '#24553a'; c.fillRect(xx + 4, yy + 4, cell - 9, cell - 9); }
        else if (t === 2) { c.fillStyle = 'rgba(74,222,128,.18)'; c.beginPath(); c.arc(xx + cell / 2, yy + cell / 2, cell * .27, 0, 7); c.fill(); }
        else if (t === 3) { c.fillStyle = 'rgba(244,201,93,.22)'; c.fillRect(xx + 5, yy + cell - 10, cell - 11, 4); }
        else if (t === 4) { c.font = (cell * .55) + 'px sans-serif'; c.fillStyle = '#f4c95d'; c.fillText('🚪', xx + cell / 2, yy + cell / 2); }
        else if (t === 5) {
          var open = S.level === MAX_LV ? S.seals >= S.sealNeed : S.runes >= S.runeNeed;
          c.font = (cell * .55) + 'px sans-serif'; c.fillText(open ? '🚩' : '🔒', xx + cell / 2, yy + cell / 2);
          if (open) { c.strokeStyle = 'rgba(163,230,53,.5)'; c.lineWidth = 2; c.strokeRect(xx + 3, yy + 3, cell - 7, cell - 7); }
        }
        var o = S.obj[y][x];
        if (o && vis === 2) {
          c.font = (cell * .5) + 'px sans-serif';
          var glyph = o === 'rune' ? '💠' : o === 'seal' ? '🗝️' : o === 'chest' ? '📦' : o === 'key' ? '🔑' : '✖️';
          c.fillText(glyph, xx + cell / 2, yy + cell / 2 + (o === 'rune' ? Math.sin(now / 260 + x) * 2 : 0));
        }
        if (vis === 2) {
          for (var gi = 0; gi < S.guards.length; gi++) {
            var g = S.guards[gi];
            if (g.x === x && g.y === y) {
              c.fillStyle = S.guardTimer > 0 ? '#a78bfa' : '#ef4444';
              c.beginPath(); c.arc(xx + cell / 2, yy + cell / 2, cell * .3, 0, 7); c.fill();
              c.font = (cell * .42) + 'px sans-serif'; c.fillText('👹', xx + cell / 2, yy + cell / 2);
            }
          }
          if (x === S.px && y === S.py) {
            var pulse = 1 + Math.sin(now / 220) * .07;
            c.fillStyle = S.oil > 0 ? 'rgba(250,204,21,.16)' : 'rgba(239,68,68,.12)';
            c.beginPath(); c.arc(xx + cell / 2, yy + cell / 2, cell * .72 * pulse, 0, 7); c.fill();
            c.fillStyle = '#a3e635'; c.beginPath(); c.arc(xx + cell / 2, yy + cell / 2, cell * .28, 0, 7); c.fill();
            c.fillStyle = '#04150d'; c.font = 'bold ' + Math.round(cell * .32) + 'px sans-serif'; c.fillText('我', xx + cell / 2, yy + cell / 2);
          }
        }
      }
      if (S.level === MAX_LV && S.seen[Math.floor(S.rows / 2)] && S.seen[Math.floor(S.rows / 2)][Math.floor(S.cols / 2)] === 2) {
        var cr = cellRect(Math.floor(S.cols / 2), Math.floor(S.rows / 2));
        c.font = (cell * .8) + 'px sans-serif'; c.fillText('💜', cr.x + cell / 2, cr.y + cell / 2);
      }
    }
    for (var i = fx.length - 1; i >= 0; i--) {
      var f = fx[i]; f.life -= dt;
      if (f.life <= 0) { fx.splice(i, 1); continue; }
      c.globalAlpha = Math.min(1, f.life);
      if (f.type === 'text') {
        f.y += f.vy * dt; c.fillStyle = f.color; c.font = 'bold 14px sans-serif';
        c.fillText(f.text, f.x, f.y);
      } else {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 160 * dt;
        c.fillStyle = f.color; c.beginPath(); c.arc(f.x, f.y, 3, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    }
    if (banner) {
      banner.life -= dt;
      if (banner.life <= 0) banner = null;
      else {
        c.globalAlpha = Math.min(1, banner.life * 1.6);
        c.fillStyle = 'rgba(5,14,10,.86)'; c.fillRect(W / 2 - 190, H / 2 - 44, 380, 82);
        c.strokeStyle = 'rgba(163,230,53,.45)'; c.strokeRect(W / 2 - 190, H / 2 - 44, 380, 82);
        c.fillStyle = '#a3e635'; c.font = 'bold 22px sans-serif'; c.fillText(banner.t, W / 2, H / 2 - 14);
        c.fillStyle = '#e9f7ef'; c.font = '13px sans-serif'; c.fillText(banner.s, W / 2, H / 2 + 16);
        c.globalAlpha = 1;
      }
    }
    if (redFlash > 0) { redFlash = Math.max(0, redFlash - dt * 1.6); c.fillStyle = 'rgba(239,68,68,' + (redFlash * .35) + ')'; c.fillRect(0, 0, W, H); }
    c.restore();
    raf = requestAnimationFrame(draw);
  }

  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') step(0, -1);
    else if (k === 'arrowdown' || k === 's') step(0, 1);
    else if (k === 'arrowleft' || k === 'a') step(-1, 0);
    else if (k === 'arrowright' || k === 'd') step(1, 0);
    else if (k === '1') useItem('oil');
    else if (k === '2') useItem('heal');
    else if (k === '3') useItem('map');
    else if (k === '4') useItem('bait');
    else return;
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running || S.shopMode) return;
    var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * H / r.height;
    var dx = px - W / 2, dy = py - H / 2;
    if (Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? 1 : -1, 0); else step(0, dy > 0 ? 1 : -1);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.pf-dpad button[data-dir]'), function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-dir').split(',');
      step(Number(p[0]), Number(p[1]));
    });
  });
  $('itOil').onclick = function () { useItem('oil'); };
  $('itHeal').onclick = function () { useItem('heal'); };
  $('itMap').onclick = function () { useItem('map'); };
  $('itBait').onclick = function () { useItem('bait'); };
  $('upOil').onclick = function () { buyUpgrade('oil'); };
  $('upHp').onclick = function () { buyUpgrade('hp'); };
  $('upBag').onclick = function () { buyUpgrade('bag'); };
  $('shopGo').onclick = closeShop;
  $('newBtn').onclick = function () { YG.click(); start(); };
  $('ovAgain').onclick = function () { YG.click(); start(); };

  fresh();
  genFloor(1);
  renderHud();
  lastT = performance.now(); raf = requestAnimationFrame(draw);
})();
