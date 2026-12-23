(function () {
  'use strict';
  var LAST = 0, COMBO = 0, FROZEN_UNTIL = 0, BASE_SPEED = 5.6;
  var C = {"id": "frost-plum-courtyard-3d", "mode": "first", "ground": "#4b5a68", "playerColor": "#fbcfe8", "size": 20, "start": [0, 15], "speed": 5.6, "jump": true, "goal": 16, "timeLimit": 138, "camDist": 5.8, "camHeight": 3.6, "fogStart": 28, "fogEnd": 92};
    C.build = function (gs) {
    var seed = 11023;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0; FROZEN_UNTIL = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.frozenUntil = 0;
    var props = ["tree", "fence", "lamp", "rock", "table"], cols = ["#be185d", "#e2e8f0", "#f472b6", "#94a3b8", "#fbcfe8"], i, x, z;
    gs.prop('wheel', -10, -10, { s: 1.7, color: '#f472b6' });
    gs.prop('slide', 11, -8, { s: 1.8, color: '#f472b6' });
    for (i = 0; i < 20; i++) {
      var ang = (i / 20) * Math.PI * 2;
      gs.prop(props[i % props.length], Math.cos(ang) * 18.2, Math.sin(ang) * 18.2,
        { s: 0.75 + rnd() * 0.45, color: cols[i % cols.length] });
    }
    for (i = 0; i < 16; i++) {
      x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
      if (Math.hypot(x, z - 15) < 4.2) continue;
      gs.prop(props[i % props.length], x, z, { s: 0.68 + rnd() * 0.56, color: cols[i % cols.length] });
    }
    for (i = 0; i < 3; i++) {
      x = (i - 1) * 9; z = 2 + (i % 2) * 3;
      var p = gs.prop('portal', x, z, { s: 1.05, color: '#f472b6', interact: true, radius: 2.8, name: '定敌信标' });
      p.lastT = -9999;
    }
    for (i = 0; i < 16; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 3.2) { i--; continue; }
      gs.item('star', x, z, { value: 10, color: '#f472b6', kind: '霜梅花瓣' });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
      if (Math.hypot(x, z - 15) < 4.8) { i--; continue; }
      gs.enemy('penguin', x, z, {
        speed: 1.35 + rnd() * 0.85, r: 0.74, kind: 'patrol',
        bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
        color: '#f472b6'
      });
    }
  };

  C.onStart = function (gs) { LAST = 0; COMBO = 0; FROZEN_UNTIL = 0; gs.C.speed = BASE_SPEED; };
  C.onPickup = function (gs, it) {
    var now = performance.now();
    COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
    LAST = now;
    var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
    var bonus = Math.min(COMBO - 1, 5) * 3;
    var pts = (it.value + bonus) * mul;
    gs.addScore(pts);
    gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
  };
  C.onInteract = function (gs, o) {
    var now = performance.now();
    if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
    o.lastT = now;
    FROZEN_UNTIL = now + 6000; gs.enemies.forEach(function (e) { e.frozen = true; }); gs.addScore(20); gs.showMsg('❄️ ' + o.name + ' 激活 +20，6 秒定住敌人');
  };
  C.update = function (gs, dt) {
    var now = performance.now();
    if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = BASE_SPEED; }
    if (FROZEN_UNTIL && now > FROZEN_UNTIL) { FROZEN_UNTIL = 0; gs.enemies.forEach(function (e) { e.frozen = false; }); }
  };
  C.extraText = function (gs) {
    var now = performance.now();
    var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' : ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' : ((FROZEN_UNTIL && now > FROZEN_UNTIL) ? '' : (FROZEN_UNTIL ? ' · 定敌' : '')));
    return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + ' · 定敌 · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
