(function () {
  'use strict';
  var ID = 'solaris-plain-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2f1f',
    playerColor: '#fde047',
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
      var seed = 31122;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock","crystal","cone","crate","rock"];
      var DECOC = ["#5a4a2a","#fbbf24","#7a6335","#8a6f40","#4a3c22"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } gs.item('star', x, z, {value:10, color:'#fde047'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } gs.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#fbbf24'}); }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得曜石  +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到荒漠机甲  −6'); }
  };
  new M3D.Runner(C);
})();
