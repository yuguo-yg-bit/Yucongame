(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0, CHARGE = 0;
  var C = {
    id: "sporewood-glade-3d",
    mode: "third",
    ground: "#234132",
    playerColor: "#a3e635",
    size: 20,
    start: [0, 14],
    speed: 5.6,
    jump: true,
    goal: 18,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 41010;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0;
      var i, x, z;
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("water", x, z, { w: 3 + rnd() * 3, d: 3 + rnd() * 3, color: "#4ade80" });
      }
      for (i = 0; i < 30; i++) {
        x = (rnd() * 2 - 1) * 18.5; z = (rnd() * 2 - 1) * 18.5;
        if (Math.hypot(x, z - 14) < 3.6) continue;
        gs.prop("mushroom", x, z, { s: 0.75 + rnd() * 0.65, color: "#f87171" });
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
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("mushroom", x, z, { value: 10, color: "#f472b6" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("jelly", x, z, {
          speed: 1.5 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#a78bfa"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0; gs.C.speed = 5.6; },
    onHit: function (gs) { COMBO = 0; CHARGE = 0; gs.addScore(-8); gs.showMsg('碰到林间水母 −8，连击中断'); },
    onPickup: function (gs, it) {
      CHARGE = Math.min(CHARGE + 1, 5);
      var gain = it.value + CHARGE * 2;
      gs.addScore(gain);
      gs.showMsg('拾得灵菇 +' + gain + ' · 脉冲充能 ' + CHARGE + '/5');
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('脉冲装置冷却中…'); return; }
      var power = CHARGE;
      o.lastT = now; CHARGE = 0;
      var n = 0;
      gs.enemies.forEach(function (e) {
        if (Math.hypot(e.x - o.x, e.z - o.z) < 11) { e.x = -o.x; e.z = -o.z; e.frozen = true; n++; }
      });
      gs.frozenUntil = now + 3500;
      gs.timeLeft = Math.min(C.timeLimit, gs.timeLeft + 8);
      var gain = 12 + power * 4;
      gs.addScore(gain);
      gs.showMsg('⚡ 能量脉冲（充能 ' + power + '/5）！震退 ' + n + ' 个林间水母，+' + gain + '，时间 +8s');
    },
    update: function (gs) {
      if (gs.frozenUntil && performance.now() > gs.frozenUntil) {
        gs.enemies.forEach(function (e) { e.frozen = false; });
        gs.frozenUntil = 0;
      }
    },
    extraText: function (gs) {
      return gs.collected + '/18 · 脉冲 ' + CHARGE + '/5 · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
