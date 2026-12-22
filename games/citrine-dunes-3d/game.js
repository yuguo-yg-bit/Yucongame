(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0;
  var C = {
    id: "citrine-dunes-3d",
    mode: "third",
    ground: "#5a4a24",
    playerColor: "#fde047",
    size: 20,
    start: [0, 14],
    speed: 5.7,
    jump: true,
    goal: 18,
    timeLimit: 155,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 90,
    build: function (gs) {
      var seed = 60012;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0;
      var i, x, z;
      for (i = 0; i < 8; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("rock", x, z, { s: 0.7 + rnd() * 0.6, color: "#8a7a4a" });
      }
      for (i = 0; i < 10; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("sign", x, z, { s: 0.7 + rnd() * 0.6, color: "#f4c95d" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('flag', x, z, { s: 1.05, color: '#fde047', interact: true, radius: 2.8, name: '沙暴疾行' });
        p.lastT = -9999;
      }
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("crystal", x, z, { value: 10, color: "#fde047" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("ufo", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#b0a08a"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; gs.C.speed = 5.7; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到沙丘飞碟 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (DOUBLE && now < DOUBLE) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      gs.addScore((it.value + bonus) * mul);
      gs.showMsg('拾得黄晶 +' + ((it.value + bonus) * mul) + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('沙暴疾行充能中…'); return; }
      o.lastT = now;
      BOOST = now + 6000; gs.C.speed = 5.7 * 1.7;
      gs.addScore(20);
      gs.showMsg('💨 沙暴疾行激活 +20，限时冲刺加速');
    },
    update: function (gs) {
      var now = performance.now();
      if (BOOST && now > BOOST) { BOOST = 0; gs.C.speed = 5.7; }
    },
    extraText: function (gs) {
      return gs.collected + '/18 · 连击 x' + Math.max(1, COMBO) + (BOOST ? ' · 冲刺' : '') + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
