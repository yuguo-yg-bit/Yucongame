(function () {
  'use strict';
  /* 海港集市 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "harbor-market-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#3f6f7a",
    playerColor: "#fbbf24",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 100,
    build: function (g) {
      var seed = 4105;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["crate", "barrel", "sign"];
      var dcol = ["#a16207", "#7c5a34", "#f4c95d"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.8 + rnd() * 0.7, color: dcol[i % dcol.length] });
      }
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * 14.5; z = (rnd() * 2 - 1) * 14.5;
        if (Math.hypot(x - sx, z - sz) < 4.2) { i--; continue; }
        g.item("chest", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#b45309" });
      }
      for (i = 0; i < 5; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.5) { i--; continue; }
        g.enemy("robot", x, z, { color: "#64748b", speed: 1.5 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得海港宝箱  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/14"; }
  };
  new M3D.Runner(C);
})();
