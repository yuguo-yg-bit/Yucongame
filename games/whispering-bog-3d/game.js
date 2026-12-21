(function () {
  'use strict';
  var ID = 'whispering-bog-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1e3020',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (gs) {
      var seed = 20025;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["mushroom", "tree", "rock", "water"];
      var DECOC = ["#d94f4f", "#1f7a43", "#5f6f66", "#2b8fb3"];
      for (i=0;i<26;i++) {
        x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5;
        if (Math.hypot(x,z-13)<3.4) continue;
        gs.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]});
      }
      for (i=0;i<16;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<2.8) { i--; continue; }
        gs.item('gem', x, z, {value:10, color:'#a3e635'});
      }
      for (i=0;i<6;i++) {
        x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5;
        if (Math.hypot(x,z-13)<4.2) { i--; continue; }
        gs.enemy('bat', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#5a3f66'});
      }
    },
    onPickup: function (gs, it) { gs.addScore(it.value); gs.showMsg('拾得沼泽萤 +' + it.value); },
    onHit: function (gs) { gs.addScore(-6); gs.showMsg('碰到沼泽蝠 −6'); }
  };
  new M3D.Runner(C);
})();
