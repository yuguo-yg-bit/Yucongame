(function () {
  'use strict';
  var ID = "cloud-ranch-3d";
  var C = {
    id: ID, mode: "third", ground: "#2b4a72", playerColor: "#e0f2fe", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=6515; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("cloud",-9,-6,{});
      g.prop("cloud",9,5,{});
      g.prop("cloud",-8,7,{});
      g.prop("cloud",10,-7,{});
      g.prop("flag",0,-10,{"color":"#e0f2fe"});
      g.prop("fence",-10,3,{});
      g.prop("fence",9,8,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("gem",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#e0f2fe"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("ufo",x,z,{color:"#8a9fb0",speed:1.7,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得云朵宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
