(function () {
  'use strict';
  var ID = 'petal-creek-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2e2338',
    playerColor: '#f9a8d4',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 170,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 8169;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["tree", "#7a4a6a"], ["mushroom", "#f472b6"], ["flag", "#f9a8d4"]];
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
        g.item('star', x, z, { value: 10, color: '#fbcfe8' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('ufo', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#c084fc' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得花瓣晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上溪上飞碟  −6'); }
  };
  new M3D.Runner(C);
})();
