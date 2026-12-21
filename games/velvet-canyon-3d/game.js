(function () {
  'use strict';
  var ID = 'velvet-canyon-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#33263a',
    playerColor: '#d8b4fe',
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
      var seed = 41039;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock","crystal","mushroom","lamp"];
      var DECOC = ["#43364a","#53465a","#634a70","#4a3a58"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('crystal', x, z, {value:10, color:'#c084fc'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('bat', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#a855f7'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得绒谷晶 +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到峡谷蝠 −6'); }
  };
  new M3D.Runner(C);
})();
