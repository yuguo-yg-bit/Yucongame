(function () {
  'use strict';
  var ID = 'color-order';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;

  /* ============ 色板（6 色 + 2 组伪装相似色） ============ */
  var COL = [
    { c: '#f87171', n: '赤' }, { c: '#fb923c', n: '橙' }, { c: '#facc15', n: '黄' },
    { c: '#4ade80', n: '绿' }, { c: '#38bdf8', n: '蓝' }, { c: '#c084fc', n: '紫' }
  ];
  var CHAPTERS = ['初识回廊', '残影回廊', '加速回廊', '万象回廊'];
  var BOSS_NAME = { 5: '守望者·微光', 10: '守望者·棱镜', 15: '守望者·疾光', 20: '守望者·万象' };
  var ACH = [
    { k: 'first', n: '初次刻印', d: '完成第一个回廊' },
    { k: 'star10', n: '精准者', d: '累计 10 颗星' },
    { k: 'star30', n: '光谱大师', d: '累计 30 颗星' },
    { k: 'streak5', n: '过目不忘', d: '连击达到 5' },
    { k: 'boss1', n: '破影者', d: '击破第一个守望者' },
    { k: 'boss4', n: '守望终结', d: '击破全部 4 个守望者' },
    { k: 'notool', n: '徒手刻印', d: '不用道具全对一个 BOSS' },
    { k: 'clear20', n: '光谱之主', d: '通关全部 20 关' }
  ];
  var TOOLS = [
    { k: 'freeze', n: '定格符', e: '❄️', cost: 20, d: '展示时间延长' },
    { k: 'remove', n: '剔除符', e: '✂️', cost: 25, d: '减少一个候选色' },
    { k: 'replay', n: '复看符', e: '🔁', cost: 30, d: '重播本关序列' }
  ];

  /* ============ 关卡配置 ============ */
  function levelCfg(n) {
    var len = 2 + Math.ceil(n * 0.45);
    var showT = Math.max(0.34, 0.72 - (n - 1) * 0.02);
    var ghost = n >= 6, mirror = n >= 16, speed = n >= 11, disguise = n >= 8;
    var boss = (n === 5 || n === 10 || n === 15 || n === 20);
    if (boss) len += 1;
    return { n: n, len: len, showT: showT, ghost: ghost, mirror: mirror, speed: speed,
      disguise: disguise, boss: boss, chapter: Math.floor((n - 1) / 5) + 1 };
  }
  function totalScore() { return G.totalStars * 100 + (G.level - 1) * 50 + G.maxStreak * 20; }
  function reportScore() { YG.best(ID, Math.max(0, totalScore())); }
  function unlockAch(k) {
    if (G.ach[k]) return; G.ach[k] = 1;
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    toast('🏆 ' + (a ? a.n : k)); YG.good();
  }
  function toast(t) { var el = $('lvmsg'); if (el) el.textContent = t; }

  /* ============ 状态 ============ */
  var G = null;
  function fresh() {
    return { level: 1, totalStars: 0, stardust: 40, streak: 0, maxStreak: 0,
      tools: { freeze: 1, remove: 0, replay: 0 }, ach: {}, bossKilled: 0,
      screen: 'menu', cfg: null, seq: [], input: 0, mistakes: 0, maxMistakes: 3,
      phase: 'idle', flash: -1, ghostFlash: -1, showIdx: 0, timer: 0, usedTool: false,
      removed: -1, mirrorView: false, particles: [], pulse: 0 };
  }

  /* ============ 关卡流程 ============ */
  function buildLevel() {
    var cfg = levelCfg(G.level);
    G.cfg = cfg; G.input = 0; G.mistakes = 0; G.usedTool = false;
    G.removed = -1; G.mirrorView = false; G.phase = 'show'; G.showIdx = -1; G.timer = 0.6;
    G.seq = [];
    for (var i = 0; i < cfg.len; i++) G.seq.push(Math.floor(Math.random() * COL.length));
    G.seqPreview = G.seq.slice(); // 供调试/复看
    draw();
  }
  function beginShow(replay) {
    G.phase = 'show'; G.showIdx = -1; G.timer = replay ? 0.3 : 0.5;
    draw(); updateHUD();
  }
  function tapColor(idx) {
    if (G.screen !== 'play' || G.phase !== 'input') return;
    if (idx === G.removed) { toast('✂️ 该色已被剔除'); return; }
    var target = G.seq[G.input];
    // 镜像关卡：复现时左右镜像，展示正常
    var effective = (G.cfg.mirror && G.mirrorView) ? (COL.length - 1 - idx) : idx;
    if (effective === target) {
      burst(idx, true); G.input++; YG.note(idx);
      if (G.input >= G.seq.length) { winLevel(); return; }
    } else {
      G.mistakes++; burst(idx, false); YG.bad();
      if (G.mistakes >= G.maxMistakes) { loseLevel(); return; }
      toast('✗ 失误 ' + G.mistakes + '/' + G.maxMistakes + '，继续');
    }
    draw(); updateHUD();
  }
  function winLevel() {
    var stars = G.mistakes === 0 ? 3 : G.mistakes === 1 ? 2 : 1;
    var mult = 1 + Math.floor(G.streak / 3) * 0.5;
    var reward = Math.round((stars === 3 ? 30 : stars === 2 ? 20 : 10) * Math.min(3, mult));
    if (G.cfg.boss) reward *= 2;
    G.totalStars += stars; G.stardust += reward;
    G.streak++; if (G.streak > G.maxStreak) G.maxStreak = G.streak;
    if (G.streak >= 5) unlockAch('streak5');
    if (!G.ach.first) unlockAch('first');
    if (G.totalStars >= 10) unlockAch('star10');
    if (G.totalStars >= 30) unlockAch('star30');
    if (!G.usedTool && G.cfg.boss) unlockAch('notool');
    if (G.cfg.boss) { G.bossKilled++; if (G.bossKilled >= 4) unlockAch('boss4'); else unlockAch('boss1'); }
    reportScore(); updateHUD(); YG.good();
    G.screen = 'result';
    var title = G.cfg.boss ? '🌟 ' + BOSS_NAME[G.level] + ' 击破！' : '✨ 刻印完成';
    showOverlay(title, '第 ' + G.level + ' 关 · 序列 ' + G.seq.length + ' · ' + '★'.repeat(stars) +
      ' · 连击 ×' + Math.min(3, mult).toFixed(1) + '　光尘 +' + reward,
      G.level >= 20 ? '查看结算' : '进入第 ' + (G.level + 1) + ' 关', 'next');
  }
  function loseLevel() {
    reportScore(); YG.bad();
    G.screen = 'fail';
    showOverlay('💥 回廊崩塌', '第 ' + G.level + ' 关失误 ' + G.maxMistakes + ' 次，光谱溃散。花光尘续机会或重开本关。', '重开本关', 'retry');
  }
  function useTool(k) {
    if (G.screen !== 'play' || G.tools[k] <= 0) return;
    if (k === 'replay' && G.phase !== 'input') return;
    G.tools[k]--; G.usedTool = true;
    if (k === 'freeze') { G.freezeUsed = true; toast('❄️ 展示变慢'); }
    if (k === 'remove') {
      var wrongs = [];
      for (var i = 0; i < COL.length; i++) if (i !== G.seq[G.input] && i !== G.removed) wrongs.push(i);
      if (wrongs.length) { G.removed = wrongs[Math.floor(Math.random() * wrongs.length)]; toast('✂️ 已剔除一个干扰色'); }
    }
    if (k === 'replay') { beginShow(true); toast('🔁 重播刻印'); }
    YG.click(); updateHUD(); draw();
  }
  function burst(idx, good) {
    var x = colorXY(idx).x + colorXY(idx).s / 2, y = colorXY(idx).y + colorXY(idx).s / 2;
    for (var i = 0; i < 10; i++) {
      var a = Math.random() * 6.28, sp = 40 + Math.random() * 140;
      G.particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.4 + Math.random() * 0.4, col: good ? '#a3e635' : '#ef4444' });
    }
  }

  /* ============ 绘制 ============ */
  function colorXY(i) {
    var s = 118, gap = 22, cols = 3, ox = (W - (cols * s + (cols - 1) * gap)) / 2, oy = 96;
    return { s: s, gap: gap, cols: cols, ox: ox, oy: oy, x: ox + (i % cols) * (s + gap), y: oy + Math.floor(i / cols) * (s + gap) };
  }
  var raf = 0, last = 0;
  function draw() {
    c.fillStyle = G.cfg && G.cfg.boss ? '#180a1e' : '#0a1018'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#8fa5b5'; c.font = '14px sans-serif';
    if (G.cfg) c.fillText('第 ' + G.level + ' 关 · ' + (G.cfg.boss ? BOSS_NAME[G.level] : CHAPTERS[G.cfg.chapter - 1]) +
      '　序列 ' + G.seq.length + ' · 失误 ' + G.mistakes + '/' + G.maxMistakes, W / 2, 34);
    if (G.cfg && G.cfg.boss) {
      G.pulse += 0.05;
      c.fillStyle = 'rgba(192,132,252,' + (0.06 + Math.sin(G.pulse) * 0.05) + ')'; c.fillRect(0, 0, W, H);
    }
    for (var i = 0; i < COL.length; i++) {
      var p = colorXY(i), lit = (G.phase === 'show' && G.showIdx >= 0 && seqAtShow(G.showIdx) === i);
      var isGhost = (G.phase === 'show' && G.ghostFlash === i);
      var removed = (i === G.removed);
      c.save();
      c.globalAlpha = removed ? 0.12 : lit ? 1 : 0.32;
      c.fillStyle = COL[i].c;
      var sc = lit ? 1.06 : 1;
      c.translate(p.x + p.s / 2, p.y + p.s / 2); c.scale(sc, sc); c.translate(-p.s / 2, -p.s / 2);
      c.fillRect(0, 0, p.s, p.s);
      c.globalAlpha = 1;
      c.strokeStyle = lit ? '#fff' : 'rgba(255,255,255,.25)'; c.lineWidth = lit ? 4 : 2; c.strokeRect(0, 0, p.s, p.s);
      c.fillStyle = 'rgba(255,255,255,.85)'; c.font = 'bold 15px sans-serif'; c.fillText(COL[i].n, p.s / 2, p.s / 2);
      if (isGhost) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.setLineDash([6, 4]); c.strokeRect(-3, -3, p.s + 6, p.s + 6); c.setLineDash([]); }
      if (removed) { c.fillStyle = 'rgba(239,68,68,.9)'; c.font = '30px sans-serif'; c.fillText('✕', p.s / 2, p.s / 2); }
      c.restore();
    }
    for (i = G.particles.length - 1; i >= 0; i--) {
      var pt = G.particles[i]; c.globalAlpha = Math.max(0, pt.life); c.fillStyle = pt.col;
      c.beginPath(); c.arc(pt.x, pt.y, 3, 0, 6.29); c.fill();
    }
    c.globalAlpha = 1;
    c.fillStyle = '#c084fc'; c.font = '13px sans-serif';
    var tip = G.phase === 'show' ? '👁️ 记住刻印顺序…' : G.phase === 'input' ? '👉 按顺序点出来！' : '';
    if (G.cfg && G.cfg.mirror && G.phase === 'input') tip += '　🪞 镜像：点左右相反的位置';
    c.fillText(tip, W / 2, H - 18);
  }
  function seqAtShow(idx) { return G.seq[idx]; }

  function tick(now) {
    if (G.screen !== 'play') return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    for (var i = G.particles.length - 1; i >= 0; i--) {
      var pt = G.particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
      if (pt.life <= 0) G.particles.splice(i, 1);
    }
    if (G.phase === 'show') {
      G.timer -= dt;
      if (G.timer <= 0) {
        if (G.showIdx < 0) { G.showIdx = 0; G.flash = G.seq[0]; }
        else {
          G.showIdx++;
          if (G.showIdx >= G.seq.length) {
            G.phase = 'input'; G.flash = -1; G.ghostFlash = -1;
            draw(); updateHUD();
          } else {
            G.flash = G.seq[G.showIdx];
            YG.note(G.seq[G.showIdx]);
          }
        }
        // 残影干扰：随机闪一个错误色
        if (G.cfg.ghost && Math.random() < 0.4) {
          var wrong = Math.floor(Math.random() * COL.length);
          G.ghostFlash = wrong;
          (function (w) { setTimeout(function () { if (G.screen === 'play' && G.ghostFlash === w) { G.ghostFlash = -1; draw(); } }, 200); })(wrong);
        }
        var base = G.cfg.showT * (G.freezeUsed ? 1.8 : 1) * (G.cfg.speed ? 0.85 : 1);
        G.timer = base;
      }
      draw();
    }
    raf = requestAnimationFrame(tick);
  }
  function updateHUD() {
    var e;
    if ((e = $('score'))) e.textContent = totalScore();
    if ((e = $('best'))) e.textContent = YG.best(ID) || '--';
    if ((e = $('extra'))) e.textContent = '第 ' + G.level + '/20 关';
    if ((e = $('hudstars'))) e.textContent = '★' + G.totalStars;
    if ((e = $('hudstreak'))) e.textContent = '连击 ×' + (1 + Math.floor(G.streak / 3) * 0.5).toFixed(1);
    ['freeze', 'remove', 'replay'].forEach(function (k) {
      var el = $('tool-' + k); if (el) el.textContent = TOOLS.filter(function (t) { return t.k === k; })[0].e + ' ' + TOOLS.filter(function (t) { return t.k === k; })[0].n + ' ×' + G.tools[k];
    });
  }
  function showOverlay(title, text, btn, mode) {
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    $('ovAgain').textContent = btn; overlayMode = mode || 'restart';
    $('overlay').classList.remove('hidden');
  }

  /* ============ 输入 ============ */
  function pointerIdx(e) {
    var rct = cv.getBoundingClientRect(), px = (e.clientX - rct.left) * (W / rct.width), py = (e.clientY - rct.top) * (H / rct.height);
    for (var i = 0; i < COL.length; i++) {
      var p = colorXY(i);
      if (px >= p.x && px <= p.x + p.s && py >= p.y && py <= p.y + p.s) return i;
    }
    return -1;
  }
  cv.addEventListener('pointerdown', function (e) {
    if (G.screen !== 'play' || G.phase !== 'input') return;
    var idx = pointerIdx(e); if (idx >= 0) { tapColor(idx); e.preventDefault(); }
  });
  window.addEventListener('keydown', function (e) {
    var n = parseInt(e.key, 10);
    if (G.screen === 'play' && G.phase === 'input' && n >= 1 && n <= 6) tapColor(n - 1);
    else if (e.key.toLowerCase() === 'r') useTool('replay');
  });

  /* ============ 商店 ============ */
  function renderShop() {
    var box = $('toolshop'); if (!box) return;
    box.innerHTML = TOOLS.map(function (t) {
      return '<button class="act" data-buy="' + t.k + '" ' + (G.stardust < t.cost ? 'disabled' : '') + '>' + t.e + ' ' + t.n + ' ✦' + t.cost + '</button>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('[data-buy]'), function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-buy'), t = TOOLS.filter(function (x) { return x.k === k; })[0];
        if (G.stardust < t.cost) return;
        G.stardust -= t.cost; G.tools[k]++; YG.good(); updateHUD(); renderShop();
      };
    });
  }

  /* ============ 生命周期 ============ */
  var overlayMode = 'restart';
  function stopLoop() { cancelAnimationFrame(raf); }
  function startGame() {
    stopLoop(); G = fresh();
    $('overlay').classList.add('hidden');
    G.screen = 'play';
    buildLevel(); beginShow(false); updateHUD(); renderShop();
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function nextLevel() {
    G.level++;
    if (G.level > 20) { endGame(); return; }
    $('overlay').classList.add('hidden');
    G.screen = 'play'; G.freezeUsed = false;
    buildLevel(); beginShow(false);
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function retryLevel() {
    if (G.stardust >= 15) G.stardust -= 15;
    $('overlay').classList.add('hidden');
    G.screen = 'play'; G.freezeUsed = false;
    buildLevel(); beginShow(false); updateHUD();
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function endGame() {
    stopLoop(); reportScore();
    if (G.level > 20) unlockAch('clear20');
    var title = G.totalStars >= 50 ? '👑 光谱之主' : G.totalStars >= 30 ? '🏅 光谱大师' : '🎓 记忆学徒';
    showOverlay(title, '20 关全部完成！累计 ' + G.totalStars + ' 星 · 最高连击 ' + G.maxStreak +
      ' · 击破守望者 ' + G.bossKilled + ' · 成就 ' + Object.keys(G.ach).length + '/' + ACH.length + ' · 总分 ' + totalScore(), '再来一局', 'restart');
    G.screen = 'end';
  }
  $('newBtn').onclick = function () { YG.click(); startGame(); };
  $('ovAgain').onclick = function () {
    YG.click();
    if (overlayMode === 'next') nextLevel();
    else if (overlayMode === 'retry') retryLevel();
    else startGame();
  };
  $('tool-freeze').onclick = function () { useTool('freeze'); };
  $('tool-remove').onclick = function () { useTool('remove'); };
  $('tool-replay').onclick = function () { useTool('replay'); };

  G = fresh(); G.cfg = levelCfg(1);
  updateHUD(); renderShop(); draw();
})();
