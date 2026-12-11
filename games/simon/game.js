/* 玉国游戏 · 记忆序列：记忆神殿 · 符文回廊
 * 12 关 / 4 章 / 加速·残影·双生符文 / 专注力 / 连击 / 道具 / 遗忘之影 BOSS / 永久成长 */
(function () {
  'use strict';
  var ID = 'simon';
  var $ = function (id) { return document.getElementById(id); };
  var pads = Array.prototype.slice.call(document.querySelectorAll('.simon-pad'));
  var KEY = ID + '_meta';
  var TONE = [392, 494, 587, 698];

  // ---------- 永久存档 ----------
  var meta = (function () {
    var m = { level: 1, stars: {}, up: { focus: 0, slow: 0, slot: 0 }, ach: {}, total: 0, seals: {} };
    try { var p = JSON.parse(localStorage.getItem('yuconfin_' + KEY)); if (p) {
      m.level = p.level || 1; m.stars = p.stars || {}; m.up = p.up || m.up;
      m.ach = p.ach || {}; m.total = p.total || 0; m.seals = p.seals || {};
    } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var CH = ['静默回廊', '疾风回廊', '残影回廊', '双生回廊'];
  var ACH = [
    { k: 'first', n: '入门守殿人', d: '通过第一关' }, { k: 'combo10', n: '过目不忘', d: '连击达到 10' },
    { k: 'perfect', n: '心如止水', d: '满专注完成一关' }, { k: 'boss', n: '驱逐遗忘', d: '击败遗忘之影' },
    { k: 'seals', n: '四印归一', d: '集齐四枚符印' }, { k: 'allstar', n: '守殿大师', d: '累计 36 颗星' }
  ];
  var UP = [
    { k: 'focus', n: '专注+1', ic: '🧠', max: 2, cost: function (l) { return 260 + l * 220; } },
    { k: 'slow', n: '天生慢化', ic: '🐢', max: 2, cost: function (l) { return 320 + l * 240; } },
    { k: 'slot', n: '道具栏+1', ic: '🎒', max: 2, cost: function (l) { return 300 + l * 220; } }
  ];
  var ITEMS = [
    { k: 'preview', n: '预览', ic: '🔍', desc: '重播本关序列' },
    { k: 'slow', n: '慢化', ic: '⏳', desc: '本关闪光减半速' },
    { k: 'ward', n: '护符', ic: '🛡️', desc: '抵消一次点错' }
  ];

  var S = null, accepting = false, playing = false, playTimer = null, toastT = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2300); }
  function starSum() { var n = 0; for (var k in meta.stars) n += meta.stars[k]; return n; }
  function chapterOf(lv) { return Math.min(3, Math.floor((lv - 1) / 3)); }
  function mechOf(lv) { return chapterOf(lv); } // 0基础 1加速 2残影 3双生；12关=BOSS混合

  function cfg() {
    var lv = S.level, c = chapterOf(lv);
    var len = (lv === 12) ? 12 : Math.min(9, 3 + lv);
    var gap = (lv === 12) ? 300 : Math.max(300, 620 - (lv - 1) * 26);
    if (meta.up.slow) gap = Math.round(gap * (1 + meta.up.slow * .12));
    return {
      len: len, gap: gap, focus: 3 + meta.up.focus,
      mech: lv === 12 ? 3 : c, boss: lv === 12,
      itemSlots: 1 + meta.up.slot
    };
  }

  function buildSeq() {
    var c = cfg(), s = [];
    for (var i = 0; i < c.len; i++) s.push(YG.randInt(4));
    if (c.mech === 3 && !c.boss) {
      // 双生回廊：把若干相邻位置标记为"双生"，需要连续点两次相同符文
      S.twins = {};
      for (var j = 1; j < s.length; j += 3) S.twins[j] = s[j]; // 该位实际要点两次 s[j]
    } else S.twins = {};
    S.seq = s; S.step = 0;
    $('progress').textContent = '0/' + seqLen();
  }
  function seqLen() { var n = S.seq.length; for (var k in S.twins) n++; return n; }

  function startLevel(lv) {
    S = { level: lv, focus: 0, maxFocus: 0, combo: 0, maxCombo: 0, err: 0, items: {}, usedWard: 0, slowOn: false, bossPhase: 0 };
    var c = cfg();
    S.focus = c.focus; S.maxFocus = c.focus;
    S.items = { preview: 1, slow: 1, ward: 1 };
    if (c.itemSlots >= 2) S.items.preview = 2;
    if (c.itemSlots >= 3) S.items.slow = 2;
    playing = true; accepting = false;
    $('overlay').classList.add('hidden'); $('garage').classList.add('hidden');
    $('hud').classList.remove('hidden'); $('itembar').classList.remove('hidden');
    buildSeq(); updateHud(); updateItems();
    toast('💡 第 ' + lv + ' 关 · ' + (c.boss ? '终章 · 遗忘之影' : CH[chapterOf(lv)]));
    setTimeout(playSeq, 600);
  }

  function lit(i, dur) {
    pads[i].classList.add('lit');
    YG.tone(TONE[i], .2, 'sine', .09);
    setTimeout(function () { pads[i].classList.remove('lit'); }, dur || 240);
  }
  function afterimage(i, gap) {
    // 残影：在真符文亮起前后闪一个干扰色
    var fake = (i + 1 + YG.randInt(3)) % 4;
    pads[fake].classList.add('ghost');
    setTimeout(function () { pads[fake].classList.remove('ghost'); }, Math.max(120, gap * .5));
  }

  function playSeq() {
    accepting = false;
    var c = cfg(), s = S.seq, k = 0, phaseGap = c.gap;
    if (S.bossPhase) phaseGap = Math.max(240, c.gap - S.bossPhase * 30);
    clearInterval(playTimer);
    playTimer = setInterval(function () {
      if (k >= s.length) {
        clearInterval(playTimer);
        setTimeout(function () { accepting = true; toast('轮到你了！按顺序复现'); }, 260);
        return;
      }
      var v = s[k];
      if (c.mech === 2 || (c.boss && S.bossPhase >= 1)) afterimage(v, phaseGap); // 残影干扰
      lit(v, Math.max(120, phaseGap * .7));
      if (S.twins[k]) setTimeout(function () { lit(v, Math.max(120, phaseGap * .7)); }, phaseGap * .45); // 双生
      if (c.mech === 1 && !S.boss) phaseGap = Math.max(240, phaseGap * .93); // 加速
      k++;
    }, Math.max(200, phaseGap * (S.slowOn ? 1.7 : 1)));
  }

  function expectedSteps() {
    var arr = [];
    for (var i = 0; i < S.seq.length; i++) { arr.push(S.seq[i]); if (S.twins[i]) arr.push(S.seq[i]); }
    return arr;
  }

  function tap(i) {
    if (!accepting || !playing) return;
    lit(i, 180);
    var exp = expectedSteps();
    if (exp[S.step] === i) {
      S.step++; S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      if (S.combo >= 10) ach('combo10');
      $('progress').textContent = S.step + '/' + exp.length;
      updateHud();
      if (S.step >= exp.length) {
        accepting = false; YG.good();
        if (cfg().boss && S.bossPhase < 2) {
          S.bossPhase++; S.step = 0; S.focus = Math.max(2, S.focus);
          toast('👁 遗忘之影变形！第 ' + (S.bossPhase + 1) + ' 阶段');
          $('progress').textContent = '0/' + exp.length;
          setTimeout(playSeq, 900);
        } else {
          setTimeout(winLevel, 500);
        }
      }
    } else {
      // 点错：护符抵消，否则扣专注
      if (S.items.ward > 0 && !S.usedWard) {
        S.usedWard++; S.items.ward--; updateItems();
        toast('🛡️ 护符抵消了一次失误'); YG.tone(300, .12, 'square', .05);
      } else {
        S.focus--; S.err++; S.combo = 0; YG.bad(); updateHud();
        if (S.focus <= 0) { failLevel(); return; }
        toast('记错了！专注 −1，剩 ' + S.focus);
        accepting = false;
        setTimeout(function () { S.step = 0; $('progress').textContent = '0/' + expectedSteps().length; playSeq(); }, 800);
      }
    }
  }

  function winLevel() {
    playing = false;
    var stars = 1;
    if (S.err === 0 && S.focus === S.maxFocus) stars = 3;
    else if (S.err <= 1) stars = 2;
    meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
    if (S.level >= meta.level && S.level < 12) meta.level = S.level + 1;
    if (S.level === 12) meta.level = 12;
    meta.seals[chapterOf(S.level)] = 1;
    var reward = 40 + S.level * 10 + stars * 20;
    meta.total += reward; save();
    if (S.level === 1) ach('first');
    if (S.err === 0) ach('perfect');
    if (S.level === 12) ach('boss');
    if (starSum() >= 36) ach('allstar');
    var allSeal = true; for (var q = 0; q < 4; q++) if (!meta.seals[q]) allSeal = false;
    if (allSeal) ach('seals');
    var score = starSum() * 100 + Math.min(12, meta.level) * 10;
    var isNew = YG.best(ID, score);
    showOverlay(stars === 3 ? '🌟 完美记忆' : '🎉 通过',
      '第 ' + S.level + ' 关完成　' + '★'.repeat(stars) + '☆'.repeat(3 - stars) +
      '<br><small>最高连击 ' + S.maxCombo + ' · 失误 ' + S.err + ' · 金币 +' + reward + (isNew ? '<br>🎉 刷新最佳！' : '') + '</small>',
      S.level < 12 ? '下一关' : '再玩一次',
      function () { if (S.level < 12) startLevel(S.level + 1); else openGarage(); },
      '返回神殿', openGarage);
    YG.good();
  }
  function failLevel() {
    playing = false; accepting = false; clearInterval(playTimer);
    meta.total += Math.round((10 + S.level * 4) * .5); save();
    YG.bad();
    showOverlay('💥 专注耗尽', '在第 ' + S.level + ' 关迷失了方向。<br><small>最高连击 ' + S.maxCombo + ' · 已保留部分金币</small>',
      '重试本关', function () { startLevel(S.level); }, '返回神殿', openGarage);
  }

  function updateHud() {
    $('focus').textContent = '🧠' + Math.max(0, S.focus) + '/' + S.maxFocus;
    $('combo').textContent = 'x' + (1 + Math.min(2, Math.floor(S.combo / 5)));
    $('best').textContent = YG.best(ID) || '--';
  }
  function updateItems() {
    $('itembar').innerHTML = ITEMS.map(function (it) {
      return '<button data-k="' + it.k + '"' + (!S.items[it.k] ? ' disabled' : '') + ' title="' + it.desc + '">' + it.ic + ' ' + it.n + ' ×' + S.items[it.k] + '</button>';
    }).join('');
  }
  function use(k) {
    if (!playing || !S.items[k]) return;
    if (k === 'preview') { S.items[k]--; updateItems(); toast('🔍 重播序列'); setTimeout(playSeq, 200); }
    else if (k === 'slow') { S.items[k]--; S.slowOn = true; updateItems(); toast('⏳ 本关闪光减速'); }
    else if (k === 'ward') { toast('🛡️ 护符已自动待命'); return; }
    YG.click();
  }

  function showOverlay(title, html, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }

  function openGarage() {
    playing = false; accepting = false; clearInterval(playTimer);
    $('garage').classList.remove('hidden'); $('hud').classList.add('hidden'); $('itembar').classList.add('hidden');
    var lv = Math.min(12, meta.level);
    $('lvInfo').innerHTML = '第 <b>' + lv + '</b> / 12 关 · ' + (lv === 12 ? '👁 终章：遗忘之影' : CH[chapterOf(lv)]) +
      '<br><small>累计星数 ' + starSum() + '/36 · 金币 ¥' + meta.total + '</small>' +
      '<br><small>符印：' + [0, 1, 2, 3].map(function (q) { return meta.seals[q] ? '🔹' : '🔸'; }).join(' ') + '</small>';
    $('upList').innerHTML = UP.map(function (u) {
      var l = meta.up[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' Lv' + l +
        '<small>' + (l >= u.max ? '满级' : '¥' + c) + '</small></button>';
    }).join('');
    $('lvMap').innerHTML = levelMap();
  }
  function levelMap() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (meta.stars[i] ? 'on' : i === meta.level ? 'now' : '') + '">' + (meta.stars[i] || i) + '</span>'; return s; }
  function buy(k) {
    var u = UP.filter(function (x) { return x.k === k; })[0], l = meta.up[k], c = u.cost(l);
    if (l >= u.max) return;
    if (meta.total < c) { toast('金币不足，需要 ¥' + c); YG.bad(); return; }
    meta.total -= c; meta.up[k]++; save(); YG.good(); toast(u.n + ' 升到 Lv' + meta.up[k]); openGarage();
  }

  pads.forEach(function (p, i) { p.addEventListener('pointerdown', function () { tap(i); }); });
  $('itembar').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) use(b.getAttribute('data-k')); });
  $('upList').addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) buy(b.getAttribute('data-u')); });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(Math.min(12, meta.level)); });
  $('newBtn').addEventListener('click', function () {
    YG.click();
    meta.level = 1; meta.stars = {}; meta.total = 0; meta.ach = {}; meta.seals = {};
    meta.up = { focus: 0, slow: 0, slot: 0 }; save(); openGarage();
    showOverlay('💡 记忆神殿', '记住符文点亮顺序并复现。四座回廊各有脾性：疾风加速、残影干扰、双生成对。' +
      '<br>每关 3 点专注，连击涨倍率，预览/慢化/护符助你通关。金币永久强化。' +
      '<br>终章迎战遗忘之影三阶段变形。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
  });

  $('best').textContent = YG.best(ID) || '--';
  S = { level: 1, focus: 3, maxFocus: 3, combo: 0, seq: [], twins: {}, step: 0, items: {} };
  openGarage();
  showOverlay('💡 记忆神殿', '记住符文点亮顺序并复现。四座回廊各有脾性：疾风加速、残影干扰、双生成对。' +
    '<br>每关 3 点专注，连击涨倍率，预览/慢化/护符助你通关。金币永久强化。' +
    '<br>终章迎战遗忘之影三阶段变形。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
