/* 玉国游戏 · 光谱试炼场：12 关 7 种认知规则 / 连击倍率 / 道具与升级 / 无色之王 BOSS */
(function () {
  'use strict';
  var ID = 'color-snap', BEST_KEY = 'color_snap_best', SAVE_KEY = 'color_snap_save';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
  var COL = [['红', '#f87171'], ['橙', '#fb923c'], ['黄', '#facc15'], ['绿', '#4ade80'], ['蓝', '#60a5fa'], ['紫', '#c084fc']];
  var COMP = [3, 4, 5, 0, 1, 2];
  var MIX = { '0+2': 1, '2+4': 3, '0+4': 5 };
  var LV = [
    { n: '速配入门', r: ['match'], q: 10, t: 3.5 },
    { n: '反向排除', r: ['match', 'exclude'], q: 10, t: 3.3 },
    { n: '字义迷阵', r: ['stroopWord', 'exclude'], q: 12, t: 3.0 },
    { n: '墨色陷阱', r: ['stroopInk', 'stroopWord'], q: 12, t: 2.9 },
    { n: '三原混色', r: ['mix', 'match'], q: 12, t: 2.7 },
    { n: '补色对位', r: ['comp', 'mix'], q: 12, t: 2.6 },
    { n: '记忆回廊', r: ['seq', 'exclude'], q: 14, t: 2.4 },
    { n: '双色排除', r: ['dual', 'stroopWord'], q: 14, t: 2.2 },
    { n: '棱镜乱流', r: ['match', 'exclude', 'stroopWord', 'stroopInk', 'mix'], q: 16, t: 2.0 },
    { n: '光谱高压', r: ['comp', 'seq', 'dual', 'stroopInk'], q: 16, t: 1.9 },
    { n: '圣殿终考', r: ['mix', 'comp', 'seq', 'dual', 'stroopWord', 'stroopInk'], q: 16, t: 1.8 },
    { n: '无色之王', r: ['ALL'], q: 18, t: 1.6, boss: true }
  ];
  var RNAME = { match: '速配', exclude: '排除', stroopWord: '按字义', stroopInk: '按墨色', mix: '混色', comp: '补色', seq: '序列记忆', dual: '双色排除' };
  var ACH = [
    { k: 'c20', n: '连击二十', d: '单局连击达到 20' },
    { k: 'perfect', n: '零错试炼', d: '零失误通过任意一关' },
    { k: 'mix', n: '调色大师', d: '累计答对 10 道混色题' },
    { k: 'stroop', n: '心眼通明', d: '累计答对 12 道冲突题' },
    { k: 'boss', n: '光谱重燃', d: '击败无色之王' }
  ];
  var S = {}, fx = [], banner = null, shake = 0, redFlash = 0, lastT = 0, raf = 0;

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        coinBank: S.coinBank, upHp: S.upHp, upTime: S.upTime, upBag: S.upBag,
        ach: S.ach, stars: S.stars
      }));
    } catch (e) {}
  }
  function sfx(k) {
    if (k === 'good') { YG.tone(660, .08, 'sine', .06); setTimeout(function () { YG.tone(990, .12, 'sine', .05); }, 55); }
    else if (k === 'bad') YG.tone(180, .25, 'sawtooth', .08);
    else if (k === 'boss') { YG.tone(110, .3, 'sawtooth', .09); setTimeout(function () { YG.tone(82, .35, 'sawtooth', .08); }, 140); }
    else if (k === 'win') { YG.note(0); setTimeout(function () { YG.note(2); }, 90); setTimeout(function () { YG.note(4); }, 180); setTimeout(function () { YG.note(7); }, 270); }
    else if (k === 'ach') { YG.note(4); setTimeout(function () { YG.note(7); }, 110); }
    else YG.click();
  }
  function toast(txt, color) { fx.push({ type: 'text', txt: txt, x: W / 2, y: 120, vy: -28, life: 1.3, color: color || '#a3e635' }); }
  function floatAt(x, y, txt, color) { fx.push({ type: 'text', txt: txt, x: x, y: y, vy: -34, life: 1.0, color: color || '#f4c95d' }); }
  function burst(x, y, color, n) {
    for (var i = 0; i < (n || 12); i++) {
      var a = Math.random() * Math.PI * 2, sp = 50 + Math.random() * 110;
      fx.push({ type: 'dot', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: .55, color: color });
    }
  }
  function unlockAch(k) {
    if (S.ach.indexOf(k) >= 0) return;
    S.ach.push(k);
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就：' + a.n, '#f4c95d'); sfx('ach'); }
    writeSave(); renderSide();
  }
  function upCost(k) {
    var lv = k === 'hp' ? S.upHp : k === 'time' ? S.upTime : S.upBag;
    return Math.round(60 * Math.pow(1.6, lv - 1) / 10) * 10;
  }
  function hpCap() { return 3 + (S.upHp - 1); }
  function timeExtra() { return (S.upTime - 1) * .35; }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 4) * .25); }
  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, coins: 0, coinBank: sv.coinBank || 0,
      upHp: sv.upHp || 1, upTime: sv.upTime || 1, upBag: sv.upBag || 1,
      ach: sv.ach || [], stars: sv.stars || {},
      hp: hpCap(), hpMax: hpCap(), combo: 0, maxCombo: 0,
      items: { time: 1, hint: 1, shield: 0, auto: 0 },
      qIdx: 0, correct: 0, wrong: 0, mixRight: 0, stroopRight: 0,
      q: null, timeLeft: 0, timeMax: 0, seqPos: 0, seqPhase: 0, seqTimer: 0,
      hidden: [], blocked: -1, running: false, shopMode: false
    };
    renderSide();
  }
  function pickRule() {
    var cfg = LV[S.level - 1];
    if (cfg.r[0] === 'ALL') return ['match', 'exclude', 'stroopWord', 'stroopInk', 'mix', 'comp', 'seq', 'dual'][YG.randInt(8)];
    return cfg.r[YG.randInt(cfg.r.length)];
  }
  function makeQ(kind) {
    var r = YG.randInt(6), r2;
    do { r2 = YG.randInt(6); } while (r2 === r);
    var q = { kind: kind, answers: [], display: null, prompt: '', seq: null };
    if (kind === 'match') {
      q.answers = [r]; q.prompt = '点击「' + COL[r][0] + '」色块';
    } else if (kind === 'exclude') {
      for (var i = 0; i < 6; i++) if (i !== r) q.answers.push(i);
      q.prompt = '点击任意「不是 ' + COL[r][0] + '」的色块';
    } else if (kind === 'stroopWord' || kind === 'stroopInk') {
      var word = r, ink = r2;
      q.display = { text: COL[word][0], color: COL[ink][1] };
      q.answers = [kind === 'stroopWord' ? word : ink];
      q.prompt = kind === 'stroopWord' ? '忽略墨色，按【字义】点色块' : '忽略文字，按【墨色】点色块';
    } else if (kind === 'mix') {
      var keys = Object.keys(MIX), pair = keys[YG.randInt(keys.length)].split('+');
      q.answers = [MIX[pair[0] + '+' + pair[1]]];
      q.prompt = '「' + COL[Number(pair[0])][0] + '」+「' + COL[Number(pair[1])][0] + '」= ?';
    } else if (kind === 'comp') {
      q.answers = [COMP[r]]; q.prompt = '点出「' + COL[r][0] + '」的补色';
    } else if (kind === 'seq') {
      var len = Math.min(4, 2 + Math.floor(S.level / 5));
      var seq = [];
      for (var s = 0; s < len; s++) seq.push(YG.randInt(6));
      q.seq = seq; q.answers = seq.slice(); q.seqPos = 0;
      q.prompt = '记住顺序，依次点出 ' + len + ' 个颜色';
    } else if (kind === 'dual') {
      var c3 = (r + 2) % 6;
      for (var j = 0; j < 6; j++) if (j !== r && j !== c3) q.answers.push(j);
      q.prompt = '点出既不是「' + COL[r][0] + '」也不是「' + COL[c3][0] + '」的色块';
    }
    // BOSS 抽色：禁用一个不在答案里的色块
    q.blocked = -1;
    if (LV[S.level - 1].boss) {
      var bad = [];
      for (var b = 0; b < 6; b++) if (q.answers.indexOf(b) < 0) bad.push(b);
      if (bad.length) q.blocked = bad[YG.randInt(bad.length)];
    }
    return q;
  }
  function blockRect(i) { return { x: 55 + (i % 3) * 240, y: 278 + Math.floor(i / 3) * 112, w: 218, h: 94 }; }
  function nextQ() {
    if (S.qIdx >= LV[S.level - 1].q) { clearLevel(); return; }
    S.q = makeQ(pickRule());
    S.qIdx++;
    S.timeMax = LV[S.level - 1].t + timeExtra();
    S.timeLeft = S.timeMax;
    S.hidden = [];
    S.seqPos = 0;
    S.seqPhase = S.q.seq ? 1 : 0;
    S.seqTimer = S.q.seq ? 0 : 0;
    renderSide();
  }
  function addScore(n) {
    S.score += n;
    if (S.score > YG.best(BEST_KEY)) YG.best(BEST_KEY, S.score);
    renderSide();
  }
  function correct(ci) {
    var q = S.q, b = blockRect(ci);
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.correct++;
    if (S.combo >= 20) unlockAch('c20');
    if (q.kind === 'mix') { S.mixRight++; if (S.mixRight >= 10) unlockAch('mix'); }
    if (q.kind === 'stroopWord' || q.kind === 'stroopInk') { S.stroopRight++; if (S.stroopRight >= 12) unlockAch('stroop'); }
    var base = 20 + S.level * 4 + Math.round(S.timeLeft * 4);
    var pts = Math.round(base * mult());
    addScore(pts); S.coins += 3;
    burst(b.x + b.w / 2, b.y + b.h / 2, COL[ci][1], 12);
    floatAt(b.x + b.w / 2, b.y, '+' + pts + (S.combo >= 4 ? ' ×' + mult().toFixed(2) : ''), '#a3e635');
    sfx('good');
    nextQ();
  }
  function wrong(why) {
    if (S.items.shield > 0) {
      S.items.shield--; toast('🛡 护盾挡下失误！', '#86efac'); sfx('click'); renderSide(); return;
    }
    S.hp--; S.combo = 0; S.wrong++; shake = 8; redFlash = .55;
    toast((why || '答错') + ' −1 ❤️', '#f87171'); sfx('bad');
    if (S.hp <= 0) { S.hp = 0; endRun(false, '生命归零'); return; }
    nextQ();
  }
  function answer(ci) {
    if (!S.running || S.shopMode || !S.q || S.seqPhase) return;
    var q = S.q;
    if (ci === q.blocked) { wrong('🔒 被抽走的色块'); return; }
    if (S.hidden.indexOf(ci) >= 0) { YG.bad(); return; }
    if (q.seq) {
      if (ci === q.seq[q.seqPos]) {
        q.seqPos++;
        var b = blockRect(ci);
        floatAt(b.x + b.w / 2, b.y, '第 ' + q.seqPos + ' 位 ✓', '#a3e635');
        sfx('good');
        if (q.seqPos >= q.seq.length) correct(ci);
      } else wrong('顺序错了');
    } else {
      if (q.answers.indexOf(ci) >= 0) correct(ci);
      else wrong('点错了');
    }
  }
  function useItem(k) {
    if (!S.running || S.shopMode || !S.items[k] || !S.q) { YG.bad(); return; }
    S.items[k]--;
    if (k === 'time') { S.timeLeft += 3; S.timeMax = Math.max(S.timeMax, S.timeLeft); toast('⏱ 加时 +3s', '#facc15'); }
    else if (k === 'hint') {
      var bads = [];
      for (var i = 0; i < 6; i++) if (S.q.answers.indexOf(i) < 0 && S.hidden.indexOf(i) < 0 && S.hidden.length < 2) bads.push(i);
      YG.shuffle(bads);
      S.hidden.push(bads[0], bads[1]);
      toast('💡 已排除两个错项', '#86efac');
    } else if (k === 'shield') { toast('🛡 护盾生效，挡下一次失误', '#86efac'); }
    else if (k === 'auto') { toast('🌈 自动答对！', '#c084fc'); correct(S.q.answers[0]); }
    sfx('click'); renderSide();
  }
  function clearLevel() {
    var star = 1 + (S.wrong === 0 ? 1 : 0) + (S.hp >= S.hpMax ? 1 : 0);
    S.stars[S.level] = Math.max(S.stars[S.level] || 0, star);
    var bonus = LV[S.level - 1].q * 8 + S.level * 20 + star * 25;
    addScore(bonus); S.coins += 18 + S.level * 6;
    if (S.wrong === 0) unlockAch('perfect');
    sfx('win');
    if (S.level >= 12) { unlockAch('boss'); endRun(true, '无色之王已被击败'); return; }
    banner = { t: '第 ' + S.level + ' 关通过 · ' + '★'.repeat(star), s: '奖励 +' + bonus + ' 分', life: 1.8 };
    S.shopMode = true;
    var offers = [
      { k: 'time', n: '⏱ 加时 +3s', p: 30 }, { k: 'hint', n: '💡 排除错项', p: 30 },
      { k: 'shield', n: '🛡 护盾', p: 40 }, { k: 'auto', n: '🌈 自动答对', p: 45 },
      { k: 'heal', n: '❤️ 回血 +1', p: 50 }
    ];
    var box = $('shopList'); box.innerHTML = '';
    offers.forEach(function (o) {
      var line = document.createElement('div'); line.className = 'cs-shop';
      var sp = document.createElement('span'); sp.textContent = o.n + ' · ' + o.p + ' 金';
      var btn = document.createElement('button'); btn.className = 'gbtn'; btn.textContent = '购买';
      btn.disabled = S.coins < o.p;
      btn.onclick = function () {
        if (S.coins < o.p) return;
        S.coins -= o.p;
        if (o.k === 'heal') S.hp = Math.min(S.hpMax, S.hp + 1); else S.items[o.k]++;
        sfx('click'); clearLevel();
      };
      line.appendChild(sp); line.appendChild(btn); box.appendChild(line);
    });
    $('shopMsg').textContent = '「补给充足，才敢挑战下一道试炼。」　持有 ' + S.coins + ' 金币';
    $('shopOv').classList.remove('hidden');
    renderSide();
  }
  function closeShop() {
    S.shopMode = false; $('shopOv').classList.add('hidden');
    S.level++;
    S.hp = Math.min(S.hpMax, S.hp + 1);
    S.coins += 0;
    S.qIdx = 0; S.correct = 0; S.wrong = 0;
    banner = { t: '第 ' + S.level + ' 关 · ' + LV[S.level - 1].n, s: '规则：' + LV[S.level - 1].r.map(function (r) { return RNAME[r]; }).join(' / '), life: 2.0 };
    nextQ();
  }
  function endRun(win, why) {
    S.running = false; S.shopMode = false;
    $('shopOv').classList.add('hidden');
    S.coinBank += Math.floor(S.coins * .5); writeSave();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = win ? '🏆 光谱重燃！' : (isNew ? '🎉 新纪录！' : '试炼结束');
    $('ovText').textContent = (win ? '你击败了无色之王，世界重归斑斓！' : why + '。') +
      ' 抵达第 ' + S.level + ' 关，答对 ' + S.correct + ' 题，最高连击 ' + S.maxCombo +
      '，得分 ' + S.score + '。营地保留 ' + Math.floor(S.coins * .5) + ' 金币。';
    $('ovAgain').textContent = '再次试炼';
    $('overlay').classList.remove('hidden');
    renderSide();
  }
  function start() {
    var bank = S.coinBank, ach = S.ach, stars = S.stars, upHp = S.upHp, upTime = S.upTime, upBag = S.upBag;
    fresh();
    S.coinBank = bank; S.ach = ach; S.stars = stars; S.upHp = upHp; S.upTime = upTime; S.upBag = upBag;
    S.hp = hpCap(); S.hpMax = hpCap();
    S.items.hint += upBag - 1; S.items.time += upBag - 1;
    S.running = true; fx = []; shake = 0; redFlash = 0;
    $('overlay').classList.add('hidden'); $('shopOv').classList.add('hidden');
    banner = { t: '第 1 关 · 速配入门', s: '看清题面，点对应色块', life: 1.8 };
    nextQ();
  }
  function buyUp(k) {
    var field = k === 'hp' ? 'upHp' : k === 'time' ? 'upTime' : 'upBag';
    if (S[field] >= 4) return;
    var cost = upCost(k);
    if (S.coinBank < cost) { YG.bad(); return; }
    S.coinBank -= cost; S[field]++;
    if (k === 'hp') { S.hpMax = hpCap(); S.hp = S.hpMax; }
    sfx('ach'); toast('⬆️ 圣殿升级成功', '#f4c95d'); writeSave(); renderSide();
  }
  function renderSide() {
    $('score').textContent = S.score;
    $('extra').textContent = S.level + ' / ' + S.qIdx + (LV[S.level - 1] ? '/' + LV[S.level - 1].q : '');
    $('best').textContent = YG.best(BEST_KEY) || '--';
    $('uiHp').textContent = S.hp + '/' + S.hpMax;
    $('barHp').style.width = (S.hp / S.hpMax * 100) + '%';
    $('uiCombo').textContent = '×' + mult().toFixed(2) + ' (' + S.combo + ')';
    $('uiCoin').textContent = S.coins + '（营地 ' + S.coinBank + '）';
    var stars = 0; for (var k in S.stars) stars += S.stars[k];
    $('uiStar').textContent = stars + ' / 36';
    $('nTime').textContent = '×' + S.items.time; $('nHint').textContent = '×' + S.items.hint;
    $('nShield').textContent = '×' + S.items.shield; $('nAuto').textContent = '×' + S.items.auto;
    $('itTime').disabled = !S.items.time; $('itHint').disabled = !S.items.hint;
    $('itShield').disabled = !S.items.shield; $('itAuto').disabled = !S.items.auto;
    var h = '';
    for (var i = 1; i <= 12; i++) {
      var cl = 'cs-lv' + (i < S.level ? ' done' : i === S.level ? ' cur' : '') + (i === 12 ? ' boss' : '');
      h += '<div class="' + cl + '">' + (i === 12 ? '👑' : i) + (S.stars[i] ? '★' : '') + '</div>';
    }
    $('lvMap').innerHTML = h;
    var cfg = LV[S.level - 1];
    $('csGoal').textContent = '第 ' + S.level + ' 关 · ' + cfg.n + ' · 规则：' + cfg.r.map(function (r) { return RNAME[r]; }).join(' / ');
    var ups = [['hp', 'upHp'], ['time', 'upTime'], ['bag', 'upBag']];
    ups.forEach(function (u) {
      var b = $(u[1]); b.textContent = 'Lv.' + S[u[1]] + ' · ' + upCost(u[0]);
      b.disabled = S[u[1]] >= 4 || S.coinBank < upCost(u[0]);
    });
    $('achBox').innerHTML = ACH.map(function (a) {
      return (S.ach.indexOf(a.k) >= 0 ? '<b>🏅 ' + a.n + '</b>' : '🔒 ' + a.n) + ' · ' + a.d;
    }).join('<br>');
  }
  function draw(now, dt) {
    c.save();
    if (shake > 0) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 26); }
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var cfg = LV[S.level - 1];
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif';
    c.fillText('第 ' + S.level + '/12 关 · ' + cfg.n + '　题 ' + S.qIdx + '/' + cfg.q + (cfg.boss ? ' · BOSS' : ''), W / 2, 26);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText('❤️ ' + S.hp + '/' + S.hpMax + '　🔥 连击 ' + S.combo + '（×' + mult().toFixed(2) + '）　💰 ' + S.coins, W / 2, 48);
    // 时间条
    var tr = Math.max(0, Math.min(1, S.timeLeft / S.timeMax));
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(70, 64, W - 140, 8);
    c.fillStyle = tr > .35 ? '#a3e635' : '#f87171'; c.fillRect(70, 64, (W - 140) * tr, 8);
    if (S.q) {
      var q = S.q;
      c.fillStyle = cfg.boss ? '#fca5a5' : '#f4c95d'; c.font = 'bold 14px sans-serif';
      c.fillText('【' + (RNAME[q.kind] || '试炼') + '】' + q.prompt, W / 2, 98);
      if (q.display) {
        c.fillStyle = q.display.color; c.font = 'bold 76px sans-serif';
        c.fillText(q.display.text, W / 2, 180);
      } else if (q.kind === 'seq') {
        if (S.seqPhase === 1) {
          var idx = Math.min(q.seq.length - 1, Math.floor(S.seqTimer / .48));
          c.fillStyle = COL[q.seq[idx]][1]; c.font = 'bold 64px sans-serif';
          c.fillText(COL[q.seq[idx]][0], W / 2, 180);
          c.fillStyle = '#8fae9e'; c.font = '13px sans-serif'; c.fillText('记忆中…', W / 2, 230);
        } else {
          c.fillStyle = '#e9f7ef'; c.font = 'bold 34px sans-serif';
          c.fillText('请依次点出 ' + q.seq.length + ' 色', W / 2, 180);
          c.fillStyle = '#a3e635'; c.font = '14px sans-serif';
          c.fillText('已点 ' + q.seqPos + ' / ' + q.seq.length, W / 2, 224);
        }
      } else if (q.kind === 'mix') {
        c.fillStyle = '#e9f7ef'; c.font = 'bold 44px sans-serif';
        c.fillText(q.prompt, W / 2, 175);
      } else {
        c.fillStyle = '#e9f7ef'; c.font = 'bold 30px sans-serif';
        c.fillText(q.prompt, W / 2, 175);
      }
      for (var i = 0; i < 6; i++) {
        var b = blockRect(i), blocked = i === q.blocked, hidden = S.hidden.indexOf(i) >= 0;
        c.globalAlpha = blocked || hidden ? .22 : .9;
        c.fillStyle = COL[i][1]; c.fillRect(b.x, b.y, b.w, b.h);
        c.globalAlpha = 1;
        c.strokeStyle = blocked ? '#f87171' : 'rgba(255,255,255,.35)'; c.lineWidth = blocked ? 3 : 2;
        c.strokeRect(b.x, b.y, b.w, b.h);
        c.fillStyle = '#04150d'; c.font = 'bold 15px sans-serif';
        c.fillText(blocked ? '🔒 抽色' : (i + 1), b.x + 22, b.y + 20);
        c.font = 'bold 22px sans-serif'; c.fillText(COL[i][0], b.x + b.w / 2, b.y + b.h / 2 + 6);
      }
    }
    for (var f = fx.length - 1; f >= 0; f--) {
      var p = fx[f]; p.life -= dt;
      if (p.life <= 0) { fx.splice(f, 1); continue; }
      c.globalAlpha = Math.min(1, p.life);
      if (p.type === 'text') { p.y += p.vy * dt; c.fillStyle = p.color; c.font = 'bold 16px sans-serif'; c.fillText(p.txt, p.x, p.y); }
      else { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 150 * dt; c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, 3.5, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    }
    if (banner) {
      banner.life -= dt;
      if (banner.life <= 0) banner = null;
      else {
        c.globalAlpha = Math.min(1, banner.life * 1.6);
        c.fillStyle = 'rgba(5,14,10,.86)'; c.fillRect(W / 2 - 200, H / 2 - 40, 400, 80);
        c.strokeStyle = 'rgba(163,230,53,.45)'; c.strokeRect(W / 2 - 200, H / 2 - 40, 400, 80);
        c.fillStyle = '#a3e635'; c.font = 'bold 21px sans-serif'; c.fillText(banner.t, W / 2, H / 2 - 12);
        c.fillStyle = '#e9f7ef'; c.font = '13px sans-serif'; c.fillText(banner.s, W / 2, H / 2 + 16);
        c.globalAlpha = 1;
      }
    }
    if (redFlash > 0) { redFlash = Math.max(0, redFlash - dt * 1.6); c.fillStyle = 'rgba(239,68,68,' + (redFlash * .32) + ')'; c.fillRect(0, 0, W, H); }
    c.restore();
    raf = requestAnimationFrame(draw);
  }
  function tick(now) {
    var dt = Math.min(.05, (now - lastT) / 1000);
    if (S.running && !S.shopMode && S.q) {
      if (S.seqPhase === 1) {
        S.seqTimer += dt;
        if (S.seqTimer >= S.q.seq.length * .48 + .35) { S.seqPhase = 0; sfx('good'); }
      } else if (!banner) {
        S.timeLeft -= dt;
        if (S.timeLeft <= 0) wrong('⏱ 超时');
      }
    }
    draw(now, dt);
    raf = requestAnimationFrame(tick);
  }
  function ptr(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running || S.shopMode) return;
    var p = ptr(e);
    for (var i = 0; i < 6; i++) {
      var b = blockRect(i);
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { answer(i); return; }
    }
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k >= '1' && k <= '6') { answer(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'q') useItem('time');
    else if (k === 'w') useItem('hint');
    else if (k === 'e') useItem('shield');
    else if (k === 'r') useItem('auto');
    else return;
    e.preventDefault();
  });
  $('itTime').onclick = function () { useItem('time'); };
  $('itHint').onclick = function () { useItem('hint'); };
  $('itShield').onclick = function () { useItem('shield'); };
  $('itAuto').onclick = function () { useItem('auto'); };
  $('upHp').onclick = function () { buyUp('hp'); };
  $('upTime').onclick = function () { buyUp('time'); };
  $('upBag').onclick = function () { buyUp('bag'); };
  $('shopGo').onclick = closeShop;
  $('newBtn').onclick = function () { YG.click(); start(); };
  $('ovAgain').onclick = function () { YG.click(); start(); };

  fresh();
  S.q = makeQ('match'); S.qIdx = 1; S.timeMax = 3.5; S.timeLeft = 3.5;
  renderSide();
  lastT = performance.now(); raf = requestAnimationFrame(tick);
})();
