(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0;
  var C = {
    id: "rhodolite-grove-3d",
    mode: "first",
    ground: "#3a2a3f",
    playerColor: "#f9a8d4",
    size: 20,
    start: [0, 14],
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 150,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 90,
    build: function (gs) {
      var seed = 60011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0;
      var i, x, z;
      for (i = 0; i < 8; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("tree", x, z, { s: 0.7 + rnd() * 0.6, color: "#7a3f6a" });
      }
      for (i = 0; i < 10; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("mushroom", x, z, { s: 0.7 + rnd() * 0.6, color: "#f472b6" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('ring', x, z, { s: 1.05, color: '#f472b6', interact: true, radius: 2.8, name: '玫瑰棱镜' });
        p.lastT = -9999;
      }
      for (i = 0; i < 17; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("gem", x, z, { value: 12, color: "#f472b6" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("jelly", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#e0b0ff"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; gs.C.speed = 5.4; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到林间水母 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (DOUBLE && now < DOUBLE) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      gs.addScore((it.value + bonus) * mul);
      gs.showMsg('拾得玫瑰榴石 +' + ((it.value + bonus) * mul) + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('玫瑰棱镜充能中…'); return; }
      o.lastT = now;
      DOUBLE = now + 7000;
      gs.addScore(20);
      gs.showMsg('✨ 玫瑰棱镜激活 +20，限时双倍得分');
    },
    update: function (gs) {
      var now = performance.now();
      if (DOUBLE && now > DOUBLE) DOUBLE = 0;
    },
    extraText: function (gs) {
      return gs.collected + '/17 · 连击 x' + Math.max(1, COMBO) + (DOUBLE ? ' · 双倍' : '') + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
