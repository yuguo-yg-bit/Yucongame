(function () {
  'use strict';
  var ID = 'mushroom-cavern-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a3a2a',
    playerColor: '#fca5a5',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 17821;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["mushroom", "rock", "crystal", "tree", "lamp"];
      var DECOC = ["#d94f4f", "#5f6f4a", "#a3e635", "#3f5f3a", "#f4c95d"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('mushroom', x, z, {value:10, color:'#f87171'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.6, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#5a4a3a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集荧光蘑菇  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('惊扰洞穴蝠  −6'); }
  };
  new M3D.Runner(C);
})();
