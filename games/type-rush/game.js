(function () {
  'use strict';
  var ID = 'type-rush';
  var $ = function (id) { return document.getElementById(id); };
  var field = $('wordField'), input = $('typeInput');

  var BANK = {
    1: ['apple','brave','cloud','dragon','eagle','forest','garden','happy','island','jungle','lemon','magic','night','ocean','panda'],
    2: ['queen','river','sunny','tiger','water','yellow','zebra','bridge','candle','dolphin','engine','flower','galaxy','hammer','igloo'],
    3: ['knight','jacket','kitten','ladder','meteor','nature','orange','planet','quartz','rocket','silver','temple','winter','meadow','copper'],
    4: ['unicorn','violet','crystal','breeze','shadow','flame','frost','marble','cipher','raven','thorn','pulse','ember','glade','quiver'],
    5: ['adventure','courage','Destiny','freedom','harmony','justice','kingdom','liberty','mystery','noble','oracle','prophecy','quest','riddle','spirit'],
    6: ['alchemy','balance','cascade','dilemma','echoes','fable','gravity','horizon','illusion','journey','kaleido','luminous','miracle','nebula','oasis'],
    7: ['brilliant','capacity','dangerous','elegance','frequency','generous','hazard','infinite','jubilant','keystone','legacy','momentum','notable','optimal'],
    8: ['ascension','celestial','devotion','eternity','foresight','grandeur','infinity','jubilation','kindred','luminous','magnificent','narrative'],
    9: ['墨渊','吞字','符文','虚空','词魔','湮灭','轮回','宿命','终章'] // BOSS 章用中文词
  };
  var CHAPTERS = [
    { n: '苔语森林', d: '普通词，熟悉打字与连击', len: 12, types: ['normal'], spd: 15, gap: 1250 },
    { n: '苔语森林·深处', d: '词更密，保持连击', len: 14, types: ['normal'], spd: 18, gap: 1100 },
    { n: '熔岩火山', d: '护盾词要敲两遍', len: 15, types: ['normal','normal','shield'], spd: 20, gap: 1000 },
    { n: '火山之心', d: '护盾词变多', len: 16, types: ['normal','shield','shield'], spd: 23, gap: 930 },
    { n: '霜寒冰原', d: '红色炸弹词必须优先处理', len: 16, types: ['normal','shield','bomb'], spd: 25, gap: 880 },
    { n: '冰川裂谷', d: '炸弹词变多', len: 18, types: ['normal','bomb','bomb','shield'], spd: 28, gap: 830 },
    { n: '失落遗迹', d: '金词高分，别放过', len: 18, types: ['normal','shield','bomb','gold'], spd: 30, gap: 780 },
    { n: '遗迹核心', d: '全类型混合', len: 20, types: ['normal','bomb','shield','gold'], spd: 33, gap: 730 },
    { n: '虚空之巅', d: 'BOSS·词魔墨渊：三阶段加速刷词', len: 24, types: ['normal','bomb','shield','gold'], spd: 36, gap: 640, boss: true }
  ];

  // ===== 存档 =====
  var SKEY = 'yuconfin_type_save';
  var save = { runes: 0, up: { combo: 0, mana: 0, life: 0, gold: 0 }, ach: {} };
  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SKEY) || 'null');
      if (s) { save.runes = s.runes || 0; if (s.up) for (var k in save.up) save.up[k] = s.up[k] || 0; if (s.ach) save.ach = s.ach; }
    } catch (e) {}
  }
  function store() { try { localStorage.setItem(SKEY, JSON.stringify(save)); } catch (e) {} }
  var ACH = [
    { k: 'w100', n: '百词斩', d: '累计敲对 100 词' },
    { k: 'combo6', n: '六倍狂潮', d: '连击达到 6 倍上限' },
    { k: 'flawless', n: '无伤过章', d: '满血通过一章' },
    { k: 'boss', n: '屠魔者', d: '击败词魔墨渊' }
  ];
  function ach(k) {
    if (save.ach[k]) return; save.ach[k] = 1; store();
    var d = ACH.filter(function (a) { return a.k === k; })[0];
    if (d) { banner('🎖 ' + d.n); YG.tone(880, .14, 'sine', .07); setTimeout(function () { YG.tone(1174, .2, 'sine', .07); }, 130); renderAch(); }
  }

  // ===== 运行时 =====
  var words = [], score = 0, combo = 0, maxCombo = 0, life = 3, mana = 0;
  var chapter = 1, done = 0, totalTyped = 0, running = false;
  var spawnT = 0, speed = 15, slowT = 0, freezeT = 0, bossPhase = 1;
  var raf = 0, last = 0, bannerT = 0, state = 'menu';

  function manaCap() { return 100; }
  function manaGain() { return 4 + save.up.mana * 1.5; }
  function maxLife() { return 3 + save.up.life; }
  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); bannerT = 1.3; }
  function C() { return CHAPTERS[chapter - 1]; }

  function hud() {
    $('score').textContent = score; $('combo').textContent = combo; $('life').textContent = life;
    $('runes').textContent = save.runes; $('best').textContent = YG.best(ID) || '--';
    var c = C();
    $('chapterTag').textContent = '第 ' + chapter + ' 章 · ' + c.n;
    $('chapterDesc').textContent = c.d;
    $('progBar').style.width = Math.min(100, done / c.len * 100) + '%';
    $('manaBar').style.width = Math.min(100, mana / manaCap() * 100) + '%';
    $('costFreeze').textContent = 40; $('costBlast').textContent = 60; $('costHeal').textContent = 80;
    document.querySelectorAll('.skill').forEach(function (b) {
      var cost = { freeze: 40, blast: 60, heal: 80 }[b.getAttribute('data-skill')];
      b.disabled = !running || mana < cost;
    });
  }
  function renderUp() {
    var map = { combo: ['cCombo', 3], mana: ['cMana', 3], life: ['cLife', 2], gold: ['cGold', 3] };
    for (var k in map) $(map[k][0]).textContent = save.up[k] + '/' + map[k][1];
    document.querySelectorAll('.up').forEach(function (b) {
      var k = b.getAttribute('data-up'); var max = map[k][1]; var cost = (save.up[k] + 1) * 15;
      var tag = b.querySelector('b');
      if (save.up[k] >= max) { b.disabled = true; tag.textContent = '已满'; }
      else { b.disabled = save.runes < cost; tag.textContent = cost + ' 符'; }
    });
  }
  function renderAch() {
    var el = $('achList'); el.innerHTML = '';
    ACH.forEach(function (a) { var d = document.createElement('div'); d.className = save.ach[a.k] ? 'got' : ''; d.textContent = (save.ach[a.k] ? '★ ' : '☆ ') + a.n + ' - ' + a.d; el.appendChild(d); });
  }

  function pickType() {
    var c = C();
    var t = c.types[YG.randInt(c.types.length)];
    if (t === 'gold' && Math.random() > .2 + save.up.gold * .12) t = 'normal';
    return t;
  }
  function spawnWord() {
    var bank = BANK[chapter] || BANK[1];
    var w = bank[YG.randInt(bank.length)];
    var t = pickType();
    words.push({ w: w, y: -34, type: t, hits: t === 'shield' ? 2 : 1, maxHits: t === 'shield' ? 2 : 1 });
  }

  function renderWords() {
    var nodes = field.querySelectorAll('.word-item:not(.ghost)');
    for (var i = 0; i < nodes.length; i++) nodes[i].parentNode.removeChild(nodes[i]);
    var v = input.value.trim().toLowerCase();
    words.forEach(function (it) {
      var node = document.createElement('div');
      node.className = 'word-item ' + it.type + (v === it.w.toLowerCase() ? ' hot' : '');
      node.style.top = it.y + 'px';
      node.textContent = it.w + (it.maxHits > 1 ? ' <span class="pv">×' + it.hits + '</span>' : '');
      field.appendChild(node);
    });
  }

  function comboMul() { return Math.min(6, 1 + Math.floor(combo / 2)); }
  function start(ch) {
    chapter = ch || 1; words = []; score = ch > 1 ? score : 0; combo = 0; maxCombo = 0;
    life = maxLife(); mana = 0; done = 0; spawnT = 300; slowT = 0; freezeT = 0; bossPhase = 1;
    running = true; state = 'playing'; input.value = '';
    $('overlay').classList.add('hidden'); hud(); renderWords();
    try { input.focus(); } catch (e) {}
    last = performance.now();
  }
  function chapterClear() {
    running = false; var reward = 10 + chapter * 3;
    save.runes += reward;
    if (life === maxLife()) ach('flawless');
    store();
    if (chapter >= 9) { ach('boss'); YG.best(ID, score); win(); return; }
    $('ovTitle').textContent = '第 ' + chapter + ' 章通过！';
    $('ovText').textContent = '获得 ' + reward + ' 符文。下一章：' + CHAPTERS[chapter].n + ' · ' + CHAPTERS[chapter].d;
    $('ovAgain').textContent = '进入第 ' + (chapter + 1) + ' 章';
    state = 'chapterclear'; $('overlay').classList.remove('hidden'); YG.good(); hud(); renderUp();
  }
  function win() {
    $('ovTitle').textContent = '🏆 词魔伏诛！';
    $('ovText').textContent = '你集齐符文典，击败吞字的墨渊。得分 ' + score + ' · 最高连击 ×' + maxCombo + '。';
    $('ovAgain').textContent = '再次远征';
    state = 'win'; $('overlay').classList.remove('hidden');
  }
  function fail() {
    running = false; YG.best(ID, score);
    $('ovTitle').textContent = '符文溃散';
    $('ovText').textContent = '生命耗尽。到达第 ' + chapter + ' 章 · 得分 ' + score + '。用符文升级后再战。';
    $('ovAgain').textContent = '重试本章';
    state = 'fail'; $('overlay').classList.remove('hidden'); YG.bad(); renderUp();
  }
  function loseLife(reason) {
    life--; combo = save.up.combo > 0 ? Math.floor(combo / 2) : 0;
    banner(reason); YG.bad(); hud();
    if (life <= 0) fail();
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); }
    if (!running) return;
    var c = C();
    if (freezeT > 0) freezeT -= dt;
    spawnT -= dt * 1000;
    if (spawnT <= 0) {
      spawnWord();
      var gap = c.gap;
      if (c.boss) { bossPhase = done > 16 ? 3 : done > 8 ? 2 : 1; gap = c.gap - (bossPhase - 1) * 90; if (Math.random() < .3 + bossPhase * .1) spawnWord(); }
      spawnT = Math.max(360, gap);
      hud();
    }
    var spd = c.spd * (freezeT > 0 ? .35 : 1);
    for (var i = words.length - 1; i >= 0; i--) {
      words[i].y += spd * dt;
      if (words[i].y > 372) {
        words.splice(i, 1);
        if (words[i] && words[i].type === 'bomb') loseLife('💣 炸弹词漏掉！');
        else combo = 0;
        hud();
      }
    }
    renderWords();
  }

  input.addEventListener('input', function () {
    if (!running) return;
    var v = input.value.trim().toLowerCase(); renderWords();
    if (!v) return;
    for (var i = 0; i < words.length; i++) {
      if (words[i].w.toLowerCase() === v) {
        var it = words[i]; it.hits--;
        if (it.hits > 0) { renderWords(); YG.click(); return; }
        var pts = Math.round((10 + v.length * 6) * comboMul()) * (it.type === 'gold' ? 3 : 1);
        score += pts; combo++; maxCombo = Math.max(maxCombo, combo); done++; totalTyped++;
        mana = Math.min(manaCap(), mana + manaGain() * (it.type === 'gold' ? 2 : 1));
        words.splice(i, 1); input.value = ''; YG.note(Math.min(7, combo));
        if (combo >= 12) ach('combo6');
        if (totalTyped >= 100) ach('w100');
        if (done >= C().len) { renderWords(); hud(); chapterClear(); return; }
        hud(); renderWords(); return;
      }
    }
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); input.value = ''; renderWords(); }
    if (e.key === '1') { e.preventDefault(); useSkill('freeze'); }
    if (e.key === '2') { e.preventDefault(); useSkill('blast'); }
    if (e.key === '3') { e.preventDefault(); useSkill('heal'); }
  });

  function useSkill(k) {
    if (!running) return;
    var cost = { freeze: 40, blast: 60, heal: 80 }[k];
    if (mana < cost) return;
    mana -= cost;
    if (k === 'freeze') { freezeT = 4; banner('❄️ 凝滞 4 秒'); YG.tone(520, .25, 'sine', .07); }
    if (k === 'blast') {
      var sorted = words.slice().sort(function (a, b) { return b.y - a.y; });
      sorted.slice(0, 3).forEach(function (w) { var idx = words.indexOf(w); if (idx >= 0) words.splice(idx, 1); });
      banner('💥 爆裂清屏'); YG.tone(160, .3, 'sawtooth', .08);
    }
    if (k === 'heal') { life = Math.min(maxLife(), life + 1); banner('🩹 生命 +1'); YG.good(); }
    hud(); renderWords();
  }
  document.querySelectorAll('.skill').forEach(function (b) { b.addEventListener('click', function () { useSkill(b.getAttribute('data-skill')); }); });
  document.querySelectorAll('.up').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-up'); var max = { combo: 3, mana: 3, life: 2, gold: 3 }[k];
      var cost = (save.up[k] + 1) * 15;
      if (save.up[k] >= max || save.runes < cost) return;
      save.runes -= cost; save.up[k]++; store(); YG.good(); renderUp(); hud();
    });
  });

  $('ovAgain').addEventListener('click', function () {
    if (state === 'chapterclear') { start(chapter + 1); }
    else if (state === 'fail') { start(chapter); }
    else { score = 0; totalTyped = 0; start(1); }
  });
  $('newBtn').addEventListener('click', function () {
    running = false; state = 'menu';
    $('ovTitle').textContent = '符文远征'; $('ovText').textContent = '敲对单词消除，优先处理炸弹词，连击积攒法力放技能，闯过九章。'; $('ovAgain').textContent = '开始远征';
    $('overlay').classList.remove('hidden'); hud();
  });

  loadSave(); renderUp(); renderAch(); hud();
  last = performance.now(); raf = requestAnimationFrame(loop);
})();
