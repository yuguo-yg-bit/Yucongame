(function () {
  'use strict';
  var ID = 'cedar-glade-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1c332b',
    playerColor: '#86efac',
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
      var seed = 20941;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["pine", "pine", "tree", "crystal", "mushroom"];
      var DECOC = ["#2f5c43", "#3d6b50", "#86efac", "#4ade80", "#274a37"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#86efac'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#a7f3d0'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得松果晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到林间蝠  −6'); }
  };
  new M3D.Runner(C);
})();
