(function () {
  'use strict';
  /* 松果林 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "pinecone-grove-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#24422e",
    playerColor: "#a3e635",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 16,
    timeLimit: 110,
    build: function (g) {
      var seed = 5141;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["pine", "pine", "rock"];
      var dcol = ["#14663a", "#1d8450", "#5f6f66"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x - sx, z - sz) < 4.5) continue;
        g.prop(decor[i % decor.length], x, z, { s: 0.8 + rnd() * 0.7, color: dcol[i % dcol.length] });
      }
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 14.5; z = (rnd() * 2 - 1) * 14.5;
        if (Math.hypot(x - sx, z - sz) < 4.2) { i--; continue; }
        g.item("cone", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#c98a4b" });
      }
      for (i = 0; i < 5; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.5) { i--; continue; }
        g.enemy("robot", x, z, { color: "#7d8f95", speed: 1.6, r: 0.85, kind: "patrol", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得松果  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上松鼠机器人  −6"); },
    extraText: function (g) { return g.collected + "/16"; }
  };
  new M3D.Runner(C);
})();
