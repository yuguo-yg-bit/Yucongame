(function () {
  'use strict';
  var ID = "oyster-bed-3d";
  var C = {
    id: ID, mode: "first", ground: "#0e3a4a", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 11, timeLimit: 85,
    build: function (g) {
  var seed=5707; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("rock",-9,-6,{"s":1.4});
      g.prop("rock",9,5,{"s":1.3});
      g.prop("rock",-7,8,{"s":1.1});
      g.prop("crystal",10,-7,{"color":"#7dd3fc"});
      g.prop("water",0,0,{"w":24,"d":24,"color":"#155e75"});
      g.prop("flag",0,-10,{"color":"#67e8f9"});
  for(i=0;i<16;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("gem",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#f0f8ff"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("jelly",x,z,{color:"#e879f9",speed:1.5,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得一颗珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
