(function () {
  'use strict';
  var ID = 'sapphire-glacier-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#16364d',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 170,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 53371;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["ice","#7dd3fc"], ["ice","#60a5fa"], ["rock","#4a6a80"]];
      var half = 18.5, sz = 13;
      for (i = 0; i < 26; i++) {
        x = (rnd() * 2 - 1) * half; z = (rnd() * 2 - 1) * half;
        if (Math.hypot(x, z - sz) < 3.4) continue;
        var d = DECO[i % DECO.length];
        g.prop(d[0], x, z, { s: 0.8 + rnd() * 0.6, color: d[1] });
      }
      for (i = 0; i < 15; i++) {
        x = (rnd() * 2 - 1) * (half - 0.8); z = (rnd() * 2 - 1) * (half - 0.8);
        if (Math.hypot(x, z - sz) < 2.8) { i--; continue; }
        g.item('crystal', x, z, { value: 10, color: '#38bdf8' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('penguin', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#dbeafe' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得蓝宝晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上冰川企鹅  −6'); }
  };
  new M3D.Runner(C);
})();
