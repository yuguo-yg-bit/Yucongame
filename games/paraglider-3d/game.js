(function () {
  'use strict';
  var ID = "paraglider-3d";
  var C = {
    id: ID, mode: "third", ground: "#123a4a", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 82,
    build: function (g) {
  var seed=5201; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("pine",-10,-9,{"s": 1.3});
      g.prop("pine",11,-7,{"s": 1.2});
      g.prop("rock",-9,6,{});
      g.prop("flag",10,9,{"color": "#67e8f9"});
      g.prop("lamp",0,-11,{"color": "#a5f3fc"});
      g.prop("cloud",-12,10,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("crystal",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#a5f3fc"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("ufo",x,z,{color:"#94a3b8",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得风晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
