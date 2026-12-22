/* 玉国游戏 · 火柴棋道场：12 关三局两胜 / 8 类规则变体 / 通用博弈树 AI / 段位与锦囊 / 博弈之神 BOSS */
(function () {
  'use strict';
  var ID = 'stick-game', BEST_KEY = 'stick_game_best', SAVE_KEY = 'stick_game_save';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
  var RANKS = ['初学', '棋童', '棋士', '棋宗', '棋圣', '棋神'];
  var ACH = [
    { k: 's5', n: '五连胜', d: '连续赢下 5 局' },
    { k: 'nohint', n: '无师自通', d: '不使用提示通过一关' },
    { k: 'fast', n: '速算如风', d: '限时局 3 秒内落子并获胜' },
    { k: 'p5', n: '五局全胜', d: '单关 2:0 且零提示' },
    { k: 'boss', n: '棋神加冕', d: '击败博弈之神' }
  ];
  function R(name, piles, maxTake, banned, misere, timeLimit, fog) {
    return { name: name, piles: piles.slice(), maxTake: maxTake, banned: banned || [], misere: !!misere, timeLimit: timeLimit || 0, fog: !!fog };
  }
  var LEVELS = [
    { rival: '木人桩', i: '🪵', rate: .55, rules: [
      R('经典入门', [21], 3, [], true), R('少一根', [19], 3, [], true), R('四根上限', [17], 4, [], true)] },
    { rival: '扫院童', i: '🧹', rate: .65, rules: [
      R('五根上限', [21], 5, [], true), R('二十三根', [23], 3, [], true), R('短局', [18], 4, [], true)] },
    { rival: '算盘先生', i: '🧮', rate: .74, rules: [
      R('反常→正常', [20], 3, [], false), R('取最后者赢', [17], 4, [], false), R('二十三根·赢', [23], 3, [], false)] },
    { rival: '账房先生', i: '📒', rate: .80, rules: [
      R('大步取', [22], 5, [], false), R('四根·赢', [19], 4, [], false), R('长局·赢', [25], 5, [], false)] },
    { rival: '禁手客', i: '🚫', rate: .85, rules: [
      R('禁取 2', [17], 4, [2], true), R('禁取 3', [20], 5, [3], true), R('禁取 1·赢', [15], 4, [1], false)] },
    { rival: '双堆客', i: '⚖️', rate: .88, rules: [
      R('双堆对峙', [5, 5], 3, [], true), R('不等双堆', [6, 4], 3, [], true), R('双堆·赢', [7, 7], 4, [], false)] },
    { rival: '沙漏僧', i: '⏳', rate: .90, rules: [
      R('限时 6s', [21], 4, [], true, 6), R('限时·赢', [23], 3, [], false, 6), R('限时 7s', [19], 5, [], true, 7)] },
    { rival: '三堆隐者', i: '🔱', rate: .92, rules: [
      R('三堆·输', [3, 4, 5], 4, [], true), R('三堆·赢', [4, 4, 4], 3, [], false), R('三堆变阵', [2, 5, 6], 4, [], true)] },
    { rival: '雾中隐者', i: '🌫️', rate: .94, rules: [
      R('迷雾单堆', [21], 3, [], true, 0, true), R('迷雾·赢', [25], 4, [], false, 0, true), R('迷雾四根', [19], 4, [], true, 0, true)] },
    { rival: '四堆宗师', i: '🀄', rate: .96, rules: [
      R('四堆·输', [2, 3, 4, 5], 3, [], true), R('四堆·赢', [3, 3, 3, 3], 3, [], false), R('四堆变阵', [1, 4, 5, 6], 4, [], true)] },
    { rival: '道场掌门', i: '🎓', rate: .98, rules: [
      R('禁手限时', [20], 5, [2], true, 6), R('三堆限时', [5, 6, 7], 4, [], true, 7), R('三堆·赢', [3, 4, 5], 3, [], false, 6)] },
    { rival: '博弈之神', i: '👑', rate: 1.00, boss: true, rules: [
      R('神谕·一', [21], 3, [], true), R('神谕·二', [3, 4, 5], 4, [], true),
      R('神谕·三', [20], 5, [3], false, 6), R('神谕·四', [2, 3, 4, 5], 3, [], true)] }
  ];
  var S = {}, memo = {}, fx = [], banner = null, stamp = null, shake = 0, lastT = 0, raf = 0, token = 0;

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        coinBank: S.coinBank, ach: S.ach, insight: S.insight, stars: S.stars
      }));
    } catch (e) {}
  }
  function sfx(k) {
    if (k === 'take') YG.tone(320, .06, 'triangle', .06);
    else if (k === 'win') { YG.note(0); setTimeout(function () { YG.note(2); }, 90); setTimeout(function () { YG.note(4); }, 180); }
    else if (k === 'lose') YG.tone(170, .3, 'sawtooth', .08);
    else if (k === 'ach') { YG.note(4); setTimeout(function () { YG.note(7); }, 110); }
    else YG.click();
  }
  function toast(txt, color) { fx.push({ txt: txt, x: W / 2, y: 110, vy: -26, life: 1.5, color: color || '#a3e635' }); }
  function unlockAch(k) {
    if (S.ach.indexOf(k) >= 0) return;
    S.ach.push(k);
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就：' + a.n, '#f4c95d'); sfx('ach'); }
    writeSave(); renderSide();
  }
  function rankOf(lv, wins) {
    var idx = Math.min(RANKS.length - 1, Math.floor((wins + (lv - 1) * 2) / 8));
    return RANKS[idx];
  }
  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, coins: 0, coinBank: sv.coinBank || 0,
      ach: sv.ach || [], insight: sv.insight || false, stars: sv.stars || {},
      items: { hint: 1, undo: 0, time: 0 },
      roundWin: 0, roundLose: 0, roundIdx: 0, wins: 0, streak: 0, maxStreak: 0,
      hintUsedThisLevel: 0, hintUsedThisMatch: false, usedHint: false,
      rule: null, piles: [], sel: 0, turn: 'player', timeLeft: 0,
      running: false, busy: false, history: null, matchStart: 0
    };
    renderSide();
  }
  function legalMoves(piles, rule) {
    var out = [];
    for (var i = 0; i < piles.length; i++) {
      if (piles[i] <= 0) continue;
      for (var t = 1; t <= Math.min(rule.maxTake, piles[i]); t++) {
        if (rule.banned.indexOf(t) >= 0) continue;
        out.push({ pile: i, take: t });
      }
    }
    return out;
  }
  function applyMove(piles, m) {
    var next = piles.slice(); next[m.pile] -= m.take; return next;
  }
  function isZero(piles) { return piles.every(function (v) { return v <= 0; }); }
  // 通用博弈树求解：win(state) = 存在合法移动使对手处于必败位
  function solve(piles, rule) {
    var key = piles.join(',') + '|' + rule.maxTake + '|' + rule.banned.join('') + '|' + (rule.misere ? 1 : 0);
    if (memo[key]) return memo[key];
    if (isZero(piles)) { memo[key] = { win: rule.misere, moves: [] }; return memo[key]; }
    var moves = legalMoves(piles, rule), winners = [];
    for (var i = 0; i < moves.length; i++) {
      var next = applyMove(piles, moves[i]);
      if (!solve(next, rule).win) winners.push(moves[i]);
    }
    var res = { win: winners.length > 0, moves: winners.length ? winners : moves };
    memo[key] = res;
    return res;
  }
  function startMatch(lv, roundIdx) {
    token++;
    var cfg = LEVELS[lv - 1];
    var rule = cfg.boss ? cfg.rules[YG.randInt(cfg.rules.length)] : cfg.rules[roundIdx % cfg.rules.length];
    S.level = lv; S.roundIdx = roundIdx; S.rule = rule;
    S.piles = rule.piles.slice(); S.sel = 0; S.turn = 'player';
    S.busy = false; S.history = null; S.timeLeft = rule.timeLimit || 0;
    S.hintUsedThisMatch = false; S.matchStart = performance.now();
    banner = { t: '第 ' + lv + ' 关 · 第 ' + (roundIdx + 1) + ' 局', s: rule.name + ' · ' + cfg.i + ' ' + cfg.rival, life: 1.6 };
    stamp = null;
    $('shopOv').classList.add('hidden');
    renderSide();
  }
  function addScore(n) {
    S.score += n;
    if (S.score > YG.best(BEST_KEY)) YG.best(BEST_KEY, S.score);
    renderSide();
  }
  function addCoins(n) { S.coins += n; renderSide(); }
  function endMatch(playerWin, reason) {
    S.turn = 'over'; S.busy = false; token++;
    if (playerWin) {
      S.roundWin++; S.wins++; S.streak++; S.maxStreak = Math.max(S.maxStreak, S.streak);
      var pts = 120 + S.level * 20 + (S.streak >= 5 ? 40 : 0);
      addScore(pts); addCoins(18 + S.level * 4);
      if (S.streak >= 5) unlockAch('s5');
      if (S.rule.timeLimit && performance.now() - S.matchStart < 7000) unlockAch('fast');
      if (!S.hintUsedThisMatch && S.roundWin === 2 && S.roundLose === 0) unlockAch('p5');
      stamp = { t: '胜', color: '#a3e635' }; sfx('win');
    } else {
      S.roundLose++; S.streak = 0;
      stamp = { t: '负', color: '#f87171' }; sfx('lose');
    }
    renderSide();
    var tk = token;
    setTimeout(function () {
      if (tk !== token || !S.running) return;
      if (S.roundWin >= 2) { S.hintUsedThisLevel = 0; clearLevel(); return; }
      if (S.roundLose >= 2) { failLevel(); return; }
      startMatch(S.level, S.roundIdx + 1);
    }, 1350);
  }
  function playerTake(pileIdx, t) {
    if (!S.running || S.turn !== 'player' || S.busy) return;
    var rule = S.rule;
    if (pileIdx < 0 || pileIdx >= S.piles.length || S.piles[pileIdx] <= 0) return;
    if (t < 1 || t > Math.min(rule.maxTake, S.piles[pileIdx]) || rule.banned.indexOf(t) >= 0) { YG.bad(); return; }
    S.history = { piles: S.piles.slice(), timeLeft: S.timeLeft, undoUsed: S.undoUsed };
    S.piles[pileIdx] -= t; S.sel = pileIdx;
    sfx('take');
    toast('你取走 ' + t + ' 根', '#86efac');
    if (isZero(S.piles)) {
      if (rule.misere) endMatch(false, '取走了最后一根');
      else endMatch(true, '取走了最后一根');
      return;
    }
    S.turn = 'ai'; S.busy = true; renderSide();
    var tk = token;
    setTimeout(function () {
      if (tk !== token || !S.running) return;
      aiTurn();
    }, 560);
  }
  function aiTurn() {
    var cfg = LEVELS[S.level - 1], rule = S.rule;
    var sol = solve(S.piles, rule);
    var mv;
    if (Math.random() < cfg.rate && sol.win) {
      mv = sol.moves[YG.randInt(sol.moves.length)];
    } else {
      var all = legalMoves(S.piles, rule);
      mv = all[YG.randInt(all.length)];
    }
    S.piles[mv.pile] -= mv.take;
    sfx('take');
    toast(cfg.i + ' ' + cfg.rival + ' 取走 ' + mv.take + ' 根', '#fca5a5');
    S.turn = 'player'; S.busy = false;
    S.timeLeft = rule.timeLimit || 0;
    if (isZero(S.piles)) {
      if (rule.misere) endMatch(true, '对手取走最后一根');
      else endMatch(false, '对手取走最后一根');
      return;
    }
    renderSide();
  }
  function useHint() {
    if (!S.running || S.turn !== 'player' || S.busy) { YG.bad(); return; }
    var free = S.insight && S.hintUsedThisLevel === 0;
    if (!free && !S.items.hint) { YG.bad(); toast('💡 锦囊不足', '#f87171'); return; }
    if (!free) S.items.hint--;
    if (free) S.hintUsedThisLevel++;
    S.hintUsedThisMatch = true; S.usedHint = true;
    var sol = solve(S.piles, S.rule);
    if (sol.win && sol.moves.length) {
      var m = sol.moves[0];
      S.sel = m.pile;
      toast('💡 必败位提示：第 ' + (m.pile + 1) + ' 堆放 ' + m.take + ' 根', '#f4c95d');
    } else toast('💡 当前已是必败位，静待对手失误', '#f87171');
    sfx('ach'); renderSide();
  }
  function useUndo() {
    if (!S.running || S.turn !== 'player' || !S.history || !S.items.undo) { YG.bad(); return; }
    S.items.undo--;
    S.piles = S.history.piles.slice();
    S.timeLeft = S.history.timeLeft;
    S.history = null;
    toast('↩️ 已撤回上一手', '#86efac'); sfx('click'); renderSide();
  }
  function useTime() {
    if (!S.running || !S.rule.timeLimit || !S.items.time) { YG.bad(); return; }
    S.items.time--; S.timeLeft += 8;
    toast('⏳ 加时 +8s', '#facc15'); sfx('click'); renderSide();
  }
  function clearLevel() {
    var star = 1 + (S.roundLose === 0 ? 1 : 0) + (!S.usedHint ? 1 : 0);
    S.stars[S.level] = Math.max(S.stars[S.level] || 0, star);
    addScore(80 * star); addCoins(25 + S.level * 5);
    if (!S.usedHint) unlockAch('nohint');
    if (S.level >= 12) { unlockAch('boss'); endRun(true); return; }
    banner = { t: '第 ' + S.level + ' 关通过 · ' + '★'.repeat(star), s: '段位晋升：' + rankOf(S.level, S.wins), life: 1.8 };
    var offers = [
      { k: 'hint', n: '💡 提示', p: 30 }, { k: 'undo', n: '↩️ 悔棋', p: 40 }, { k: 'time', n: '⏳ 加时', p: 25 }
    ];
    var box = $('shopList'); box.innerHTML = '';
    offers.forEach(function (o) {
      var line = document.createElement('div'); line.className = 'sg-shop';
      var sp = document.createElement('span'); sp.textContent = o.n + ' · ' + o.p + ' 金';
      var btn = document.createElement('button'); btn.className = 'gbtn'; btn.textContent = '购买';
      btn.disabled = S.coins < o.p;
      btn.onclick = function () { if (S.coins < o.p) return; S.coins -= o.p; S.items[o.k]++; sfx('click'); clearLevel(); };
      line.appendChild(sp); line.appendChild(btn); box.appendChild(line);
    });
    $('shopTitle').textContent = '📜 第 ' + S.level + ' 关通过';
    $('shopMsg').textContent = '局分 ' + S.roundWin + ':' + S.roundLose + '　段位 ' + rankOf(S.level, S.wins) +
      '　持有 ' + S.coins + ' 金币';
    $('shopGo').textContent = '挑战下一位棋魂';
    $('shopOv').classList.remove('hidden');
    S.nextAction = 'advance';
    renderSide();
  }
  function failLevel() {
    var keep = Math.floor(S.coins * .5);
    S.coinBank += keep; writeSave();
    $('shopTitle').textContent = '😔 本关失利';
    $('shopMsg').textContent = '止步第 ' + S.level + ' 关 · ' + LEVELS[S.level - 1].rival +
      '　得分 ' + S.score + '。营地保留 ' + keep + ' 金币。';
    $('shopList').innerHTML = '';
    $('shopGo').textContent = '重赛本关';
    $('shopOv').classList.remove('hidden');
    S.nextAction = 'retry';
    renderSide();
  }
  function closeShop() {
    $('shopOv').classList.add('hidden');
    if (S.nextAction === 'advance') { S.roundWin = 0; S.roundLose = 0; S.roundIdx = 0; S.usedHint = false; startMatch(S.level + 1, 0); }
    else { S.roundWin = 0; S.roundLose = 0; S.roundIdx = 0; S.usedHint = false; startMatch(S.level, 0); }
  }
  function endRun(win) {
    $('shopOv').classList.add('hidden');
    S.coinBank += Math.floor(S.coins * .5); writeSave();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = '👑 棋神加冕！';
    $('ovText').textContent = '你击败了博弈之神，参透了一切规则背后的必败位！ 得分 ' + S.score +
      (isNew ? ' 🎉 新纪录！' : '') + '，最高连胜 ' + S.maxStreak + '。营地保留 ' + Math.floor(S.coins * .5) + ' 金币。';
    $('ovAgain').textContent = '再入道场';
    $('overlay').classList.remove('hidden');
    renderSide();
  }
  function start() {
    var bank = S.coinBank, ach = S.ach, insight = S.insight, stars = S.stars;
    fresh();
    S.coinBank = bank; S.ach = ach; S.insight = insight; S.stars = stars;
    S.running = true; fx = []; banner = null; stamp = null; shake = 0;
    $('overlay').classList.add('hidden'); $('shopOv').classList.add('hidden');
    startMatch(1, 0);
  }
  function renderSide() {
    var cfg = LEVELS[S.level - 1], rule = S.rule;
    $('score').textContent = S.score;
    $('extra').textContent = S.level + ' / ' + S.roundWin + ':' + S.roundLose;
    $('best').textContent = YG.best(BEST_KEY) || '--';
    if (rule) {
      $('uiRule').textContent = rule.name + '：' + S.piles.join(' / ') + ' 根 · 取 1~' + rule.maxTake +
        (rule.banned.length ? '（禁 ' + rule.banned.join(',') + '）' : '') +
        ' · 取最后一根者' + (rule.misere ? '输' : '赢') + (rule.fog ? ' · 迷雾' : '');
    }
    $('uiRival').textContent = cfg.i + ' ' + cfg.rival + '（AI ' + Math.round(cfg.rate * 100) + '% 最优）';
    $('uiScore').textContent = S.roundWin + ' : ' + S.roundLose;
    $('uiRank').textContent = rankOf(S.level, S.wins);
    $('uiTimer').textContent = rule && rule.timeLimit ? Math.max(0, S.timeLeft).toFixed(1) + 's' : '不限';
    $('uiCoin').textContent = S.coins + '（营地 ' + S.coinBank + '）';
    $('uiStreak').textContent = S.streak + '（最高 ' + S.maxStreak + '）';
    // 堆选择按钮
    var pr = $('pileRow'); pr.innerHTML = '';
    if (rule) {
      S.piles.forEach(function (n, i) {
        var b = document.createElement('button');
        b.className = 'pile-btn' + (i === S.sel ? ' sel' : '');
        b.textContent = '第' + (i + 1) + '堆 ' + (rule.fog ? ('~' + Math.max(0, n - 2) + '~' + (n + 2)) : n);
        b.onclick = (function (idx) { return function () { S.sel = idx; sfx('click'); renderSide(); }; })(i);
        pr.appendChild(b);
      });
    }
    var tr = $('takeRow'); tr.innerHTML = '';
    if (rule) {
      for (var t = 1; t <= rule.maxTake; t++) {
        (function (takeN) {
          var b2 = document.createElement('button');
          b2.className = 'take-btn'; b2.textContent = '取 ' + takeN;
          b2.disabled = S.turn !== 'player' || S.busy || rule.banned.indexOf(takeN) >= 0 ||
            !S.piles[S.sel] || takeN > S.piles[S.sel];
          b2.onclick = function () { playerTake(S.sel, takeN); };
          tr.appendChild(b2);
        })(t);
      }
    }
    $('nHint').textContent = '×' + S.items.hint + (S.insight ? '（首免）' : '');
    $('nUndo').textContent = '×' + S.items.undo; $('nTime').textContent = '×' + S.items.time;
    $('itHint').disabled = S.turn !== 'player'; $('itUndo').disabled = !S.items.undo || !S.history;
    $('itTime').disabled = !S.items.time || !rule || !rule.timeLimit;
    var ins = $('upInsight');
    ins.textContent = S.insight ? '已领悟' : '90';
    ins.disabled = S.insight || S.coinBank < 90;
    var h = '';
    for (var i = 1; i <= 12; i++) {
      var cl = 'sg-lv' + (i < S.level ? ' done' : i === S.level ? ' cur' : '') + (i === 12 ? ' boss' : '');
      h += '<div class="' + cl + '">' + (i === 12 ? '👑' : i) + (S.stars[i] ? '★' : '') + '</div>';
    }
    $('lvMap').innerHTML = h;
    $('achBox').innerHTML = ACH.map(function (a) {
      return (S.ach.indexOf(a.k) >= 0 ? '<b>🏅 ' + a.n + '</b>' : '🔒 ' + a.n) + ' · ' + a.d;
    }).join('<br>');
  }
  function draw(now) {
    var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    c.save();
    if (shake > 0) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 26); }
    c.fillStyle = '#07120d'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var cfg = LEVELS[S.level - 1], rule = S.rule;
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif';
    c.fillText('第 ' + S.level + '/12 关 · ' + cfg.i + ' ' + cfg.rival + ' · 第 ' + (S.roundIdx + 1) + ' 局', W / 2, 26);
    if (rule) {
      c.fillStyle = '#f4c95d'; c.font = 'bold 13px sans-serif';
      c.fillText(rule.name + ' · 取 1~' + rule.maxTake + (rule.banned.length ? ' 禁' + rule.banned.join(',') : '') +
        ' · 取最后者' + (rule.misere ? '输' : '赢'), W / 2, 50);
      c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
      c.fillText('局分 ' + S.roundWin + ' : ' + S.roundLose + '　' + (S.turn === 'player' ? '你的回合' : '对手思考中…') +
        (rule.timeLimit ? '　⏱ ' + Math.max(0, S.timeLeft).toFixed(1) + 's' : ''), W / 2, 72);
      var n = S.piles.length;
      var slotW = Math.min(120, (W - 40) / n);
      var startX = (W - slotW * n) / 2;
      for (var i = 0; i < n; i++) {
        var cx = startX + slotW * (i + .5), cnt = S.piles[i];
        c.fillStyle = i === S.sel ? 'rgba(163,230,53,.09)' : 'rgba(255,255,255,.02)';
        c.fillRect(startX + i * slotW + 3, 96, slotW - 6, 340);
        c.strokeStyle = i === S.sel ? 'rgba(163,230,53,.5)' : 'rgba(74,222,128,.18)';
        c.lineWidth = i === S.sel ? 2 : 1;
        c.strokeRect(startX + i * slotW + 3, 96, slotW - 6, 340);
        var perRow = Math.min(4, Math.max(2, Math.floor(slotW / 22)));
        var sw = Math.min(24, (slotW - 18) / perRow);
        for (var k = 0; k < cnt; k++) {
          var col = k % perRow, row = Math.floor(k / perRow);
          var x = cx - (perRow - 1) * sw / 2 + col * sw;
          var y = 410 - row * 30;
          c.save(); c.translate(x, y); c.rotate((k % 3 - 1) * .06);
          c.fillStyle = '#c9a227'; c.fillRect(-2, -8, 4, 16);
          c.fillStyle = '#e8c95b'; c.beginPath(); c.arc(0, -8, 3, 0, 7); c.fill();
          c.restore();
        }
        c.fillStyle = i === S.sel ? '#a3e635' : '#8fae9e';
        c.font = 'bold 13px sans-serif';
        c.fillText('第 ' + (i + 1) + ' 堆 · ' + (rule.fog ? ('~' + Math.max(0, cnt - 2) + '~' + (cnt + 2)) : cnt), cx, 460);
      }
    }
    for (var f = fx.length - 1; f >= 0; f--) {
      fx[f].life -= dt;
      if (fx[f].life <= 0) { fx.splice(f, 1); continue; }
      c.globalAlpha = Math.min(1, fx[f].life);
      fx[f].y += fx[f].vy * dt; c.fillStyle = fx[f].color; c.font = 'bold 14px sans-serif';
      c.fillText(fx[f].txt, fx[f].x, fx[f].y);
      c.globalAlpha = 1;
    }
    if (banner) {
      banner.life -= dt;
      if (banner.life <= 0) banner = null;
      else {
        c.globalAlpha = Math.min(1, banner.life * 1.6);
        c.fillStyle = 'rgba(5,14,10,.85)'; c.fillRect(W / 2 - 175, H / 2 - 34, 350, 68);
        c.strokeStyle = 'rgba(163,230,53,.45)'; c.strokeRect(W / 2 - 175, H / 2 - 34, 350, 68);
        c.fillStyle = '#a3e635'; c.font = 'bold 19px sans-serif'; c.fillText(banner.t, W / 2, H / 2 - 10);
        c.fillStyle = '#e9f7ef'; c.font = '12px sans-serif'; c.fillText(banner.s, W / 2, H / 2 + 15);
        c.globalAlpha = 1;
      }
    }
    if (stamp) {
      c.globalAlpha = .9; c.strokeStyle = stamp.color; c.lineWidth = 5;
      c.beginPath(); c.arc(W / 2, H / 2, 52, 0, 7); c.stroke();
      c.fillStyle = stamp.color; c.font = 'bold 54px sans-serif';
      c.fillText(stamp.t, W / 2, H / 2 + 4); c.globalAlpha = 1;
    }
    c.restore();
    if (S.running && S.rule && S.rule.timeLimit && S.turn === 'player' && !S.busy && !stamp) {
      S.timeLeft -= dt;
      if (S.timeLeft <= 0) {
        var moves = legalMoves(S.piles, S.rule);
        if (moves.length) {
          var t = moves[0]; toast('⏱ 超时，自动取 ' + t.take + ' 根', '#f87171');
          playerTake(t.pile, t.take);
        }
      }
      if (Math.floor(S.timeLeft * 10) !== Math.floor((S.timeLeft + dt) * 10)) $('uiTimer').textContent = Math.max(0, S.timeLeft).toFixed(1) + 's';
    }
    raf = requestAnimationFrame(draw);
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running || !S.rule) return;
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    if (y < 96 || y > 436) return;
    var n = S.piles.length, slotW = Math.min(120, (W - 40) / n), startX = (W - slotW * n) / 2;
    var idx = Math.floor((x - startX) / slotW);
    if (idx >= 0 && idx < n) { S.sel = idx; sfx('click'); renderSide(); }
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k >= '1' && k <= '5') { playerTake(S.sel, Number(k)); e.preventDefault(); return; }
    if (k === 'q') useHint();
    else if (k === 'w') useUndo();
    else if (k === 'e') useTime();
    else return;
    e.preventDefault();
  });
  $('itHint').onclick = useHint;
  $('itUndo').onclick = useUndo;
  $('itTime').onclick = useTime;
  $('upInsight').onclick = function () {
    if (S.insight || S.coinBank < 90) { YG.bad(); return; }
    S.coinBank -= 90; S.insight = true; writeSave(); sfx('ach'); toast('🧠 顿悟：每关首次提示免费', '#f4c95d'); renderSide();
  };
  $('shopGo').onclick = closeShop;
  $('newBtn').onclick = function () { YG.click(); start(); };
  $('ovAgain').onclick = function () { YG.click(); start(); };

  fresh();
  S.rule = LEVELS[0].rules[0]; S.piles = S.rule.piles.slice();
  renderSide();
  lastT = performance.now(); raf = requestAnimationFrame(draw);
})();
