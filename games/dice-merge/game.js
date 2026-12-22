/* 玉国游戏 · 骰匠远征：12 关合成战斗 / 敌人意图 / 遗物构筑 / 道具商店 / 命运骰王 BOSS */
(function () {
  'use strict';
  var ID = 'dice-merge', BEST_KEY = 'dice_merge_best', SAVE_KEY = 'dice_merge_save';
  var $ = function (id) { return document.getElementById(id); };
  var FACE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var ENEMIES = [
    { n: '骰灵幼体', i: '👾', hp: 28, atk: 4, sub: '熔炉入门 · 初识合成' },
    { n: '锈骰卫', i: '🛡️', hp: 38, atk: 5, sub: '会举起护甲' },
    { n: '点数吞噬者', i: '👁️', hp: 46, atk: 6, sub: '蓄力后重击' },
    { n: '双生骰魔', i: '👹', hp: 58, atk: 7, sub: '强化关 · 双骰齐出' },
    { n: '盾骰兵', i: '🪨', hp: 70, atk: 8, sub: '高额护甲' },
    { n: '熔渣铸灵', i: '🔥', hp: 80, atk: 9, sub: '高温灼烧' },
    { n: '熔炉守卫', i: '⚙️', hp: 94, atk: 10, sub: '强化关 · 诅咒骰' },
    { n: '诅咒骰妖', i: '💀', hp: 108, atk: 11, sub: '往棋盘投放诅咒' },
    { n: '暗影骰客', i: '🌑', hp: 120, atk: 12, sub: '高速蓄力' },
    { n: '命运双子·兄', i: '⚔️', hp: 140, atk: 14, sub: '强化关 · 狂暴' },
    { n: '命运双子·弟', i: '🌀', hp: 158, atk: 15, sub: '封印点数前哨' },
    { n: '命运骰王', i: '👑', hp: 220, atk: 16, sub: 'BOSS · 每 3 回合封印点数' }
  ];
  var RELICS = [
    { k: 'combo', n: '连击核心', i: '🔥', d: '连击倍率成长翻倍' },
    { k: 'energy', n: '行动发条', i: '⚡', d: '每回合行动力 +1' },
    { k: 'crit', n: '暴击棱镜', i: '💎', d: '合成 4 点以上伤害 +50%' },
    { k: 'armor', n: '护盾纹章', i: '🛡️', d: '每回合开始 +3 护甲' },
    { k: 'nova', n: '星辰之泪', i: '✨', d: '星辰爆裂额外 +12 伤害' },
    { k: 'forge', n: '铸骰大师', i: '🔨', d: '铸骰点数 +1' },
    { k: 'vamp', n: '吸血骰', i: '🧛', d: '每次合成回 1 生命（每回合限 3）' },
    { k: 'gold', n: '富商印记', i: '💰', d: '金币收益 +50%' },
    { k: 'auto', n: '自动熔炉', i: '⚙️', d: '每回合额外补 2 枚骰子' },
    { k: 'pierce', n: '破甲尖牙', i: '🗡️', d: '合成伤害无视敌人护甲' },
    { k: 'coin', n: '命运硬币', i: '🪙', d: '20% 概率合成不消耗行动力' },
    { k: 'vit', n: '生命容器', i: '❤️', d: '生命上限 +5 并回复 5' }
  ];
  var ACH = [
    { k: 'c10', n: '连击十段', d: '单局连击达到 10' },
    { k: 'six', n: '六点大成', d: '合出 6 点骰子' },
    { k: 'nova', n: '星辰爆裂', d: '触发一次 6+6 爆裂' },
    { k: 'clean', n: '零伤过关', d: '不掉血击败一名敌人' },
    { k: 'dmg300', n: '熔炉粉碎者', d: '单局累计伤害 300' },
    { k: 'boss', n: '铸骰宗师', d: '击破命运骰王' }
  ];
  var S = {}, fly = [], shake = 0, redFlash = 0, lastT = 0, raf = 0;

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ coinBank: S.coinBank, ach: S.ach })); } catch (e) {}
  }
  function sfx(k) {
    if (k === 'merge') { YG.tone(440, .07, 'triangle', .06); setTimeout(function () { YG.tone(660, .1, 'sine', .06); }, 55); }
    else if (k === 'nova') { YG.note(0); setTimeout(function () { YG.note(2); }, 80); setTimeout(function () { YG.note(4); }, 160); setTimeout(function () { YG.note(7); }, 240); }
    else if (k === 'hurt') YG.tone(170, .25, 'sawtooth', .08);
    else if (k === 'hit') YG.tone(240, .09, 'square', .06);
    else if (k === 'win') { YG.note(2); setTimeout(function () { YG.note(5); }, 110); setTimeout(function () { YG.note(7); }, 220); }
    else YG.click();
  }
  function toast(txt, color) { fly.push({ txt: txt, x: 0, y: 0, vy: -34, life: 1.3, color: color || '#f4c95d' }); }
  function unlockAch(k) {
    if (S.ach.indexOf(k) >= 0) return;
    S.ach.push(k);
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就：' + a.n, '#f4c95d'); sfx('win'); }
    writeSave(); renderSide();
  }
  function hasRelic(k) { return S.relics.indexOf(k) >= 0; }
  function energyMax() { return 3 + (hasRelic('energy') ? 1 : 0); }
  function comboMult() {
    var step = hasRelic('combo') ? .5 : .25;
    return Math.min(hasRelic('combo') ? 3.5 : 2.5, 1 + Math.floor(S.combo / 3) * step);
  }
  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, coins: 0, coinBank: sv.coinBank || 0, ach: sv.ach || [],
      hp: 20, hpMax: 20, armor: 0, energy: 3, combo: 0, maxCombo: 0,
      grid: [], sel: -1, highest: 1, relics: [], items: { bomb: 0, hammer: 0, shield: 0, heal: 0 },
      turn: 1, dmgAll: 0, kills: 0, healUsed: 0, layerHurt: 0,
      running: false, phase: 'idle', banner: null
    };
    renderSide();
  }
  function makeEnemy(lv) {
    var e = ENEMIES[lv - 1];
    var hpScale = 1 + Math.floor((lv - 1) / 4) * .08;
    var hp = Math.round(e.hp * hpScale);
    return { name: e.n, icon: e.i, sub: e.sub, hp: hp, maxHp: hp, shield: 0, intent: null, charged: false };
  }
  function rollIntent() {
    var e = S.enemy, lv = S.level, t = S.turn;
    var atk = ENEMIES[lv - 1].atk;
    if (lv === 12 && t % 3 === 0) e.intent = { type: 'seal', val: atk };
    else if (lv >= 7 && t % 4 === 0) e.intent = { type: 'curse', val: Math.round(atk * .7) };
    else if (t % 4 === 2) e.intent = { type: 'guard', val: 5 + lv * 2 };
    else if (t % 4 === 3) e.intent = { type: 'charge', val: Math.round(atk * 1.7) };
    else e.intent = { type: 'attack', val: atk };
  }
  function intentLabel(it) {
    if (!it) return '—';
    if (it.type === 'attack') return '⚔️ 攻击 ' + it.val;
    if (it.type === 'guard') return '🛡️ 护甲 +' + it.val;
    if (it.type === 'charge') return '⚡ 蓄力重击 ' + it.val;
    if (it.type === 'curse') return '☠️ 诅咒 + 攻击 ' + it.val;
    if (it.type === 'seal') return '🔒 封印点数 + 攻击 ' + it.val;
    return '—';
  }
  function startLevel(lv) {
    S.level = lv; S.enemy = makeEnemy(lv); S.turn = 1; S.combo = 0; S.layerHurt = 0;
    S.grid = []; for (var i = 0; i < 16; i++) S.grid.push(0);
    S.sel = -1; S.highest = 1; S.energy = energyMax(); S.healUsed = 0;
    for (var k = 0; k < 6; k++) spawnDie();
    rollIntent();
    S.phase = 'battle'; S.banner = { t: '第 ' + lv + ' 关 · ' + S.enemy.name, s: S.enemy.sub, life: 1.8 };
    renderAll();
  }
  function spawnDie() {
    var empty = [];
    S.grid.forEach(function (v, i) { if (v === 0) empty.push(i); });
    if (!empty.length) return;
    var idx = empty[YG.randInt(empty.length)];
    var top = Math.max(2, Math.min(3, S.highest - 1));
    S.grid[idx] = 1 + YG.randInt(top) + (hasRelic('forge') ? 1 : 0);
    S.grid[idx] = Math.min(6, S.grid[idx]);
    S.highest = Math.max(S.highest, S.grid[idx]);
  }
  function damageEnemy(raw) {
    var e = S.enemy, dmg = Math.round(raw);
    if (!hasRelic('pierce') && e.shield > 0) {
      var absorbed = Math.min(e.shield, dmg);
      e.shield -= absorbed; dmg -= absorbed;
    }
    e.hp = Math.max(0, e.hp - dmg); S.dmgAll += dmg;
    toast('💥 −' + dmg, '#f87171');
    if (dmg > 0) sfx('hit');
    if (e.hp <= 0) winLevel();
  }
  function damagePlayer(n) {
    var absorbed = Math.min(S.armor, n);
    S.armor -= absorbed; n -= absorbed;
    if (n > 0) { S.hp -= n; S.layerHurt += n; S.combo = 0; shake = 7; redFlash = .5; sfx('hurt'); toast('−' + n + ' ❤️', '#f87171'); }
    else toast('🛡️ 完全格挡', '#86efac');
    if (S.hp <= 0) { S.hp = 0; endRun(false, '生命耗尽'); }
  }
  function mergePair(i, j) {
    if (S.phase !== 'battle') return;
    var a = S.grid[i], b = S.grid[j];
    if (a < 1 || a !== b) { YG.bad(); return; }
    var free = hasRelic('coin') && Math.random() < .2;
    if (S.energy < 1 && !free) { YG.bad(); toast('⚡ 行动力不足，结束回合', '#f87171'); return; }
    if (!free) S.energy--;
    S.grid[j] = 0; S.sel = -1;
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    if (S.combo >= 10) unlockAch('c10');
    if (hasRelic('vamp') && S.healUsed < 3) { S.hp = Math.min(S.hpMax, S.hp + 1); S.healUsed++; }
    var dmg;
    if (a === 6) {
      S.grid[i] = 0;
      var x = i % 4, y = Math.floor(i / 4);
      var nb = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
      nb.forEach(function (p) { if (p[0] >= 0 && p[0] < 4 && p[1] >= 0 && p[1] < 4) S.grid[p[1] * 4 + p[0]] = 0; });
      dmg = 18 + (hasRelic('nova') ? 12 : 0);
      sfx('nova'); toast('✨ 星辰爆裂！', '#c084fc');
      unlockAch('nova');
      addScore(dmg * 12);
    } else {
      var nv = a + 1;
      S.grid[i] = nv; S.highest = Math.max(S.highest, nv);
      if (nv >= 6) unlockAch('six');
      dmg = nv * comboMult();
      if (hasRelic('crit') && nv >= 4) dmg *= 1.5;
      sfx('merge');
      addScore(Math.round(dmg * 10 + nv * 5));
    }
    damageEnemy(dmg);
    if (S.phase === 'battle') { spawnDie(); spawnDie(); }
    renderAll();
  }
  function addScore(n) {
    S.score += n;
    if (S.score > YG.best(BEST_KEY)) YG.best(BEST_KEY, S.score);
  }
  function addCoins(n) {
    S.coins += Math.round(n * (hasRelic('gold') ? 1.5 : 1));
    renderSide();
  }
  function dropDie() {
    if (S.phase !== 'battle') return;
    if (S.energy < 1) { YG.bad(); toast('⚡ 行动力不足', '#f87171'); return; }
    if (S.grid.every(function (v) { return v !== 0; })) { YG.bad(); toast('棋盘已满，先合成或重铸', '#f87171'); return; }
    S.energy--; spawnDie(); sfx('merge'); renderAll();
  }
  function reroll() {
    if (S.phase !== 'battle') return;
    if (S.energy < 1) { YG.bad(); toast('⚡ 行动力不足', '#f87171'); return; }
    S.energy--;
    for (var i = 0; i < 16; i++) if (S.grid[i] > 0) S.grid[i] = 0;
    for (var k = 0; k < 6; k++) spawnDie();
    S.sel = -1; sfx('merge'); toast('🔄 骰面重铸', '#86efac'); renderAll();
  }
  function useItem(k) {
    if (S.phase !== 'battle' || !S.items[k]) { YG.bad(); return; }
    S.items[k]--;
    if (k === 'bomb') { damageEnemy(12); toast('🧨 爆裂骰 −12', '#f87171'); }
    else if (k === 'hammer') { for (var i = 0; i < 16; i++) if (S.grid[i] <= 0) S.grid[i] = 0; S.grid = S.grid.map(function (v) { return v < 0 ? 0 : v; }); for (var n = 0; n < 5; n++) spawnDie(); toast('🔨 清除诅咒并重铸', '#86efac'); }
    else if (k === 'shield') { S.armor += 8; toast('🛡️ 护甲 +8', '#86efac'); }
    else if (k === 'heal') { S.hp = Math.min(S.hpMax, S.hp + 3); toast('❤️ 生命 +3', '#f87171'); }
    sfx('merge'); renderAll();
  }
  function endTurn() {
    if (S.phase !== 'battle') return;
    S.sel = -1;
    var it = S.enemy.intent;
    if (it.type === 'guard') { S.enemy.shield += it.val; toast('🛡️ 敌人护甲 +' + it.val, '#f4c95d'); }
    else if (it.type === 'charge') { S.enemy.charged = true; toast('⚡ 敌人蓄力中！', '#f87171'); }
    else {
      if (it.val > 0) damagePlayer(it.val);
      if (it.type === 'curse') {
        var empties = []; S.grid.forEach(function (v, i) { if (v === 0) empties.push(i); });
        if (empties.length) S.grid[empties[YG.randInt(empties.length)]] = -1;
      }
      if (it.type === 'seal') {
        var used = [];
        for (var q = 0; q < 2; q++) {
          var candidates = []; S.grid.forEach(function (v, i) { if (v > 0 && used.indexOf(v) < 0) candidates.push(v); });
          if (candidates.length) { var pick = candidates[YG.randInt(candidates.length)]; used.push(pick); S.grid = S.grid.map(function (v) { return v === pick ? 0 : v; }); }
        }
        toast('🔒 命运骰王封印了 ' + used.join('、') + ' 点！', '#f87171');
      }
    }
    if (S.phase !== 'battle') return;
    S.turn++;
    S.energy = energyMax();
    if (hasRelic('armor')) S.armor += 3;
    var minDice = 4 + (hasRelic('auto') ? 2 : 0);
    var cnt = S.grid.filter(function (v) { return v !== 0; }).length;
    for (var s = cnt; s < minDice; s++) spawnDie();
    rollIntent(); renderAll();
  }
  function winLevel() {
    S.kills++;
    var bonus = 40 + S.level * 15 + (S.layerHurt === 0 ? 30 : 0);
    addScore(bonus); addCoins(30 + S.level * 8);
    if (S.layerHurt === 0) unlockAch('clean');
    if (S.dmgAll >= 300) unlockAch('dmg300');
    sfx('win');
    if (S.level >= 12) { unlockAch('boss'); endRun(true, '命运骰王已被击碎'); return; }
    S.phase = 'relic';
    var pool = RELICS.filter(function (r) { return !hasRelic(r.k); });
    YG.shuffle(pool);
    var picks = pool.slice(0, 3);
    $('relMsg').textContent = '击败 ' + S.enemy.name + '！奖励 +' + bonus + ' 分，选一件遗物（共 ' + S.relics.length + ' 件）';
    var box = $('relList'); box.innerHTML = '';
    picks.forEach(function (r) {
      var d = document.createElement('div'); d.className = 'relic-card';
      d.innerHTML = '<div class="ic">' + r.i + '</div><div class="nm">' + r.n + '</div><div class="ds">' + r.d + '</div>';
      d.onclick = function () {
        S.relics.push(r.k);
        if (r.k === 'vit') { S.hpMax += 5; S.hp = Math.min(S.hpMax, S.hp + 5); }
        sfx('win'); $('relOv').classList.add('hidden'); toast('获得遗物：' + r.n, '#f4c95d');
        if (S.level % 3 === 0) openShop(); else startLevel(S.level + 1);
      };
      box.appendChild(d);
    });
    $('relOv').classList.remove('hidden');
    renderAll();
  }
  function openShop() {
    S.phase = 'shop';
    if (S.coinBank > 0) { S.coins += S.coinBank; S.coinBank = 0; writeSave(); }
    var offers = [
      { k: 'bomb', n: '🧨 爆裂骰', p: 30 },
      { k: 'hammer', n: '🔨 重铸锤', p: 25 },
      { k: 'shield', n: '🛡️ 护盾符', p: 25 },
      { k: 'heal', n: '❤️ 生命药剂', p: 35 }
    ];
    var box = $('shopList'); box.innerHTML = '';
    offers.forEach(function (o) {
      var line = document.createElement('div'); line.className = 'shop-line';
      var sp = document.createElement('span'); sp.textContent = o.n + ' · ' + o.p + ' 金';
      var btn = document.createElement('button'); btn.className = 'gbtn'; btn.textContent = '购买';
      btn.disabled = S.coins < o.p;
      btn.onclick = function () { if (S.coins < o.p) return; S.coins -= o.p; S.items[o.k]++; sfx('merge'); openShop(); renderSide(); };
      line.appendChild(sp); line.appendChild(btn); box.appendChild(line);
    });
    $('shopMsg').textContent = '「好骰子能救命。」　持有 ' + S.coins + ' 金币';
    $('shopOv').classList.remove('hidden');
    renderAll();
  }
  function closeShop() { $('shopOv').classList.add('hidden'); startLevel(S.level + 1); }
  function endRun(win, why) {
    S.phase = 'over';
    S.coinBank += Math.floor(S.coins * .5); writeSave();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = win ? '🏆 铸骰宗师！' : (isNew ? '🎉 新纪录！' : '远征结束');
    $('ovText').textContent = (win ? '你击碎了命运骰王！' : why + '。') +
      ' 抵达第 ' + S.level + ' 关，最高 ' + S.highest + ' 点，最高连击 ' + S.maxCombo +
      '，累计伤害 ' + S.dmgAll + '，得分 ' + S.score + '。营地保留 ' + Math.floor(S.coins * .5) + ' 金币。';
    $('ovAgain').textContent = '再次远征';
    $('overlay').classList.remove('hidden');
    renderAll();
  }
  function start() {
    var bank = S.coinBank, ach = S.ach;
    fresh(); S.coinBank = bank; S.ach = ach;
    S.running = true; fly = []; shake = 0; redFlash = 0;
    $('overlay').classList.add('hidden'); $('relOv').classList.add('hidden'); $('shopOv').classList.add('hidden');
    startLevel(1);
  }
  function renderAll() { renderBoard(); renderEnemy(); renderSide(); }

  function renderBoard() {
    var g = $('dmGrid'); g.innerHTML = '';
    S.grid.forEach(function (v, i) {
      var d = document.createElement('div');
      d.className = 'dm-cell' + (i === S.sel ? ' sel' : '') + (v < 0 ? ' curse' : '');
      d.setAttribute('data-idx', i); d.setAttribute('data-v', v);
      d.textContent = v < 0 ? '☠️' : v > 0 ? FACE[v] : '';
      d.onclick = function () {
        if (S.phase !== 'battle') return;
        if (v < 0) { YG.bad(); toast('☠️ 诅咒骰无法合成，用重铸锤清除', '#f87171'); return; }
        if (v === 0) { if (S.sel >= 0) { S.sel = -1; renderBoard(); } return; }
        if (S.sel < 0) { S.sel = i; YG.click(); renderBoard(); }
        else if (S.sel === i) { S.sel = -1; YG.click(); renderBoard(); }
        else if (S.grid[S.sel] === v) {
          var a = S.sel; S.sel = -1; mergePair(a, i);
          var el = g.children[i]; if (el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
        } else { S.sel = i; YG.click(); renderBoard(); }
      };
      g.appendChild(d);
    });
  }
  function renderEnemy() {
    var e = S.enemy;
    $('enIco').textContent = e.icon;
    $('enName').textContent = e.name;
    $('enSub').textContent = '第 ' + S.level + ' / 12 关 · ' + e.sub + (e.shield > 0 ? ' · 🛡️' + e.shield : '');
    $('enBar').style.width = (e.hp / e.maxHp * 100) + '%';
    $('enHp').textContent = e.hp + ' / ' + e.maxHp;
    $('enIntent').textContent = intentLabel(e.intent);
  }
  function renderSide() {
    $('score').textContent = S.score;
    $('extra').textContent = S.level + ' / ' + S.energy;
    $('best').textContent = YG.best(BEST_KEY) || '--';
    $('uiHp').textContent = S.hp + '/' + S.hpMax;
    $('barHp').style.width = (S.hp / S.hpMax * 100) + '%';
    $('uiArmor').textContent = S.armor;
    $('uiEnergy').textContent = S.energy + '/' + energyMax();
    $('uiCombo').textContent = '×' + comboMult().toFixed(2) + ' (' + S.combo + ')';
    $('uiCoin').textContent = S.coins + '（营地 ' + S.coinBank + '）';
    $('uiHigh').textContent = S.highest;
    $('dmMsg').textContent = S.phase === 'battle'
      ? ('回合 ' + S.turn + ' · 选两枚同点骰子合成攻击 · 连击 ' + S.combo + ' · 倍率 ×' + comboMult().toFixed(2))
      : '准备下一关…';
    $('nBomb').textContent = '×' + S.items.bomb; $('nHammer').textContent = '×' + S.items.hammer;
    $('nShield').textContent = '×' + S.items.shield; $('nHeal').textContent = '×' + S.items.heal;
    $('itBomb').disabled = !S.items.bomb; $('itHammer').disabled = !S.items.hammer;
    $('itShield').disabled = !S.items.shield; $('itHeal').disabled = !S.items.heal;
    $('relicBox').innerHTML = S.relics.length
      ? S.relics.map(function (k) { var r = RELICS.filter(function (x) { return x.k === k; })[0]; return '<span class="relic-tag">' + r.i + ' ' + r.n + '</span>'; }).join('')
      : '尚未获得';
    var h = '';
    for (var i = 1; i <= 12; i++) {
      var cl = 'dm-lv' + (i < S.level ? ' done' : i === S.level ? ' cur' : '') + (i === 12 ? ' boss' : '');
      h += '<div class="' + cl + '">' + (i === 12 ? '👑' : i) + '</div>';
    }
    $('lvMap').innerHTML = h;
    $('achBox').innerHTML = ACH.map(function (a) {
      return (S.ach.indexOf(a.k) >= 0 ? '<b>🏅 ' + a.n + '</b>' : '🔒 ' + a.n) + ' · ' + a.d;
    }).join('<br>');
  }
  function draw(now) {
    var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    var stage = document.querySelector('.dm-wrap .stage');
    if (stage) stage.style.transform = shake > 0 ? 'translate(' + ((Math.random() - .5) * shake) + 'px,' + ((Math.random() - .5) * shake) + 'px)' : '';
    if (shake > 0) shake = Math.max(0, shake - dt * 24);
    var bar = $('enBar');
    if (redFlash > 0) { redFlash = Math.max(0, redFlash - dt * 1.6); $('dmMsg').style.color = redFlash > .2 ? '#f87171' : ''; }
    for (var i = fly.length - 1; i >= 0; i--) {
      fly[i].life -= dt;
      if (fly[i].life <= 0) fly.splice(i, 1);
    }
    raf = requestAnimationFrame(draw);
  }

  document.addEventListener('keydown', function (e) {
    if (S.phase !== 'battle') return;
    var k = e.key.toLowerCase();
    if (k === '1') dropDie();
    else if (k === '2') reroll();
    else if (k === ' ' || k === 'enter') endTurn();
    else if (k === 'q') useItem('bomb');
    else if (k === 'w') useItem('hammer');
    else if (k === 'e') useItem('shield');
    else if (k === 'r') useItem('heal');
    else return;
    e.preventDefault();
  });
  $('dmDrop').onclick = dropDie;
  $('dmReroll').onclick = reroll;
  $('dmEnd').onclick = endTurn;
  $('itBomb').onclick = function () { useItem('bomb'); };
  $('itHammer').onclick = function () { useItem('hammer'); };
  $('itShield').onclick = function () { useItem('shield'); };
  $('itHeal').onclick = function () { useItem('heal'); };
  $('shopGo').onclick = closeShop;
  $('newBtn').onclick = function () { YG.click(); start(); };
  $('ovAgain').onclick = function () { YG.click(); start(); };

  fresh();
  S.enemy = makeEnemy(1); rollIntent();
  S.grid = [1, 2, 1, 3, 2, 4, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  renderAll();
  lastT = performance.now(); raf = requestAnimationFrame(draw);
})();
