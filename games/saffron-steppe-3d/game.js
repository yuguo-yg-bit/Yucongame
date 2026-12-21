(function () {
  'use strict';
  var ID = 'saffron-steppe-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2c1e',
    playerColor: '#fb923c',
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
      var seed = 42132;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["pine","rock","crystal","cone","pine"];
      var DECOC = ["#6b4f2f","#8a6a3f","#fb923c","#9a7545","#5a4327"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } gs.item('crystal', x, z, {value:10, color:'#fb923c'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } gs.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#fdba74'}); }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得番红晶  +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到草原机甲  −6'); }
  };
  new M3D.Runner(C);
})();
