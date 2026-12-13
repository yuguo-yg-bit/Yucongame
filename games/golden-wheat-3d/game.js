(function () {
  'use strict';
  var ID = "golden-wheat-3d";
  var C = {
    id: ID, mode: "third", ground: "#5a4a1f", playerColor: "#fcd34d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=6717; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("cone",-9,-6,{"color":"#fcd34d"});
      g.prop("cone",9,5,{"color":"#fcd34d"});
      g.prop("cone",-8,7,{"color":"#fbbf24"});
      g.prop("cone",10,-7,{"color":"#fbbf24"});
      g.prop("fence",0,-10,{});
      g.prop("sign",-11,2,{"color":"#ca8a04"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("coin",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#fcd34d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("robot",x,z,{color:"#a8a29e",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收割麦穗  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械守卫  −6'); },
  };
  new M3D.Runner(C);
})();
