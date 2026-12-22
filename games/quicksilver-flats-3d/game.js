(function () {
  'use strict';
  var ID = 'quicksilver-flats-3d';
  var C = {
    id: "quicksilver-flats-3d",
    mode: "first",
    ground: "#27333b",
    playerColor: "#e2e8f0",
    size: 20,
    start: [0, 13],
    speed: 5.6,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 21009;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "crate", "cone"];
      var DECOC = ["#6d7d88", "#8a9ba8", "#9aa8b2"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('coin', x, z, {value:10, color:'#e2e8f0'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('ufo', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#cbd5e1'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg("拾得流银滴 +" + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg("碰到荒原飞碟 −6"); },
  };
  new M3D.Runner(C);
})();
