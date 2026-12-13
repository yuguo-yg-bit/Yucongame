(function () {
  'use strict';
  /* 月光咖啡屋 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "moon-cafe-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#2b2b45",
    playerColor: "#c4b5fd",
    playerModel: "character",
    size: 17,
    start: [0, 12],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 13,
    timeLimit: 88,
    build: function (g) {
      var seed = 2308;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 12;
      var decor = ["table","chair","counter","lamp"];
      var dcol = ["#4c1d95","#6d28d9","#a78bfa","#7c3aed"];
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (17 - 2); z = (rnd() * 2 - 1) * (17 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 13 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (17 - 2.5); z = (rnd() * 2 - 1) * (17 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("coin", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#c4b5fd" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 5 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (17 - 4); z = (rnd() * 2 - 1) * (17 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("jelly", x, z, { color: "#4c1d95", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(17 - 2), Math.min(17 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得咖啡杯  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 13; }
  };
  new M3D.Runner(C);
})();
