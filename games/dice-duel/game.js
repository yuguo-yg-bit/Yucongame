/* 玉国游戏 · 骰子对决：15 层爬塔 / 回合策略 / 道具构筑 / BOSS */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var PIPS = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var ITEM_COST = { reroll: 18, boost: 20, ward: 16, heal: 22, pierce: 24 };
  var ENEMIES = [
    { av: '🎭', name: '赌棍', sub: '莽撞进攻，偶尔失误', type: 'grunt' },
    { av: '🍻', name: '醉汉', sub: '手抖，但偶尔爆发的幸运儿', type: 'grunt' },
    { av: '🃏', name: '老千', sub: '偷换骰面，每次攻击 +2', type: 'cheat' },
    { av: '🥷', name: '黑衣老千', sub: '骰面 +2，出手更快', type: 'cheat' },
    { av: '🛡️', name: '铁卫', sub: '高护甲，蓄力后重击', type: 'guard' },
    { av: '⚔️', name: '重装卫兵', sub: '坚韧的盾墙', type: 'guard' },
    { av: '💪', name: '赌场打手', sub: '每回合两次攻击', type: 'brute' },
    { av: '👊', name: '铁拳打手', sub: '双拳连击', type: 'brute' },
    { av: '🩸', name: '庄家助手', sub: '攻击时吸血', type: 'vamp' },
    { av: '☠️', name: '命运庄家', sub: '三阶段：封印 / 必杀 / 狂暴', type: 'boss' }
  ];
  var S = {}, bannerTimer = null, rollIv = null;

  function enemyFor(f) {
    var idx, hp, atk, armor = 0, reward;
    if (f <= 3) { idx = f - 1; hp = 17 + f * 3; atk = 3 + f; reward = 16 + f * 3; }
    else if (f <= 6) { idx = 2 + (f - 4) % 2; hp = 27 + f * 2; atk = 5 + f; reward = 30 + f * 3; }
    else if (f <= 8) { idx = 4 + (f - 7) % 2; hp = 43 + f * 2; atk = 7 + f; armor = 3; reward = 48 + f * 4; }
    else if (f <= 9) { idx = 6; hp = 52 + f * 2; atk = 8 + f; reward = 62 + f * 4; }
    else if (f <= 14) { idx = 8; hp = 64 + f * 2; atk = 9 + f; reward = 70 + f * 5; }
    else { idx = 9; hp = 130; atk = 12; reward = 200; }
    var e = ENEMIES[idx];
    return { av: e.av, name: e.name, sub: e.sub, type: e.type,
      hp: hp, hpMax: hp, atk: atk, armor: armor, reward: reward,
      charging: false, sealed: false, shield: 0 };
  }
  function fresh() {
    S = {
      floor: 1, turn: 1, hp: 30, hpMax: 30, coins: 20,
      atkMul: 1, crit: .1, shield: 0, charge: 0, pierce: 0,
      boost: false, reroll: false, bet: false, guard: false,
      items: { reroll: 1, boost: 1, ward: 1, heal: 1, pierce: 0 },
      enemy: null, busy: false, over: false, pending: 'start', wins: 0, dmgTaken: 0
    };
    clearInterval(rollIv);
    $('overlay').classList.add('hidden');
    $('battleLog').innerHTML = '';
    $('die1').textContent = '⚀'; $('die2').textContent = '⚀';
    $('shopBox').classList.add('hidden');
    log('<b>登塔开始</b>：第一位守关者已经在等你了。');
    spawnEnemy(); hud();
  }
  function spawnEnemy() {
    S.enemy = enemyFor(S.floor);
    S.turn = 1; S.charge = 0; S.shield = 0; S.pierce = 0;
    S.boost = false; S.reroll = false; S.bet = false; S.guard = false;
    log('🆚 <b>第 ' + S.floor + ' 层 · ' + S.enemy.name + '</b>（HP ' + S.enemy.hpMax + '）');
    hud();
  }
  function log(html) {
    var el = $('battleLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 30) el.removeChild(el.lastChild);
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1300);
  }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = (window.innerWidth * (.25 + Math.random() * .5)) + 'px';
    d.style.top = (window.innerHeight * (.35 + Math.random() * .15)) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 900);
  }
  function hud() {
    var e = S.enemy;
    $('floor').textContent = S.floor + ' / 15';
    $('hp').textContent = Math.max(0, Math.floor(S.hp)) + '/' + S.hpMax;
    $('shield').textContent = Math.floor(S.shield);
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best('dice_best') || 0;
    $('floorTag').textContent = '第 ' + S.floor + ' 层 · ' + (e ? e.name : '???') + (S.floor % 5 === 0 ? ' ★BOSS' : '');
    $('floorTag').classList.toggle('boss', S.floor % 5 === 0);
    $('floorInfo').textContent = S.floor % 5 === 0 ? 'BOSS 层 · 击败可进入商店' :
      '距下一个 BOSS 还有 ' + (5 - S.floor % 5) + ' 层';
    $('bossBar').style.width = (S.floor % 5 / 5 * 100) + '%';
    $('turnTag').textContent = '第 ' + S.turn + ' 回合' + (S.bet ? ' · 已加注' : '');
    $('mySub').textContent = '攻击 ×' + S.atkMul.toFixed(2) + ' · 暴击 ' + Math.floor(S.crit * 100) + '%';
    $('myHp').innerHTML = Math.max(0, Math.floor(S.hp)) + '/' + S.hpMax + ' <small>HP</small>';
    $('myBar').style.width = Math.max(0, S.hp / S.hpMax * 100) + '%';
    $('myTags').textContent = '蓄力 ' + S.charge + ' · 护盾 ' + Math.floor(S.shield) +
      (S.pierce ? ' · 破甲' : '') + (S.boost ? ' · 加持' : '') + (S.reroll ? ' · 重铸' : '');
    if (e) {
      $('enemyAv').textContent = e.av;
      $('enemyName').textContent = e.name;
      $('enemySub').textContent = e.sub;
      $('enemyHp').innerHTML = Math.max(0, Math.floor(e.hp)) + '/' + e.hpMax + ' <small>HP</small>' +
        (e.armor ? ' 🛡' + e.armor : '');
      $('enemyBar').style.width = Math.max(0, e.hp / e.hpMax * 100) + '%';
      $('enemyIntent').textContent = '意图：' + (e.type === 'guard' ? (e.charging ? '重击！' : '蓄力/防御') :
        e.type === 'boss' ? (e.hp < e.hpMax * .3 ? '狂暴' : e.hp < e.hpMax * .65 ? '必杀' : '封印/攻击') :
        e.type === 'brute' ? '双连击' : '进攻');
    }
    Object.keys(ITEM_COST).forEach(function (k) {
      var id = 'n' + k.charAt(0).toUpperCase() + k.slice(1);
      var el = $(id);
      if (el) el.textContent = '×' + (S.items[k] || 0) + ' · ¥' + ITEM_COST[k];
    });
    document.querySelectorAll('#acts button').forEach(function (b) {
      b.disabled = S.busy || S.over || !canAct();
    });
  }
  function canAct() { return !S.over && S.pending !== 'start' && S.pending !== 'shop' && S.pending !== 'next' && !S.busy; }

  function rollDice(cb) {
    $('die1').classList.add('roll'); $('die2').classList.add('roll');
    var n = 0;
    clearInterval(rollIv);
    rollIv = setInterval(function () {
      $('die1').textContent = PIPS[1 + YG.randInt(6)];
      $('die2').textContent = PIPS[1 + YG.randInt(6)];
      if (++n >= 9) {
        clearInterval(rollIv);
        $('die1').classList.remove('roll'); $('die2').classList.remove('roll');
        var a = 1 + YG.randInt(6), b = 1 + YG.randInt(6);
        if (S.reroll) { a = Math.max(a, 4); S.reroll = false; }
        $('die1').textContent = PIPS[a]; $('die2').textContent = PIPS[b];
        if (a === b) { $('die1').classList.add('crit'); $('die2').classList.add('crit'); }
        else { $('die1').classList.remove('crit'); $('die2').classList.remove('crit'); }
        cb(a, b);
      }
    }, 75);
  }
  function playerAttack(isBet) {
    if (S.busy || !canAct()) return;
    S.busy = true; hud();
    rollDice(function (a, b) {
      var pair = a === b;
      var crit = pair || Math.random() < S.crit;
      var dmg = (a + b) * S.atkMul * (1 + S.charge * .5);
      if (S.boost) { dmg += 3; S.boost = false; }
      if (isBet) dmg *= 1.5;
      if (crit) dmg *= 2;
      var armor = S.enemy.armor;
      if (S.pierce) { armor = 0; S.pierce = 0; }
      dmg = Math.max(1, Math.round(dmg - armor));
      S.enemy.hp -= dmg;
      S.charge = 0;
      log('🎲 ' + a + '+' + b + (pair ? ' <span class="crit">对子！</span>' : '') +
        (crit ? ' <span class="crit">暴击！</span>' : '') + ' 造成 <b>' + dmg + '</b> 伤害');
      floatText('-' + dmg, crit ? '#f4c95d' : '#a3e635');
      if (crit) { YG.tone(880, .18, 'sawtooth', .08); banner('暴击！'); }
      else YG.tone(620, .1, 'triangle', .07);
      hud();
      setTimeout(function () {
        if (S.enemy.hp <= 0) { winFloor(); return; }
        enemyTurn(isBet);
      }, 520);
    });
  }
  function enemyTurn(isBet) {
    var e = S.enemy, dmg = 0, note = '';
    var die = 1 + YG.randInt(6);
    if (e.type === 'grunt') {
      if (Math.random() < .28) note = '失误，空过一回合';
      else dmg = die + e.atk - 3;
    } else if (e.type === 'cheat') {
      dmg = die + 2 + e.atk - 4; note = '偷换骰面 +2';
    } else if (e.type === 'guard') {
      if (e.charging) { dmg = Math.round((die + e.atk) * 1.7); note = '蓄力重击！'; e.charging = false; }
      else { e.charging = true; e.shield += 3; note = '举盾蓄力'; }
    } else if (e.type === 'brute') {
      dmg = Math.round(die / 2 + e.atk / 2) * 2; note = '双拳连击';
    } else if (e.type === 'vamp') {
      dmg = die + e.atk - 4; note = '吸血攻击';
    } else {
      if (e.hp < e.hpMax * .3) { dmg = Math.round((die + e.atk) * 1.5); note = '狂暴一击！'; }
      else if (e.hp < e.hpMax * .65) { dmg = Math.round(die + e.atk + 4); note = '命运必杀！'; }
      else if (e.charging) { dmg = Math.round((die + e.atk) * 1.4); note = '封印解除·重击'; e.charging = false; }
      else { e.charging = true; note = '封印你的行动（下回合受伤）'; dmg = 2; }
    }
    if (e.shield > 0 && dmg > 0) { e.hp -= Math.min(3, e.shield); e.shield = 0; }
    if (isBet && dmg > 0) dmg = Math.round(dmg * 1.5);
    if (S.guard) { dmg = Math.round(dmg * .4); S.guard = false; }
    if (dmg > 0) {
      var absorb = Math.min(S.shield, dmg);
      S.shield -= absorb; dmg -= absorb;
      if (dmg > 0) { S.hp -= dmg; S.dmgTaken += dmg; }
    }
    if (e.type === 'vamp' && dmg > 0) e.hp = Math.min(e.hpMax, e.hp + Math.ceil(dmg * .3));
    log('👹 ' + e.name + (note ? '：' + note : '') + (dmg > 0 ? '，你受到 <span class="bad">' + dmg + '</span> 点伤害' : ''));
    floatText(dmg > 0 ? '-' + dmg : '格挡', dmg > 0 ? '#f87171' : '#a3e635');
    YG.tone(dmg > 0 ? 180 : 480, .16, dmg > 0 ? 'sawtooth' : 'sine', .07);
    S.turn++;
    hud();
    setTimeout(function () {
      if (S.hp <= 0) { lose(); return; }
      if (S.enemy.hp <= 0) { winFloor(); return; }
      S.busy = false; hud();
    }, 420);
  }
  function winFloor() {
    S.busy = false;
    var e = S.enemy;
    S.coins += e.reward; S.wins++;
    log('🏆 击败 <b>' + e.name + '</b>，获得 <b>¥' + e.reward + '</b> 筹码！');
    floatText('+¥' + e.reward, '#f4c95d'); YG.good();
    S.floor++;
    var isNew = YG.best('dice_best', score());
    if (S.floor > 15) { win(); return; }
    if (S.floor % 5 === 0) { openShop(); return; }
    spawnEnemy();
    banner('登塔 · 第 ' + S.floor + ' 层');
  }
  function score() { return Math.max(0, Math.floor(S.floor * 100 + S.wins * 20 + S.coins + S.hp * 2)); }
  function lose() {
    S.over = true; S.busy = false; clearInterval(rollIv);
    var keep = Math.floor(S.coins / 2), sc = score(), isNew = YG.best('dice_best', sc);
    $('ovTitle').textContent = '赌局结束';
    $('ovText').innerHTML = '你倒在了第 <b>' + S.floor + '</b> 层。<br>击败守关者 <b>' + S.wins +
      '</b> 位 · 剩余筹码 <b>' + S.coins + '</b>（遗产保留 ' + keep + '）<br>总分 <b>' + sc + '</b>' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再登一次';
    $('shopBox').classList.add('hidden');
    $('overlay').classList.remove('hidden'); YG.bad(); hud();
  }
  function win() {
    S.over = true; S.busy = false; clearInterval(rollIv);
    var sc = score() + 500, isNew = YG.best('dice_best', sc);
    $('ovTitle').textContent = '🏆 命运之主';
    $('ovText').innerHTML = '你击败了命运庄家，登上了骰子塔之巅！<br>击败守关者 <b>' + S.wins +
      '</b> 位 · 承受伤害 ' + S.dmgTaken + ' · 总分 <b>' + sc + '</b>' + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局';
    $('shopBox').classList.add('hidden');
    $('overlay').classList.remove('hidden'); YG.good(); hud();
  }
  function openShop() {
    S.pending = 'shop'; S.busy = false;
    $('ovTitle').textContent = '🎪 塔间商店 · 第 ' + S.floor + ' 层';
    $('ovText').innerHTML = '守关者倒下了，短暂休整。你的筹码：<b>' + S.coins + '</b>';
    var html = '<div class="shop-grid">' +
      '<button class="gbtn mini-btn" data-buy="reroll"><b>🔁 重铸 ×2</b><span>¥' + (ITEM_COST.reroll * 2) + ' · 下回合骰面保底 4</span></button>' +
      '<button class="gbtn mini-btn" data-buy="heal"><b>💊 回春药 ×2</b><span>¥' + (ITEM_COST.heal * 2) + ' · 恢复 8 生命</span></button>' +
      '<button class="gbtn mini-btn" data-buy="ward"><b>🛡️ 护符 ×2</b><span>¥' + (ITEM_COST.ward * 2) + ' · 获得 5 护盾</span></button>' +
      '<button class="gbtn mini-btn" data-buy="atk"><b>⚔️ 攻击强化</b><span>¥' + (50 + S.floor * 3) + ' · 攻击倍率 +0.12</span></button>' +
      '<button class="gbtn mini-btn" data-buy="hp"><b>❤️ 生命强化</b><span>¥' + (60 + S.floor * 3) + ' · 上限+5 并回满</span></button>' +
      '<button class="gbtn mini-btn" data-buy="crit"><b>🎯 暴击强化</b><span>¥' + (70 + S.floor * 3) + ' · 暴击率 +8%</span></button>' +
      '</div><div class="row"><button class="gbtn primary" id="shopNext">继续登塔 →</button></div>';
    $('shopBox').innerHTML = html;
    $('shopBox').classList.remove('hidden');
    $('overlay').classList.remove('hidden'); YG.good(); hud();
  }
  function buy(k) {
    var c = k === 'reroll' ? ITEM_COST.reroll * 2 : k === 'heal' ? ITEM_COST.heal * 2 :
      k === 'ward' ? ITEM_COST.ward * 2 : k === 'atk' ? 50 + S.floor * 3 :
      k === 'hp' ? 60 + S.floor * 3 : 70 + S.floor * 3;
    if (S.coins < c) { YG.bad(); banner('筹码不足'); return; }
    S.coins -= c;
    if (k === 'reroll') S.items.reroll += 2;
    else if (k === 'heal') S.items.heal += 2;
    else if (k === 'ward') S.items.ward += 2;
    else if (k === 'atk') S.atkMul += .12;
    else if (k === 'hp') { S.hpMax += 5; S.hp = S.hpMax; }
    else S.crit = Math.min(.6, S.crit + .08);
    log('🛒 购买 <b>' + k + '</b> 成功'); YG.good();
    $('ovText').innerHTML = '守关者倒下了，短暂休整。你的筹码：<b>' + S.coins + '</b>';
    hud();
  }
  function useItem(k) {
    if (!canAct()) { YG.bad(); return; }
    if (S.items[k] > 0) {
      S.items[k]--;
      if (k === 'reroll') { S.reroll = true; log('🔁 重铸就位：下次掷骰保底 4'); }
      else if (k === 'boost') { S.boost = true; log('➕ 加持就位：下次攻击 +3'); }
      else if (k === 'ward') { S.shield += 5; log('🛡️ 护符：护盾 +5'); }
      else if (k === 'heal') { S.hp = Math.min(S.hpMax, S.hp + 8); log('💊 回春：恢复 8 生命'); }
      else { S.pierce = true; log('⚡ 破甲就位：下次攻击无视护甲'); }
      floatText('道具已用', '#a3e635'); YG.good();
    } else {
      if (S.coins < ITEM_COST[k]) { YG.bad(); banner('筹码不足'); return; }
      S.coins -= ITEM_COST[k]; S.items[k]++;
      log('🛒 购买道具 ' + k + ' 成功'); YG.click();
    }
    hud();
  }

  $('acts').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.dataset.act;
    if (a === 'attack') { playerAttack(false); return; }
    if (a === 'bet') {
      if (S.busy || !canAct()) return;
      S.bet = true; b.classList.add('on');
      log('💰 <b>加注</b>：本回合攻守伤害 ×1.5');
      YG.click(); hud(); playerAttack(true); return;
    }
    if (S.busy || !canAct()) return;
    if (a === 'charge') {
      S.charge = Math.min(2, S.charge + 1); S.shield += 1;
      log('🔋 蓄力至 <b>' + S.charge + '</b> 层，本回合不受伤');
      YG.tone(420, .12, 'triangle', .06);
      hud();
      setTimeout(function () { S.turn++; if (!S.over) { S.busy = false; hud(); } }, 380);
      S.busy = true;
    } else if (a === 'defend') {
      S.guard = true; S.shield += 2;
      log('🛡️ 进入防御姿态，本回合减伤 60%，护盾 +2');
      YG.click(); S.busy = true; hud();
      setTimeout(function () { enemyTurn(false); }, 300);
    }
  });
  $('items').addEventListener('click', function (e) {
    var b = e.target.closest('[data-item]'); if (b) useItem(b.dataset.item);
  });
  $('shopBox').addEventListener('click', function (e) {
    var b = e.target.closest('[data-buy]');
    if (b) { buy(b.dataset.buy); return; }
    if (e.target.id === 'shopNext') {
      $('overlay').classList.add('hidden');
      $('shopBox').classList.add('hidden');
      S.pending = 'play';
      spawnEnemy(); banner('登塔 · 第 ' + S.floor + ' 层');
    }
  });
  $('newBtn').addEventListener('click', function () { fresh(); S.pending = 'play'; hud(); });
  $('ovAgain').addEventListener('click', function () { fresh(); S.pending = 'play'; hud(); });

  fresh();
  $('ovTitle').textContent = '骰子塔';
  $('ovText').innerHTML = '皇城地下的骰子塔，15 位守关者等你挑战。<br>每回合选进攻 / 蓄力 / 防御 / 加注，配合道具构筑自己的打法。对子必暴击！';
  $('ovAgain').textContent = '开始登塔';
  $('overlay').classList.remove('hidden');
})();
