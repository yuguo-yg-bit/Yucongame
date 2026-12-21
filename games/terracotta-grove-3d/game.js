(function () {
  'use strict';
  var ID = 'terracotta-grove-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#33241b',
    playerColor: '#fca5a5',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 160,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 36017;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree","crate","barrel","rock"];
      var DECOC = ["#b5651d","#8a6236","#3f7f5f","#5f6f66"];
      for (i=0;i<27;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<15;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('chest', x, z, {value:10, color:'#fca5a5'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('robot', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#d8a07a'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得陶罐 +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到林间机甲 −6'); }
  };
  new M3D.Runner(C);
})();
