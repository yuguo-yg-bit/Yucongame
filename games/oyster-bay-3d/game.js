(function () {
  'use strict';
  /* 牡蛎海湾 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "oyster-bay-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#164e63",
    playerColor: "#f0fdfa",
    playerModel: "character",
    size: 18,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 90,
    build: function (g) {
      var seed = 2310;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["rock","water","crate","sign"];
      var dcol = ["#0e7490","#155e75","#0891b2","#164e63"];
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (18 - 2); z = (rnd() * 2 - 1) * (18 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 14 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 2.5); z = (rnd() * 2 - 1) * (18 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("gem", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#f0fdfa" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 6 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 4); z = (rnd() * 2 - 1) * (18 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("jelly", x, z, { color: "#22d3ee", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(18 - 2), Math.min(18 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得珍珠  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 14; }
  };
  new M3D.Runner(C);
})();
