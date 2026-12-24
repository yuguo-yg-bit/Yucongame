/* 记忆回廊 · 星图解码：12 幅星图 / 隐格·镜像·旋转·残影 / 心灯与道具 / 星砂商店 */
(function () {
  'use strict';
  var ID = 'memory-grid';
  var $ = function (id) { return document.getElementById(id); };
  var TOTAL = 12;

  var LEVELS = [
    { grid: 3, rounds: 3, start: 3, inc: 1, speed: 560, mech: [], name: '启明图' },
    { grid: 3, rounds: 3, start: 3, inc: 1, speed: 540, mech: [], name: '北斗图' },
    { grid: 3, rounds: 3, start: 4, inc: 1, speed: 520, mech: ['hide'], name: '隐星图' },
    { grid: 3, rounds: 3, start: 4, inc: 1, speed: 510, mech: ['hide'], name: '雾隐图' },
    { grid: 4, rounds: 3, start: 4, inc: 1, speed: 500, mech: ['mirror'], name: '镜星图' },
    { grid: 4, rounds: 3, start: 4, inc: 1, speed: 490, mech: ['mirror'], name: '水镜图' },
    { grid: 4, rounds: 3, start: 5, inc: 1, speed: 470, mech: ['rotate'], name: '旋星图' },
    { grid: 4, rounds: 3, start: 5, inc: 1, speed: 460, mech: ['rotate'], name: '回天图' },
    { grid: 4, rounds: 3, start: 6, inc: 1, speed: 430, mech: ['afterimage'], name: '残影图' },
    { grid: 4, rounds: 3, start: 6, inc: 1, speed: 420, mech: ['afterimage'], name: '流影图' },
    { grid: 5, rounds: 3, start: 6, inc: 1, speed: 400, mech: ['hide', 'rotate'], name: '星阵图' },
    { grid: 5, rounds: 4, start: 6, inc: 1, speed: 340, mech: ['mirror', 'afterimage'], name: '守门人星图', boss: true }
  ];
  var MECH = {
    hide: { n: '隐格', d: '部分星石只亮一瞬' },
    mirror: { n: '镜像', d: '须点左右相反的位置' },
    rotate: { n: '旋转', d: '观星后星盘转动 90°' },
    afterimage: { n: '残影', d: '末尾星石一闪即逝' }
  };
  var TOOLS = [
    { k: 'scope', n: '观星镜', icon: '🔭', cost: 30, desc: '重放本阵星序一次', key: 'z' },
    { k: 'incense', n: '定神香', icon: '🕯️', cost: 20, desc: '本阵亮星速度放慢 35%', key: 'x' },
    { k: 'charm', n: '归位符', icon: '🧿', cost: 25, desc: '本关点错一次不熄心灯', key: 'c' },
    { k: 'lamp', n: '长明灯', icon: '🏮', cost: 40, desc: '立刻恢复 1 盏心灯', key: 'v' }
  ];
  var UPGRADES = [
    { k: 'hearts', n: '心灯座', desc: '每级心灯上限 +1', max: 2, cost: [80, 170] },
    { k: 'sandup', n: '观星笔记', desc: '每级过关星砂 +20%', max: 2, cost: [70, 150] },
    { k: 'disc', n: '巧匠匣', desc: '道具兑换价 −20%', max: 1, cost: [110] },
    { k: 'star', n: '引星盘', desc: '每阵开局先提示第 1 颗星位置', max: 1, cost: [95] }
  ];
  var ACHV = [
    { k: 'clear1', n: '初入回廊', d: '点亮第一幅星图' },
    { k: 'combo10', n: '十连星', d: '单阵连击 10 颗' },
    { k: 'perfect', n: '心灯不灭', d: '满心灯三星过关' },
    { k: 'mirror', n: '镜像大师', d: '通关第 6 幅星图' },
    { k: 'rotate', n: '旋星妙手', d: '通关第 8 幅星图' },
    { k: 'hide', n: '雾里看星', d: '通关第 4 幅星图' },
    { k: 'after', n: '捕影者', d: '通关第 10 幅星图' },
    { k: 'rich', n: '星砂满囊', d: '单局星砂达到 300' },
    { k: 'stars', n: '十二星图', d: '累计拿到 20 颗星' },
    { k: 'boss', n: '守门人认可', d: '点亮第 12 幅守门人星图' }
  ];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_mg_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_mg_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function upCost(u, lv) { return u.cost[lv] || 9999; }

  var S = {
    phase: 'idle', level: 1, round: 1, hearts: 3, maxHearts: 3, sand: 0, score: 0, combo: 0, bestCombo: 0,
    seq: [], expected: [], step: 0, flash: -1, flashT: 0, showStep: 0, showT: 0, showSpeed: 400,
    grid: 3, rot: 0, rotVis: 0, rotFrom: 0, rotTo: 0, rotAnim: 1, roundSpeed: 500,
    incense: false, charm: false, levelLost: 0, roundStartScore: 0, levelStars: 0,
    unlocked: 1, levelsDone: {}, up: {}, tools: {}, achv: {}, log: [], toastT: 0,
    particles: [], roundClearT: 0, guardFree: false, levelStartHearts: 3, inputStart: 0
  };
  S.up = load('up', {}); S.tools = load('tool', { scope: 1, incense: 0, charm: 0, lamp: 0 });
  S.achv = load('achv', {}); S.unlocked = load('unlocked', 1); S.levelsDone = load('done', {});
  var bestLevel = load('best', 1);

  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var raf = 0, last = performance.now();
  var CX = W / 2, CY = 268, STEP = 84;

  function say(html) {
    S.log.unshift(html); if (S.log.length > 30) S.log.pop();
    $('log').innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(t) { var el = $('toast'); if (!el) return; el.textContent = t; el.classList.add('show'); S.toastT = 1.7; }
  function popCombo(txt) {
    var c = $('comboPop'); if (!c) return;
    c.textContent = txt; c.classList.add('show'); setTimeout(function () { c.classList.remove('show'); }, 800);
  }
  function sfx(kind, i) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'note') YG.note(i == null ? 0 : i);
    else if (kind === 'ok') YG.tone(720, .05, 'triangle', .05);
    else if (kind === 'bad') YG.bad();
    else if (kind === 'win') { YG.tone(523, .1, 'sine', .07); setTimeout(function () { YG.tone(659, .1, 'sine', .07); }, 80); setTimeout(function () { YG.tone(880, .22, 'sine', .07); }, 160); }
    else YG.click();
  }
  function addScore(n) {
    S.score = Math.max(0, S.score + Math.round(n));
    if (window.YG) YG.best(ID, S.score);
    $('score').textContent = S.score;
  }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      say('<b>🏅 成就「' + ACHV[i].n + '」</b> — ' + ACHV[i].d + ' (+120 分)');
      addScore(120); sfx('win');
    }
  }

  function maxHearts() { return 3 + (S.up.hearts || 0); }
  function toolCost(t) { return Math.round(t.cost * (S.up.disc ? 0.8 : 1)); }
  function L() { return LEVELS[Math.min(LEVELS.length - 1, S.level - 1)]; }
  function idx(r, c, n) { return r * n + c; }
  function rc(i, n) { return [Math.floor(i / n), i % n]; }
  function rotateIndex(i, n, rot) {
    var p = rc(i, n), r = p[0], c = p[1], t;
    for (var k = 0; k < rot; k++) { t = r; r = c; c = n - 1 - t; }
    return idx(r, c, n);
  }
  function mirrorIndex(i, n) { var p = rc(i, n); return idx(p[0], n - 1 - p[1], n); }

  function startGame() {
    S.level = 1; S.sand = 0; S.score = 0; S.log = [];
    S.tools = { scope: 1, incense: 0, charm: 0, lamp: 0 };
    S.up = {}; S.levelsDone = {}; S.unlocked = 1;
    $('overlay').classList.add('hidden');
    startLevel(1);
  }
  function startLevel(n) {
    S.level = n;
    var lv = L();
    S.grid = lv.grid; S.maxHearts = maxHearts(); S.hearts = S.maxHearts;
    S.levelLost = 0; S.round = 1; S.levelStars = 0; S.replaying = false; S.charm = false; S.incense = false;
    S.levelStartHearts = S.hearts;
    S.phase = 'show'; S.roundT = 0;
    $('overlay').classList.add('hidden');
    say('<b>第 ' + n + ' 幅 · ' + lv.name + '</b>' + (lv.mech.length ? ' · 机制：' + lv.mech.map(function (m) { return MECH[m].n; }).join('、') : ''));
    renderUI();
    setupRound();
  }
  function setupRound() {
    var lv = L(), n = S.grid;
    var len = lv.start + (S.round - 1) * lv.inc;
    S.seq = [];
    var lastCell = -1;
    for (var i = 0; i < len; i++) {
      var c; var guard = 0;
      do { c = ri(0, n * n - 1); guard++; } while (c === lastCell && guard < 20);
      S.seq.push(c); lastCell = c;
    }
    S.expected = S.seq.map(function (c) {
      if (lv.mech.indexOf('mirror') >= 0) return mirrorIndex(c, n);
      return c;
    });
    S.step = 0; S.flash = -1; S.flashT = 0; S.showStep = 0;
    S.incense = false; S.roundSpeed = lv.speed * 0.82;
    S.rotFrom = 0; S.rotTo = 0; S.rot = 0; S.rotVis = 0; S.rotAnim = 1;
    S.bossExtra = lv.boss ? 1 : 0;
    S.phase = 'show'; S.showT = 0.55;
    S.showSpeed = (lv.speed / 1000) * (S.incense ? 1.5 : 1);
    if (S.up.star) toast('🔮 引星盘：首颗星在 ' + cellName(S.seq[0]) + '（' + (1 + Math.round(S.seq[0] / S.grid)) + ' 号位）');
    renderUI();
  }
  function cellName(i) {
    var p = rc(i, S.grid);
    return String.fromCharCode(65 + p[0]) + (p[1] + 1);
  }
  function finishShow() {
    var lv = L();
    if (S.replaying) { S.replaying = false; S.phase = 'input'; S.inputStart = performance.now(); renderUI(); return; }
    if (lv.mech.indexOf('rotate') >= 0) {
      S.rotFrom = 0; S.rotTo = 1; S.rotAnim = 0; S.phase = 'rotate';
      setTimeout(function () {
        S.rot = S.rotTo; S.phase = 'input'; S.inputStart = performance.now();
        toast('🔄 星盘转动 90°！按转动后的位置点回去');
        renderUI();
      }, 420);
    } else {
      S.phase = 'input'; S.inputStart = performance.now(); renderUI();
    }
  }
  function tapCell(ci) {
    if (S.phase !== 'input') return;
    if (S.step >= S.expected.length) return;
    var exp = S.expected[S.step];
    if (ci === exp) {
      S.step++;
      S.combo++; if (S.combo > S.bestCombo) S.bestCombo = S.combo;
      var gain = 10 + S.level * 2 + (S.combo % 5 === 0 ? 20 : 0);
      addScore(gain);
      if (S.combo >= 10) grantAchv('combo10');
      S.flash = ci; S.flashT = 0.16;
      S.particles.push({ x: CX, y: CY, life: .5, i: ci });
      sfx('ok');
      if (S.combo % 5 === 0) popCombo('连击 ' + S.combo + ' 颗！');
      if (S.step >= S.expected.length) roundClear();
      renderUI();
    } else {
      wrongTap();
    }
  }
  function wrongTap() {
    S.combo = 0; sfx('bad');
    if (S.charm) { S.charm = false; toast('🧿 归位符挡下这一错，心灯保全'); say('🧿 归位符生效，免受一次熄灯'); renderUI(); return; }
    S.hearts--; S.levelLost++;
    toast('✨ 点错了，熄灭一盏心灯');
    if (S.hearts <= 0) failLevel();
    renderUI();
  }
  function roundClear() {
    S.phase = 'pause'; S.combo = 0;
    var bonus = 30 + S.round * 5;
    addScore(bonus);
    say('✨ 第 ' + S.round + ' 阵点亮完成 +' + bonus + ' 分');
    sfx('win');
    var lv = L();
    if (S.round >= lv.rounds) { setTimeout(levelClear, 620); return; }
    S.round++;
    setTimeout(function () { setupRound(); renderUI(); }, 620);
  }
  function levelClear() {
    S.phase = 'levelend';
    var lost = Math.max(0, S.levelStartHearts - S.hearts);
    var stars = lost === 0 ? 3 : (lost <= 1 ? 2 : 1);
    if (S.up.guard && S.charm) stars = Math.min(3, stars);
    S.levelStars = stars;
    var sand = Math.round(stars * 15 * (1 + (S.up.sandup || 0) * .2));
    S.sand += sand;
    addScore(60 + stars * 40);
    S.levelsDone[S.level] = Math.max(S.levelsDone[S.level] || 0, stars);
    if (S.level + 1 > S.unlocked) S.unlocked = Math.min(TOTAL, S.level + 1);
    save('unlocked', S.unlocked); save('done', S.levelsDone);
    if (S.level >= bestLevel) { bestLevel = S.level + 1; save('best', bestLevel); }
    $('ovTitle').textContent = stars === 3 ? '⭐⭐⭐ 星图大亮' : stars === 2 ? '⭐⭐ 星图点亮' : '⭐ 勉强点亮';
    $('ovText').textContent = '第 ' + S.level + ' 幅「' + L().name + '」完成！剩余心灯 ' + S.hearts + '/' + S.levelStartHearts +
      '，最高连击 ' + S.bestCombo + '。获得星砂 ' + sand + '（可换道具/升级）。' + (S.level >= TOTAL ? ' 十二幅星图尽数点亮！' : '');
    $('ovStat').textContent = '总分 ' + S.score + ' · 星砂 ' + S.sand + ' · 累计星数 ' + totalStars() + ' · 历史最佳 ' + (YG.best(ID) || 0);
    $('ovAgain').textContent = S.level >= TOTAL ? '查看终局' : '继续第 ' + (S.level + 1) + ' 幅';
    $('overlay').classList.remove('hidden');
    grantAchv('clear1'); if (stars === 3) grantAchv('perfect');
    if (S.level === 4) grantAchv('hide');
    if (S.level === 6) grantAchv('mirror');
    if (S.level === 8) grantAchv('rotate');
    if (S.level === 10) grantAchv('after');
    if (S.level === TOTAL) grantAchv('boss');
    if (totalStars() >= 20) grantAchv('stars');
    if (S.sand >= 300) grantAchv('rich');
    renderUI();
  }
  function failLevel() {
    S.phase = 'fail';
    $('ovTitle').textContent = '💫 心灯尽灭';
    $('ovText').textContent = '第 ' + S.level + ' 幅「' + L().name + '」第 ' + S.round + ' 阵失手。已点对 ' + S.step + '/' + S.expected.length +
      ' 颗，最高连击 ' + S.bestCombo + '。可重试本关（心灯重置，道具不足可去商店兑换）。';
    $('ovStat').textContent = '总分 ' + S.score + ' · 星砂 ' + S.sand + ' · 历史最佳 ' + (YG.best(ID) || 0);
    $('ovAgain').textContent = '重试本关';
    $('overlay').classList.remove('hidden');
    sfx('bad'); renderUI();
  }
  function totalStars() { var s = 0; for (var k in S.levelsDone) s += S.levelsDone[k]; return s; }

  function useTool(k) {
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].k === k) {
      if ((S.tools[k] || 0) < 1) { toast('道具不足，去右侧商店兑换'); return; }
      if (k === 'scope') {
        if (S.phase !== 'input') { toast('观星镜只能在复现阶段使用'); return; }
        S.tools[k]--; toast('🔭 观星镜：重放本阵星序');
        replaySeq(); return;
      }
      if (k === 'incense') {
        if (S.phase !== 'show') { toast('定神香要在观星开始时使用'); return; }
        S.tools[k]--; S.incense = true; toast('🕯️ 定神香：本阵亮星放慢 35%'); renderUI(); return;
      }
      if (k === 'charm') {
        if (S.charm) { toast('归位符已生效'); return; }
        S.tools[k]--; S.charm = true; toast('🧿 归位符：本关首次点错不熄灯'); renderUI(); return;
      }
      if (k === 'lamp') {
        if (S.hearts >= S.maxHearts) { toast('心灯已满'); return; }
        S.tools[k]--; S.hearts = Math.min(S.maxHearts, S.hearts + 1);
        toast('🏮 长明灯：心灯 +1'); say('🏮 点亮长明灯，心灯恢复 1 盏'); sfx('win'); renderUI(); return;
      }
    }
  }
  function replaySeq() {
    S.replaying = true; S.phase = 'show'; S.showStep = 0; S.showT = 0.3; S.flash = -1; S.showSpeed = 0.5;
    say('🔭 观星镜重放本阵星序'); renderUI();
  }
  function buyTool(k) {
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].k === k) {
      var c = toolCost(TOOLS[i]);
      if (S.sand < c) { toast('星砂不足，还差 ' + (c - S.sand)); sfx('bad'); return; }
      S.sand -= c; S.tools[k] = (S.tools[k] || 0) + 1;
      say('🎒 兑换 <b>' + TOOLS[i].n + '</b> −' + c + ' 星砂'); toast('🎒 ' + TOOLS[i].n + ' ×' + S.tools[k]); sfx('ok'); renderUI(); return;
    }
  }
  function buyUp(k) {
    for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) {
      var u = UPGRADES[i], lv = S.up[k] || 0; if (lv >= u.max) return;
      var c = upCost(u, lv);
      if (S.sand < c) { toast('星砂不足，还差 ' + (c - S.sand)); sfx('bad'); return; }
      S.sand -= c; S.up[k] = lv + 1;
      say('🔧 星图录升级 <b>' + u.n + '</b> Lv.' + (lv + 1) + ' −' + c + ' 星砂');
      toast('🔧 ' + u.n + ' Lv.' + (lv + 1)); sfx('win'); renderUI(); return;
    }
  }
  function nextLevel() {
    if (S.phase === 'levelend') {
      if (S.level >= TOTAL) {
        S.phase = 'win';
        $('ovTitle').textContent = '🌌 司天监传人';
        $('ovText').textContent = '十二幅星图在回廊穹顶连成完整星野。总分 ' + S.score + '，累计 ' + totalStars() + ' 颗星，最高连击 ' + S.bestCombo + '。';
        $('ovStat').textContent = '成就 ' + Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0);
        $('ovAgain').textContent = '重开新局'; return;
      }
      startLevel(S.level + 1); return;
    }
    if (S.phase === 'fail') { startLevel(S.level); return; }
    if (S.phase === 'win') { startGame(); return; }
    startLevel(S.level);
  }
  function continueNext() {
    if (S.phase === 'levelend' && S.level < TOTAL) startLevel(S.level + 1);
    else if (S.phase === 'levelend' || S.phase === 'win') nextLevel();
    else startLevel(S.level);
  }

  function renderUI() {
    $('sand').textContent = S.sand;
    $('extra').textContent = S.level + '/' + TOTAL;
    $('hearts').textContent = new Array(S.hearts + 1).join('♥') + new Array(Math.max(0, S.maxHearts - S.hearts) + 1).join('♡');
    $('best').textContent = YG.best(ID) || '--';
    var lv = L();
    $('lvHint').textContent = '第 ' + S.level + ' 关 · ' + lv.name + ' · ' + S.grid + '×' + S.grid;
    var ph = S.phase === 'show' ? '观星' : S.phase === 'input' ? '复现' : S.phase === 'levelend' ? '过关' : S.phase === 'fail' ? '失败' : S.phase === 'pause' ? '换阵' : '待命';
    $('hudline').textContent = '第 ' + S.level + '/' + TOTAL + ' 幅「' + lv.name + '」· 第 ' + S.round + '/' + lv.rounds + ' 阵 · ' + S.grid + '×' + S.grid +
      (lv.mech.length ? ' · ' + lv.mech.map(function (m) { return MECH[m].n; }).join('+') : '') +
      ' · ' + ph + ' · 心灯 ' + S.hearts + '/' + S.maxHearts + ' · 连击 ' + S.combo + ' · 总分 ' + S.score;

    var lh = '';
    for (var i = 1; i <= TOTAL; i++) {
      var lvv = LEVELS[i - 1], unlocked = i <= S.unlocked, done = S.levelsDone[i] || 0;
      lh += '<div class="levelrow"><button class="lvbtn' + (i === S.level ? ' on' : '') + (unlocked ? '' : ' lock') + '" data-act="lv" data-n="' + i + '"' + (unlocked ? '' : ' disabled') + '>' +
        i + '. ' + lvv.name + '</button>' +
        '<span style="color:var(--muted);font-size:11px;flex:1">' + lvv.grid + '×' + lvv.grid + ' · ' + lvv.rounds + '阵' +
        (lvv.mech.length ? ' · ' + lvv.mech.map(function (m) { return MECH[m].n; }).join('+') : '') + '</span>' +
        '<span style="color:var(--gold)">' + (done ? new Array(done + 1).join('★') : (unlocked ? '未过' : '🔒')) + '</span></div>';
    }
    $('levelList').innerHTML = lh;

    var tb = '';
    for (var t = 0; t < TOOLS.length; t++) {
      var tl = TOOLS[t];
      tb += '<button data-act="tool" data-k="' + tl.k + '" title="' + tl.desc + '"' + ((S.tools[tl.k] || 0) < 1 || S.phase === 'idle' ? ' disabled' : '') + '>' +
        tl.icon + ' ' + tl.n + ' ×' + (S.tools[tl.k] || 0) + ' <small style="opacity:.7">(' + tl.key.toUpperCase() + ')</small></button>';
    }
    $('toolBtns').innerHTML = tb;
    $('toolHint').textContent = '星砂 ' + S.sand + (S.charm ? ' · 🧿 归位符生效' : '') + (S.incense ? ' · 🕯️ 减速中' : '');

    var sh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">星砂 ' + S.sand + ' · 关卡与阵间都可兑换道具、升级星图录</div>';
    for (var s = 0; s < TOOLS.length; s++) {
      var tt = TOOLS[s];
      sh += '<div class="item"><span><b style="color:var(--soft)">' + tt.icon + ' ' + tt.n + '</b>（持有 ' + (S.tools[tt.k] || 0) + '）<br><span style="color:var(--muted);font-size:10px">' + tt.desc + '</span></span>' +
        '<button class="mini gold" data-act="buytool" data-k="' + tt.k + '">' + toolCost(tt) + ' 砂</button></div>';
    }
    sh += '<h3 style="margin-top:10px">📖 星图录升级</h3>';
    for (var u = 0; u < UPGRADES.length; u++) {
      var uu = UPGRADES[u], lv2 = S.up[uu.k] || 0, mx = lv2 >= uu.max;
      sh += '<div class="item"><span><b style="color:var(--soft)">' + uu.n + '</b> Lv.' + lv2 + '/' + uu.max +
        '<br><span style="color:var(--muted);font-size:10px">' + uu.desc + '</span></span>' +
        '<button class="mini' + (mx ? '' : ' gold') + '" data-act="up" data-k="' + uu.k + '"' + (mx ? ' disabled' : '') + '>' + (mx ? '已满级' : upCost(uu, lv2) + ' 砂') + '</button></div>';
    }
    $('panelShop').innerHTML = sh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 累计星数 ' + totalStars() + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div>';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    $('panelAchv').innerHTML = ah;
  }

  // ===== 时间与动画 =====
  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.rotAnim < 1) {
      S.rotAnim = Math.min(1, S.rotAnim + dt / 0.42);
      S.rotVis = S.rotFrom + (S.rotTo - S.rotFrom) * (S.rotAnim * S.rotAnim * (3 - 2 * S.rotAnim));
    } else S.rotVis = S.rot;
    if (S.flashT > 0) S.flashT -= dt;
    for (var p = S.particles.length - 1; p >= 0; p--) { S.particles[p].life -= dt; if (S.particles[p].life <= 0) S.particles.splice(p, 1); }
    if (S.phase === 'show') {
      var baseSpeed = S.replaying ? 520 : S.roundSpeed;
      S.showT -= dt;
      if (S.showT <= 0) {
        if (S.showStep < S.seq.length) {
          S.flash = S.seq[S.showStep];
          var lv = L();
          var isHide = lv.mech.indexOf('hide') >= 0 && (S.showStep % 3 === 1);
          var isAfter = lv.mech.indexOf('afterimage') >= 0 && S.showStep >= S.seq.length - 2;
          var dur = baseSpeed * (isHide ? 0.5 : isAfter ? 0.42 : 1) / 1000;
          S.flashT = dur * (S.incense ? 1.35 : 1);
          sfx('note', S.flash % 8);
          S.showStep++;
          S.showT = dur * (S.incense ? 1.5 : 1) + 0.07;
        } else {
          S.flash = -1;
          finishShow();
        }
      }
    }
  }
  function draw() {
    ctx.fillStyle = '#070d1a'; ctx.fillRect(0, 0, W, H);
    // 星空底
    for (var s = 0; s < 46; s++) {
      var sx = (s * 137.5) % W, sy = (s * 83.3) % H;
      ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(s + performance.now() / 2400));
      ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(sx, sy, 1.4 + (s % 3) * .5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    var n = S.grid, lv = L();
    var cell = Math.min(96, Math.floor(360 / n));
    var gap = 12, total = n * cell + (n - 1) * gap;
    var ang = S.rotVis * Math.PI / 2;
    function pos(i) {
      var p = rc(i, n), x = (p[1] - (n - 1) / 2) * (cell + gap), y = (p[0] - (n - 1) / 2) * (cell + gap);
      var rx = x * Math.cos(ang) - y * Math.sin(ang), ry = x * Math.sin(ang) + y * Math.cos(ang);
      return [CX + rx, CY + ry];
    }
    // 星座连线：已点对的相邻星
    ctx.strokeStyle = 'rgba(163,230,53,.28)'; ctx.lineWidth = 2;
    for (var k = 1; k < S.step; k++) {
      var a = pos(S.expected[k - 1]), b = pos(S.expected[k]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    for (var i = 0; i < n * n; i++) {
      var q = pos(i);
      var lit = S.flash === i && S.flashT > 0;
      var isExpectedDone = false;
      for (var e = 0; e < S.step; e++) if (S.expected[e] === i) isExpectedDone = true;
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ang);
      var sz = cell * (lit ? 1.06 : 1);
      if (lit) { ctx.shadowColor = '#a3e635'; ctx.shadowBlur = 28; }
      ctx.fillStyle = lit ? '#d9f99d' : (isExpectedDone ? 'rgba(163,230,53,.16)' : 'rgba(148,163,184,.10)');
      roundRect(-sz / 2, -sz / 2, sz, sz, 12); ctx.fill();
      ctx.strokeStyle = lit ? '#ecfccb' : 'rgba(148,163,184,.35)'; ctx.lineWidth = lit ? 3 : 1.2;
      roundRect(-sz / 2, -sz / 2, sz, sz, 12); ctx.stroke();
      ctx.shadowBlur = 0;
      // 星纹
      ctx.fillStyle = lit ? '#365314' : 'rgba(203,213,225,.5)';
      ctx.font = (cell * 0.3) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(lit ? '✦' : '·', 0, 1);
      ctx.restore();
    }
    // 提示
    ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
    var tip = S.phase === 'show' ? (S.replaying ? '观星镜重放……' : '记住星石亮起的次序……') :
      S.phase === 'input' ? '按顺序点亮：第 ' + (S.step + 1) + ' / ' + S.expected.length + ' 颗' :
      S.phase === 'pause' ? '这一阵亮了！' : S.phase === 'levelend' ? '星图点亮' : '';
    if (lv.mech.indexOf('mirror') >= 0 && S.phase === 'input' && !S.replaying) tip += '（镜像：左右相反）';
    ctx.fillText(tip, CX, 44);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('第 ' + S.level + ' 幅「' + lv.name + '」 · 第 ' + S.round + '/' + lv.rounds + ' 阵 · 心灯 ' + S.hearts + '/' + S.maxHearts, CX, 68);
    // 心灯
    for (var h = 0; h < S.maxHearts; h++) {
      ctx.font = '18px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = h < S.hearts ? '#f4c95d' : 'rgba(148,163,184,.3)';
      ctx.fillText(h < S.hearts ? '🏮' : '🕯', CX - (S.maxHearts - 1) * 14 + h * 28, 100);
    }
    // 粒子
    for (var pp = 0; pp < S.particles.length; pp++) {
      var pt = S.particles[pp], target = pos(pt.i);
      ctx.globalAlpha = clamp(pt.life * 2, 0, 1);
      ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(target[0], target[1], 15 + (1 - pt.life) * 26, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); draw(); raf = requestAnimationFrame(frame);
  }

  cv.addEventListener('pointerdown', function (e) {
    if (S.phase !== 'input') return;
    var r = cv.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    var n = S.grid, cell = Math.min(96, Math.floor(360 / n)), gap = 12;
    var dx = mx - CX, dy = my - CY, ang = S.rot * Math.PI / 2;
    var ux = dx * Math.cos(-ang) - dy * Math.sin(-ang), uy = dx * Math.sin(-ang) + dy * Math.cos(-ang);
    var col = Math.round(ux / (cell + gap) + (n - 1) / 2), row = Math.round(uy / (cell + gap) + (n - 1) / 2);
    if (col < 0 || col >= n || row < 0 || row >= n) return;
    var cx0 = (col - (n - 1) / 2) * (cell + gap), cy0 = (row - (n - 1) / 2) * (cell + gap);
    if (Math.abs(ux - cx0) > cell / 2 + 2 || Math.abs(uy - cy0) > cell / 2 + 2) return;
    tapCell(idx(row, col, n));
  });

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'tool') useTool(t.getAttribute('data-k'));
    else if (act === 'buytool') buyTool(t.getAttribute('data-k'));
    else if (act === 'up') buyUp(t.getAttribute('data-k'));
    else if (act === 'lv') { var nn = Number(t.getAttribute('data-n')); if (nn <= S.unlocked) { sfx('ok'); startLevel(nn); } }
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['shop', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('ovAgain').addEventListener('click', function () { YG.click(); nextLevel(); });
  $('retryBtn').addEventListener('click', function () { YG.click(); startLevel(S.level); });
  $('nextBtn').addEventListener('click', function () { YG.click(); continueNext(); });
  $('newBtn').addEventListener('click', function () { YG.click(); startGame(); });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase !== 'idle' && ['z', 'x', 'c', 'v'].indexOf(e.key.toLowerCase()) >= 0) {
      var kk = { z: 'scope', x: 'incense', c: 'charm', v: 'lamp' }[e.key.toLowerCase()];
      useTool(kk); return;
    }
    if (e.key === 'Enter' && S.phase === 'idle') startGame();
  });

  renderUI(); draw();
  raf = requestAnimationFrame(frame);
})();
