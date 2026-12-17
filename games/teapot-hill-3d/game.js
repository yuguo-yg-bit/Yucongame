(function () {
  'use strict';
  var ID = 'teapot-hill-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#4a5a34',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 6113;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "mushroom", "barrel"];
      var DECOC = ["#4a7a43", "#c084fc", "#8a6236"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('coin', x, z, {value:10, color:'#a3e635'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#6a8a4a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('获得茶叶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上茶精灵  −6'); }
  };
  new M3D.Runner(C);
})();
