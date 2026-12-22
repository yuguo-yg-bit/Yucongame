(function () {
  'use strict';
  var ID = 'rust-red-canyon-3d';
  var C = {
    id: "rust-red-canyon-3d",
    mode: "third",
    ground: "#44261d",
    playerColor: "#fb923c",
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 21006;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "cone", "barrel"];
      var DECOC = ["#9c4c34", "#c96a3a", "#7d5a44"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('gem', x, z, {value:10, color:'#fb923c'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('robot', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#f97316'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg("拾得锈红矿 +" + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg("碰到峡谷机甲 −6"); },
  };
  new M3D.Runner(C);
})();
