(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0;
  var C = {
    id: "sakura-shell-shore-3d",
    mode: "first",
    ground: "#4a3a44",
    playerColor: "#a3e635",
    size: 20,
    start: [0, 14],
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 155,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 90,
    build: function (gs) {
      var seed = 51017;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0;
      var i, x, z;
      for (i = 0; i < 8; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("water", x, z, { s: 0.7 + rnd() * 0.6, color: "#4fd1c5" });
      }
      for (i = 0; i < 10; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("tree", x, z, { s: 0.7 + rnd() * 0.6, color: "#c08aa8" });
      }
      for (i = 0; i < 12; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("sign", x, z, { s: 0.7 + rnd() * 0.6, color: "#f9a8d4" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: '#a3e635', interact: true, radius: 2.8, name: '能量灯塔' });
        p.lastT = -9999;
      }
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("coin", x, z, { value: 10, color: "#f9a8d4" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("jelly", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#c084fc"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; gs.C.speed = 5.5; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到敌人 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (DOUBLE && now < DOUBLE) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      gs.addScore((it.value + bonus) * mul);
      gs.showMsg('拾得目标 +' + ((it.value + bonus) * mul) + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能量灯塔充能中…'); return; }
      o.lastT = now;
      gs.enemies.forEach(function (e) { if (Math.hypot(e.x - o.x, e.z - o.z) < 10) e.frozen = true; });
      gs.frozenUntil = now + 4200;
      gs.addScore(20);
      gs.showMsg('⚡ 灯塔激活 +20，定住附近敌人');
    },
    update: function (gs) {
      var now = performance.now();
      if (gs.frozenUntil && now > gs.frozenUntil) {
        gs.enemies.forEach(function (e) { e.frozen = false; });
        gs.frozenUntil = 0;
      }
      if (BOOST && now > BOOST) { BOOST = 0; gs.C.speed = 5.5; }
    },
    extraText: function (gs) {
      return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + mechX() + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  function mechX() { return " · 定敌"; }
  new M3D.Runner(C);
})();
