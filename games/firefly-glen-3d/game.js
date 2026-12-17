(function () {
  'use strict';
  var ID = 'firefly-glen-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#243422',
    playerColor: '#d9f99d',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 16,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 4148;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "mushroom", "rock"];
      var DECOC = ["#1f7a43", "#d94f4f", "#6b7f66"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('star', x, z, {value:10, color:'#f4c95d'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#4a3b5c'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捕得萤火星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被夜蝠撞到  −6'); }
  };
  new M3D.Runner(C);
})();
