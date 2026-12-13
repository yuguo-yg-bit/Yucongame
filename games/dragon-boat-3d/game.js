(function () {
  'use strict';
  var ID = "dragon-boat-3d";
  var C = {
    id: ID, mode: "third", ground: "#155e75", playerColor: "#f4c95d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=5303; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("water",0,0,{"w":26,"d":26,"color":"#1d6b86"});
      g.prop("flag",-9,-7,{"color":"#f4c95d"});
      g.prop("flag",9,7,{"color":"#ef4444"});
      g.prop("lamp",-8,6,{"color":"#f4c95d"});
      g.prop("lamp",8,-6,{"color":"#f4c95d"});
      g.prop("sign",0,-10,{"color":"#2f6a4a"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("coin",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#f4c95d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("fish",x,z,{color:"#f472b6",speed:2.0,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得祥云金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞鱼撞到  −6'); },
  };
  new M3D.Runner(C);
})();
