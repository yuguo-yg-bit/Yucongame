/* 玉国游戏 · 打地鼠：12 关闯关 / 连击倍率 / 道具与木槌成长 / BOSS */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var TYPES = {
    normal: { ic: '🐹', pt: 10, cls: '' },
    gold:   { ic: '🦔', pt: 30, cls: 'gold' },
    bunny:  { ic: '🐰', pt: -20, cls: '' },
    bomb:   { ic: '💣', pt: 0, cls: 'bomb' },
    armor:  { ic: '🛡️', pt: 18, cls: 'armor' },
    swift:  { ic: '💨', pt: 16, cls: '' },
    boss:   { ic: '👑', pt: 45, cls: 'gold' }
  };
  var LEVEL_NAMES = ['田埂初战', '菜畦守卫', '麦浪争夺', '果园奇袭', '雨夜突袭', '瓜田惊魂',
    '谷仓攻防', '篱笆战线', '月下追击', '丰收前夜', '鼠潮汹涌', '鼹鼠王决战'];
  var ITEM_COST = { freeze: 40, quake: 65, shield: 35, double: 55 };
  var S = {}, holes = [], spawnTimer = null, secTimer = null, bannerTimer = null;

  function fresh() {
    S = {
      level: 1, wave: 1, waves: 2, score: 0, levelScore: 0, target: 140,
      combo: 0, maxCombo: 0, hits: 0, misses: 0,
      hp: 3, hpMax: 3, coins: 0, hammer: 1,
      items: { freeze: 0, quake: 0, shield: 0, double: 0 },
      shieldOn: false, doubleUntil: 0, freezeUntil: 0,
      unlocked: 1, cleared: [], moles: [], pending: 'start',
      running: false, over: false, timeLeft: 15, lastType: null
    };
    clearInterval(spawnTimer); clearInterval(secTimer);
    holes.forEach(function (h) { h.className = 'hole'; h.innerHTML = '<span class="critter"></span><span class="dirt">🌱</span>'; });
    $('overlay').classList.add('hidden');
    $('comboPop').classList.remove('show');
    hud(); renderMap();
  }
  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    return {
      waves: lv <= 3 ? 2 : lv <= 9 ? 3 : 4,
      waveTime: tier >= 2 ? 17 : 15,
      interval: [900, 740, 590, 470, 390][tier],
      life: [880, 720, 580, 470, 440][tier],
      types: tier === 0 ? ['normal', 'normal', 'normal', 'bunny'] :
             tier === 1 ? ['normal', 'normal', 'gold', 'bunny', 'bomb'] :
             ['normal', 'gold', 'bunny', 'bomb', 'armor', 'swift'],
      target: Math.floor(120 + lv * 48 + (lv === 12 ? 320 : 0))
    };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * .5); }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('hp').textContent = '❤'.repeat(Math.max(0, S.hp)) + '·'.repeat(Math.max(0, S.hpMax - S.hp));
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best('whack_best') || 0;
    $('lvTag').textContent = '第 ' + S.level + ' 关 · ' + LEVEL_NAMES[S.level - 1];
    $('lvTag').classList.toggle('boss', S.level === 12);
    $('waveText').innerHTML = '波次 <b>' + S.wave + '/' + S.waves + '</b> · 目标 <b>' +
      Math.floor(S.levelScore) + '/' + S.target + '</b> · 最高连击 ' + S.maxCombo;
    $('waveBar').style.width = Math.min(100, S.levelScore / S.target * 100) + '%';
    $('waveTime').textContent = Math.max(0, S.timeLeft) + 's';
    $('nFreeze').textContent = '×' + S.items.freeze + ' · ¥' + ITEM_COST.freeze;
    $('nQuake').textContent = '×' + S.items.quake + ' · ¥' + ITEM_COST.quake;
    $('nShield').textContent = '×' + S.items.shield + ' · ¥' + ITEM_COST.shield;
    $('nDouble').textContent = '×' + S.items.double + ' · ¥' + ITEM_COST.double;
    $('hammerLv').textContent = S.hammer;
    $('hammerBonus').textContent = S.hammer * 2;
    $('hammerCost').textContent = 60 + S.hammer * 40;
    $('hpMax').textContent = S.hpMax;
    $('hpCost').textContent = 80 + (S.hpMax - 3) * 50;
    document.querySelectorAll('.item-btn').forEach(function (b) {
      b.disabled = false;
    });
  }
  function renderMap() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1;
      var cls = 'map-cell' + (S.cleared.indexOf(n) >= 0 ? ' done' : n === S.level ? ' open' : n > S.unlocked ? '' : ' open') + (n === 12 ? ' boss' : '');
      return '<div class="' + cls + '" title="第' + n + '关">' + n + '</div>';
    }).join('');
  }
  function floatText(txt, color, el) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    var r = el ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    d.style.left = (r.left + r.width / 2 - 14) + 'px';
    d.style.top = (r.top + 8) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 820);
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1200);
  }
  function comboPop() {
    var c = $('comboPop'); c.textContent = S.combo >= 5 ? '连击 ×' + mult().toFixed(1) : '';
    c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
  }

  function startLevel() {
    var c = cfg(S.level);
    S.waves = c.waves; S.wave = 1; S.levelScore = 0;
    S.hp = S.hpMax; S.combo = 0; S.moles = [];
    S.shieldOn = false; S.doubleUntil = 0; S.freezeUntil = 0;
    S.timeLeft = c.waveTime;
    holes.forEach(function (h) { h.className = 'hole'; h.innerHTML = '<span class="critter"></span><span class="dirt">🌱</span>'; });
    clearInterval(spawnTimer); clearInterval(secTimer);
    startWave();
    $('overlay').classList.add('hidden');
    S.running = true;
    banner('第 ' + S.level + ' 关 · ' + (S.level === 12 ? 'BOSS 决战' : '开始守田'));
    hud();
  }
  function startWave() {
    var c = cfg(S.level);
    S.timeLeft = c.waveTime;
    S.moles = [];
    holes.forEach(function (h) { h.className = 'hole'; h.innerHTML = '<span class="critter"></span><span class="dirt">🌱</span>'; });
    spawnTimer = setInterval(function () { if (S.running) spawn(c); }, Math.max(220, c.interval - S.level * 8));
    clearInterval(secTimer);
    secTimer = setInterval(function () {
      if (!S.running) return;
      S.timeLeft--;
      if (S.timeLeft <= 0) endWave();
      hud();
    }, 1000);
  }
  function pickType(c) {
    if (S.level === 12 && S.wave === S.waves && Math.random() < .22) return 'boss';
    var t = c.types[YG.randInt(c.types.length)];
    if (t === S.lastType && Math.random() < .45) t = c.types[YG.randInt(c.types.length)];
    S.lastType = t;
    return t;
  }
  function spawn(c) {
    var free = holes.filter(function (h) { return !h.classList.contains('up'); });
    if (!free.length) return;
    var h = free[YG.randInt(free.length)];
    var type = pickType(c);
    var info = TYPES[type];
    var hp = type === 'armor' ? 2 : type === 'boss' ? 3 : 1;
    var mole = { hole: h, type: type, hp: hp, timer: null, born: Date.now() };
    h.className = 'hole up ' + info.cls;
    h.innerHTML = '<span class="critter">' + info.ic + '</span>' +
      (hp > 1 ? '<span class="hp-dots">' + '◆'.repeat(hp) + '</span>' : '') + '<span class="dirt">🌱</span>';
    h.dataset.mole = String(S.moles.length);
    S.moles.push(mole);
    var life = c.life * (type === 'swift' ? .6 : type === 'boss' ? 1.6 : type === 'gold' ? .78 : 1);
    mole.timer = setTimeout(function () { removeMole(mole, false); }, life);
    h.onclick = function () { whack(mole, h); };
  }
  function removeMole(mole, hit) {
    clearTimeout(mole.timer);
    var i = S.moles.indexOf(mole); if (i >= 0) S.moles.splice(i, 1);
    mole.hole.className = 'hole';
    mole.hole.innerHTML = '<span class="critter"></span><span class="dirt">🌱</span>';
    mole.hole.onclick = null;
    if (!hit && (mole.type === 'normal' || mole.type === 'gold' || mole.type === 'swift' || mole.type === 'boss')) {
      S.combo = 0; S.misses++;
      hud();
    }
  }
  function whack(mole, el) {
    if (!S.running || !mole || S.moles.indexOf(mole) < 0) return;
    if (!mole) { YG.tone(160, .05, 'sawtooth', .025); return; }
    var type = mole.type, info = TYPES[type];
    var now = Date.now();
    if (type === 'bunny') {
      S.score = Math.max(0, S.score - 20); S.levelScore = Math.max(0, S.levelScore - 20);
      S.combo = 0; S.misses++;
      floatText('🐰 保护动物 -20', '#fca5a5', el); YG.bad();
    } else if (type === 'bomb') {
      if (S.shieldOn) { S.shieldOn = false; floatText('🛡 挡下炸弹', '#a3e635', el); YG.good(); }
      else {
        S.hp--; S.combo = 0; S.misses++;
        floatText('💥 -1 生命', '#f87171', el); YG.bad();
      }
    } else {
      mole.hp--;
      if (mole.hp > 0) {
        var dots = el.querySelector('.hp-dots');
        if (dots) dots.textContent = '◆'.repeat(mole.hp);
        YG.click();
        return;
      }
      S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.hits++;
      var bonus = S.hammer * 2;
      var pts = Math.round((info.pt + bonus) * mult() * (now < S.doubleUntil ? 2 : 1));
      S.score += pts; S.levelScore += pts;
      var coins = type === 'gold' || type === 'boss' ? 3 : type === 'armor' ? 2 : 1;
      S.coins += coins;
      floatText('+' + pts, type === 'gold' || type === 'boss' ? '#f4c95d' : '#a3e635', el);
      if (type === 'boss') { YG.tone(880, .2, 'sawtooth', .09); banner('👑 击中鼹鼠王！'); }
      else if (S.combo % 5 === 0) { YG.good(); comboPop(); }
      else YG.tone(560 + Math.min(S.combo, 12) * 18, .07, 'sine', .06);
      el.classList.add('hit');
      removeMole(mole, true);
      hud();
      return;
    }
    el.classList.add('hit');
    removeMole(mole, true);
    hud();
  }
  function endWave() {
    clearInterval(spawnTimer); clearInterval(secTimer);
    S.moles.slice().forEach(function (m) { removeMole(m, false); });
    if (S.wave < S.waves) {
      S.wave++;
      logless('wave ' + S.wave);
      banner('第 ' + S.wave + ' 波！');
      startWave();
    } else endLevel();
  }
  function logless() {}
  function endLevel() {
    S.running = false;
    clearInterval(spawnTimer); clearInterval(secTimer);
    var passed = S.hp > 0 && S.levelScore >= S.target;
    if (!passed) {
      var why = S.hp <= 0 ? '生命耗尽，田鼠把收成抢走了。' : '得分未达标，收成没能保住。';
      S.coins = Math.max(0, Math.floor(S.coins * .5));
      S.pending = 'retry';
      $('ovTitle').textContent = '挑战失败';
      $('ovText').innerHTML = why + '<br>本关得分 <b>' + Math.floor(S.levelScore) + '/' + S.target +
        '</b> · 命中 ' + S.hits + ' · 最高连击 ' + S.maxCombo + '<br>金币保留一半：' + S.coins;
      $('ovAgain').textContent = '重试本关';
      $('overlay').classList.remove('hidden');
      YG.bad(); hud(); return;
    }
    var rate = S.hits + S.misses > 0 ? S.hits / (S.hits + S.misses) : 0;
    var stars = 1 + (rate > .72 ? 1 : 0) + (S.maxCombo >= 15 ? 1 : 0);
    stars = Math.max(1, Math.min(3, stars));
    var reward = 18 + S.level * 6 + stars * 8;
    S.coins += reward;
    if (S.cleared.indexOf(S.level) < 0) S.cleared.push(S.level);
    if (S.level >= S.unlocked) S.unlocked = Math.min(12, S.level + 1);
    var isNew = YG.best('whack_best', S.score);
    if (S.level >= 12) {
      S.pending = 'restart'; S.over = true;
      $('ovTitle').textContent = '🏆 丰收节守护者 · ' + '★'.repeat(stars);
      $('ovText').innerHTML = '你击败了鼹鼠王，守住了整片收成！<br>总分 <b>' + S.score +
        '</b> · 最高连击 <b>' + S.maxCombo + '</b> · 金币 ' + S.coins +
        (isNew ? '<br>🎉 新纪录！' : '');
      $('ovAgain').textContent = '再来一局';
    } else {
      S.pending = 'next';
      $('ovTitle').textContent = '第 ' + S.level + ' 关通过 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars);
      $('ovText').innerHTML = '得分 <b>' + Math.floor(S.levelScore) + '</b> · 命中率 <b>' +
        Math.floor(rate * 100) + '%</b> · 最高连击 <b>' + S.maxCombo + '</b><br>获得金币 <b>+' + reward +
        '</b>　（用金币强化木槌或买道具）<br>下一关：第 ' + (S.level + 1) + ' 关 · ' + LEVEL_NAMES[S.level];
      $('ovAgain').textContent = '进入第 ' + (S.level + 1) + ' 关';
    }
    $('overlay').classList.remove('hidden');
    renderMap(); YG.good(); hud();
  }

  function useItem(k) {
    if (!S.running && k !== 'freeze') return;
    if (S.items[k] > 0) {
      S.items[k]--;
      if (k === 'freeze') {
        S.freezeUntil = Date.now() + 5000;
        S.moles.forEach(function (m) { clearTimeout(m.timer); });
        setTimeout(function () {
          S.moles.forEach(function (m) {
            m.timer = setTimeout(function () { removeMole(m, false); }, 500);
          });
        }, 5000);
        banner('⏱ 时间冻结 5 秒');
      } else if (k === 'quake') {
        var all = S.moles.slice();
        all.forEach(function (m) {
          if (m.type === 'bunny' || m.type === 'bomb') { removeMole(m, true); return; }
          m.hp = 1; whack(m, m.hole);
        });
        banner('💥 地震波！');
      } else if (k === 'shield') {
        S.shieldOn = true; banner('🛡 护盾已开启');
      } else if (k === 'double') {
        S.doubleUntil = Date.now() + 10000; banner('⭐ 双倍分 10 秒');
      }
      YG.good();
    } else {
      var cost = ITEM_COST[k];
      if (S.coins < cost) { YG.bad(); banner('金币不足'); return; }
      S.coins -= cost; S.items[k]++;
      banner('购买道具成功'); YG.click();
    }
    hud();
  }
  function upgrade(k) {
    if (k === 'hammer') {
      var c = 60 + S.hammer * 40;
      if (S.coins < c) { YG.bad(); banner('金币不足'); return; }
      S.coins -= c; S.hammer++;
      banner('🔨 木槌升至 Lv.' + S.hammer); YG.good();
    } else {
      var c2 = 80 + (S.hpMax - 3) * 50;
      if (S.coins < c2) { YG.bad(); banner('金币不足'); return; }
      S.coins -= c2; S.hpMax++; S.hp++;
      banner('❤ 生命上限 +1'); YG.good();
    }
    hud();
  }

  for (var i = 0; i < 9; i++) {
    var h = document.createElement('div');
    h.className = 'hole'; h.innerHTML = '<span class="critter"></span><span class="dirt">🌱</span>';
    $('whackGrid').appendChild(h); holes.push(h);
  }
  document.querySelector('.side').addEventListener('click', function (e) {
    var it = e.target.closest('[data-item]');
    if (it) { useItem(it.dataset.item); return; }
    var up = e.target.closest('[data-up]');
    if (up) upgrade(up.dataset.up);
  });
  $('newBtn').addEventListener('click', function () {
    fresh(); startLevel();
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.pending === 'next') { S.level++; startLevel(); }
    else if (S.pending === 'retry') startLevel();
    else if (S.pending === 'start') startLevel();
    else { fresh(); startLevel(); }
  });

  fresh();
  $('ovTitle').textContent = '丰收节守卫战';
  $('ovText').innerHTML = '田鼠军团来偷收成了！点冒头的田鼠得分，别打兔子和炸弹。<br>连续命中提升倍率，攒金币强化木槌、买道具，打穿 12 关击败鼹鼠王。';
  $('ovAgain').textContent = '开始守田';
  $('overlay').classList.remove('hidden');
})();
