(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0, CHARGE = 0;
  var C = {
    id: "gearwork-spire-3d",
    mode: "first",
    ground: "#363c42",
    playerColor: "#a3e635",
    size: 20,
    start: [0, 14],
    speed: 5.6,
    jump: true,
    goal: 20,
    timeLimit: 155,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 41011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0;
      var i, x, z;
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("water", x, z, { w: 3 + rnd() * 3, d: 3 + rnd() * 3, color: "#b45309" });
      }
      for (i = 0; i < 30; i++) {
        x = (rnd() * 2 - 1) * 18.5; z = (rnd() * 2 - 1) * 18.5;
        if (Math.hypot(x, z - 14) < 3.6) continue;
        gs.prop("lamp", x, z, { s: 0.75 + rnd() * 0.65, color: "#f4c95d" });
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
        gs.item("coin", x, z, { value: 10, color: "#fcd34d" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("robot", x, z, {
          speed: 1.5 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#9ca3af"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0; gs.C.speed = 5.6; },
    onHit: function (gs) { COMBO = 0; CHARGE = 0; gs.addScore(-8); gs.showMsg('碰到钟表机甲 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      var mul = DOUBLE > now ? 2 : 1;
      var gain = it.value * mul;
      gs.addScore(gain);
      gs.showMsg('拾得发条金 +' + gain + (mul > 1 ? '（双倍得分）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 10000) { gs.showMsg('双倍灯阵充能中…'); return; }
      o.lastT = now;
      DOUBLE = now + 8000;
      gs.addScore(15);
      gs.showMsg('✨ 双倍得分 8 秒！+15');
    },
    update: function (gs) {
      if (DOUBLE && performance.now() > DOUBLE) DOUBLE = 0;
    },
    extraText: function (gs) {
      return gs.collected + '/20 · ' + (DOUBLE > performance.now() ? '双倍 x2' : '常规 x1') + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
