(function () {
  'use strict';
  var ID = 'crimson-petal-woods-3d';
  var C = {
    id: "crimson-petal-woods-3d",
    mode: "first",
    ground: "#38232e",
    playerColor: "#fbcfe8",
    size: 20,
    start: [0, 13],
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 21017;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "mushroom", "lamp"];
      var DECOC = ["#c45d85", "#e88ca8", "#f4c95d"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('balloon', x, z, {value:10, color:'#fbcfe8'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('jelly', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#f472b6'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg("拾得绯樱瓣 +" + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg("碰到樱林水母 −6"); },
  };
  new M3D.Runner(C);
})();
