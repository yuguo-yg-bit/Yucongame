(function () {
  'use strict';
  var ID = "bubble-grotto-3d";
  var C = {
    id: ID, mode: "first", ground: "#103f52", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 11, timeLimit: 85,
    build: function (g) {
  var seed=5202; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("rock",-9,-6,{"s":1.3});
      g.prop("rock",10,5,{"s":1.2});
      g.prop("crystal",-10,7,{"color":"#7dd3fc"});
      g.prop("crystal",9,-8,{"color":"#a78bfa"});
      g.prop("water",0,-2,{"w":8,"d":6,"color":"#1d6b86"});
      g.prop("water",6,6,{"w":6,"d":5,"color":"#2b8fb3"});
  for(i=0;i<16;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("gem",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#e0f7ff"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("jelly",x,z,{color:"#c084fc",speed:1.6,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捞起一颗珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
