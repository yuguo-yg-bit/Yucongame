(function () {
  'use strict';
  var ID = "fossil-beach-3d";
  var C = {
    id: ID, mode: "third", ground: "#b08d57", playerColor: "#fcd34d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=7020; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("water",0,-11,{"w":24,"d":8,"color":"#2b8fb3"});
      g.prop("rock",-9,-5,{"s":1.3});
      g.prop("rock",9,5,{"s":1.2});
      g.prop("flag",-10,7,{"color":"#fcd34d"});
      g.prop("sign",8,-8,{"color":"#b45309"});
      g.prop("crate",-6,8,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("chest",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#d97706"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("robot",x,z,{color:"#d6a45f",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挖得化石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被寄居蟹夹到  −6'); },
  };
  new M3D.Runner(C);
})();
