(function () {
  'use strict';
  var ID = 'reef-shoal-bay-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1e3a44',
    playerColor: '#7dd3fc',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 170,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 4212;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["rock", "#6a8a9a"], ["crate", "#7a6a5a"], ["barrel", "#3f7f7f"]];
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
        g.item('fish', x, z, { value: 10, color: '#f4a261' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('fish', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#4a8a9a' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得浅海鱼群  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上礁间游鱼  −6'); }
  };
  new M3D.Runner(C);
})();
