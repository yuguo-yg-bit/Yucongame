(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BASE_SPEED = 5.7;
  var C = {"id": "kestrel-cliff-outpost-3d", "mode": "first", "ground": "#6b5b4b", "playerColor": "#fb923c", "size": 20, "start": [0, 15], "speed": 5.7, "jump": true, "goal": 15, "timeLimit": 140, "camDist": 5.8, "camHeight": 3.6, "fogStart": 28, "fogEnd": 92};
  C.build = function (gs) {
    var seed = 7111;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.frozenUntil = 0;
    var props = ["rock", "flag", "crate", "fence", "lamp"], cols = ["#78716c", "#ea580c", "#a1663a", "#8b6b43", "#f4c95d"], i, x, z;
    // 主题地标
    gs.prop('flag', -10, -10, { s: 2.4, color: '#c2410c' });
    gs.prop('flag', 11, -8, { s: 1.9, color: '#c2410c' });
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
      var p = gs.prop('portal', x, z, { s: 1.05, color: '#c2410c', interact: true, radius: 2.8, name: '隼哨信标' });
      p.lastT = -9999;
    }
    for (i = 0; i < 15; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 3.2) { i--; continue; }
      gs.item('coin', x, z, { value: 10, color: '#c2410c', kind: '崖哨徽章' });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
      if (Math.hypot(x, z - 15) < 4.8) { i--; continue; }
      gs.enemy('robot', x, z, {
        speed: 1.35 + rnd() * 0.85, r: 0.74, kind: '崖哨机甲',
        bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
        color: '#9a3412'
      });
    }
  };
  C.onStart = function (gs) { LAST = 0; COMBO = 0; gs.C.speed = BASE_SPEED; };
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
    gs.enemies.forEach(function (e) {
        var d = Math.hypot(e.x - o.x, e.z - o.z);
        if (d < 11) { e.frozen = true; }
      });
      gs.frozenUntil = now + 3600;
      gs.addScore(20); gs.showMsg('❄ ' + o.name + ' 激活 +20，附近敌人被定住');
  };
  C.update = function (gs, dt) {
    var now = performance.now();
    if (gs.frozenUntil && now > gs.frozenUntil) { gs.enemies.forEach(function (e) { e.frozen = false; }); gs.frozenUntil = 0; }
  };
  C.extraText = function (gs) {
    var now = performance.now();
    var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' : ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' : ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : ''));
    return gs.collected + '/15 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
