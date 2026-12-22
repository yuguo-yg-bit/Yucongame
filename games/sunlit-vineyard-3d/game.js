(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0, CHARGE = 0;
  var C = {
    id: "sunlit-vineyard-3d",
    mode: "first",
    ground: "#3a5230",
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
      var seed = 41015;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0;
      var i, x, z;
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("water", x, z, { w: 3 + rnd() * 3, d: 3 + rnd() * 3, color: "#7c3aed" });
      }
      for (i = 0; i < 30; i++) {
        x = (rnd() * 2 - 1) * 18.5; z = (rnd() * 2 - 1) * 18.5;
        if (Math.hypot(x, z - 14) < 3.6) continue;
        gs.prop("tree", x, z, { s: 0.75 + rnd() * 0.65, color: "#4ade80" });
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
        gs.item("balloon", x, z, { value: 10, color: "#a855f7" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("ufo", x, z, {
          speed: 1.5 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#84cc16"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; CHARGE = 0; gs.C.speed = 5.6; },
    onHit: function (gs) { COMBO = 0; CHARGE = 0; gs.addScore(-8); gs.showMsg('碰到果园飞碟 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3600) ? Math.min(COMBO + 1, 6) : 1;
      LAST = now;
      var gain = it.value + Math.min(COMBO - 1, 5) * 2;
      gs.addScore(gain);
      gs.showMsg('拾得葡萄串 +' + gain + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 9000) { gs.showMsg('冲刺海流充能中…'); return; }
      o.lastT = now;
      BOOST = now + 5000;
      gs.timeLeft = Math.min(C.timeLimit, gs.timeLeft + 10);
      gs.addScore(18);
      gs.showMsg('💨 冲刺加速 5 秒，时间 +10s，得分 +18');
    },
    update: function (gs) {
      var now = performance.now();
      gs.C.speed = (BOOST > now) ? 9.0 : 5.6;
    },
    extraText: function (gs) {
      return gs.collected + '/20 · ' + (BOOST > performance.now() ? '冲刺中！' : '连击 x' + Math.max(1, COMBO)) + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
