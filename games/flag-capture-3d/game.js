(function () {
  'use strict';
  var ID = "flag-capture-3d";
  var C = {
    id: ID, mode: "first", ground: "#4a3a2c", playerColor: "#f87171", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=5215; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("crate",-10,-9,{});
      g.prop("crate",10,-9,{});
      g.prop("barrel",-9,7,{});
      g.prop("barrel",9,7,{});
      g.prop("flag",0,-12,{"color": "#ef4444"});
      g.prop("lamp",11,8,{"color": "#f4c95d"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("flag",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#ef4444"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("robot",x,z,{color:"#7d8f95",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得军旗  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机器哨兵  −6'); },
  };
  new M3D.Runner(C);
})();
