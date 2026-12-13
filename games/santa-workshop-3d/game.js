(function () {
  'use strict';
  var ID = "santa-workshop-3d";
  var C = {
    id: ID, mode: "first", ground: "#1e3a2c", playerColor: "#f87171", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=5505; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("pine",-9,-7,{"s":1.3,"color":"#14663a"});
      g.prop("pine",10,6,{"s":1.2,"color":"#14663a"});
      g.prop("crate",-8,6,{});
      g.prop("crate",8,-5,{});
      g.prop("barrel",-6,-9,{});
      g.prop("lamp",0,-10,{"color":"#f87171"});
      g.prop("shelf",10,-8,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("chest",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#ef4444"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("robot",x,z,{color:"#94a3b8",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得礼物盒  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机器人  −6'); },
  };
  new M3D.Runner(C);
})();
