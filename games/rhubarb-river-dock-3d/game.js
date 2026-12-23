(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BASE_SPEED = 5.4;
  var C = {"id": "rhubarb-river-dock-3d", "mode": "third", "ground": "#4f6a60", "playerColor": "#fb7185", "size": 20, "start": [0, 15], "speed": 5.4, "jump": true, "goal": 16, "timeLimit": 145, "camDist": 5.8, "camHeight": 3.6, "fogStart": 28, "fogEnd": 92};
  C.build = function (gs) {
    var seed = 7118;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.frozenUntil = 0;
    var props = ["barrel", "crate", "water", "sign", "lamp"], cols = ["#a1663a", "#8b6b43", "#22d3ee", "#fb7185", "#f4c95d"], i, x, z;
    // 主题地标
    gs.prop('sign', -10, -10, { s: 2.4, color: '#e11d48' });
    gs.prop('sign', 11, -8, { s: 1.9, color: '#e11d48' });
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
      var p = gs.prop('portal', x, z, { s: 1.05, color: '#e11d48', interact: true, radius: 2.8, name: '埠头信标' });
      p.lastT = -9999;
    }
    for (i = 0; i < 16; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 3.2) { i--; continue; }
      gs.item('chest', x, z, { value: 10, color: '#e11d48', kind: '河埠货匣' });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
      if (Math.hypot(x, z - 15) < 4.8) { i--; continue; }
      gs.enemy('jelly', x, z, {
        speed: 1.35 + rnd() * 0.85, r: 0.74, kind: '河埠水母',
        bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
        color: '#be123c'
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
    return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
