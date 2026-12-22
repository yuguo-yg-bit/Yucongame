(function () {
  'use strict';
  var ID = 'periwinkle-cove-3d';
  var C = {
    id: "periwinkle-cove-3d",
    mode: "first",
    ground: "#1c3152",
    playerColor: "#93c5fd",
    size: 20,
    start: [0, 13],
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 21013;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["water", "rock", "lamp"];
      var DECOC = ["#2d67a8", "#6a82a3", "#f4c95d"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('gem', x, z, {value:10, color:'#93c5fd'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('jelly', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#a5b4fc'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg("拾得蓝花贝 +" + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg("碰到花湾水母 −6"); },
  };
  new M3D.Runner(C);
})();
