(function () {
  'use strict';
  var ID = "amethyst-mine-3d";
  var C = {
    id: ID, mode: "first", ground: "#241a38", playerColor: "#a78bfa", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=6414; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("rock",-9,-6,{"s":1.4});
      g.prop("rock",9,5,{"s":1.3});
      g.prop("rock",-8,7,{"s":1.2});
      g.prop("crystal",10,-7,{"color":"#c084fc"});
      g.prop("crystal",-11,2,{"color":"#a78bfa"});
      g.prop("barrel",8,8,{});
      g.prop("crate",-6,-9,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("crystal",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#a78bfa"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("robot",x,z,{color:"#94a3b8",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('开采紫水晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上矿工机器人  −6'); },
  };
  new M3D.Runner(C);
})();
