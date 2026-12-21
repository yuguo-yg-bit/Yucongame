(function () {
  'use strict';
  var ID = 'pearlescent-shore-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#26353f',
    playerColor: '#fbcfe8',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (g) {
      var seed = 19837;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "water", "crystal", "tree", "rock"];
      var DECOC = ["#3f5c6b", "#4f7285", "#fbcfe8", "#f9a8d4", "#2f4655"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#fbcfe8'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#fad0e6'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到海岸水母  −6'); }
  };
  new M3D.Runner(C);
})();
