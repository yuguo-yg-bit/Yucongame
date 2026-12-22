(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0, CHARGE = 0;
  var C = {
    id: "snowmobile-run-3d",
    mode: "third",
    ground: "#cfe4ea",
    playerColor: "#a3e635",
    size: 20,
    start: [0, 14],
    speed: 5.6,
    jump: true,
    goal: 20,
    timeLimit: 160,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 41004;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0;
      var i, x, z;
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("water", x, z, { w: 3 + rnd() * 3, d: 3 + rnd() * 3, color: "#93c5fd" });
      }
      for (i = 0; i < 30; i++) {
        x = (rnd() * 2 - 1) * 18.5; z = (rnd() * 2 - 1) * 18.5;
        if (Math.hypot(x, z - 14) < 3.6) continue;
        gs.prop("pine", x, z, { s: 0.75 + rnd() * 0.65, color: "#e0f2fe" });
      }
      for (i = 0; i < 5; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x, z - 14) < 4.5) continue;
        gs.prop("portal", x, z, { s: 0.9 + rnd() * 0.4, color: "#a5b4fc" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 3 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: '#a3e635', interact: true, radius: 2.7, name: '能量灯塔' });
        p.lastT = -9999;
      }
      for (i = 0; i < 20; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("crystal", x, z, { value: 10, color: "#7dd3fc" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("penguin", x, z, {
          speed: 1.5 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#334155"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0; gs.C.speed = 5.6; },
    onHit: function (gs) { COMBO = 0; CHARGE = 0; gs.addScore(-8); gs.showMsg('碰到雪原企鹅 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      gs.addScore(it.value + bonus);
      gs.showMsg('拾得冰晶 +' + (it.value + bonus) + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能量灯塔充能中…'); return; }
      o.lastT = now;
      var n = 0;
      gs.enemies.forEach(function (e) {
        if (Math.hypot(e.x - o.x, e.z - o.z) < 10) { e.frozen = true; n++; }
      });
      gs.frozenUntil = now + 4500;
      gs.addScore(20);
      gs.showMsg('⚡ 灯塔激活 +20，定住 ' + n + ' 个雪原企鹅');
    },
    update: function (gs) {
      if (gs.frozenUntil && performance.now() > gs.frozenUntil) {
        gs.enemies.forEach(function (e) { e.frozen = false; });
        gs.frozenUntil = 0;
      }
    },
    extraText: function (gs) {
      return gs.collected + '/20 · 连击 x' + Math.max(1, COMBO) + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
