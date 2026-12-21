(function () {
  'use strict';
  var ID = 'frost-flower-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1e3a44',
    playerColor: '#a5f3fc',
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
    build: function (gs) {
      var seed = 32233;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["ice","ice","crystal","pine","ice"];
      var DECOC = ["#3a6b7a","#4a8ba0","#a5f3fc","#5a7f8a","#2a5566"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } gs.item('crystal', x, z, {value:10, color:'#a5f3fc'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } gs.enemy('penguin', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#e0f2fe'}); }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得霜花晶  +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到幽谷企鹅  −6'); }
  };
  new M3D.Runner(C);
})();
