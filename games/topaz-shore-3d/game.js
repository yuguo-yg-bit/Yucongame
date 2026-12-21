(function () {
  'use strict';
  var ID = 'topaz-shore-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2e3640',
    playerColor: '#fcd34d',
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
      var seed = 47687;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock","ice","crystal","cone","rock"];
      var DECOC = ["#4a5a6a","#5f7180","#fcd34d","#7a8898","#3a4a58"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } gs.item('gem', x, z, {value:10, color:'#fcd34d'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } gs.enemy('penguin', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#fef3c7'}); }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得托帕石  +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到海滩企鹅  −6'); }
  };
  new M3D.Runner(C);
})();
