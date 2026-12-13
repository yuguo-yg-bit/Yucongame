(function () {
  'use strict';
  var ID = "roller-coaster-3d";
  var C = {
    id: ID, mode: "third", ground: "#6b3a2c", playerColor: "#f87171", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 82,
    build: function (g) {
  var seed=5208; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("wheel",-11,-9,{"color": "#f87171"});
      g.prop("wheel",10,-8,{"color": "#fbbf24", "s": 0.75});
      g.prop("cone",-8,8,{});
      g.prop("cone",8,8,{});
      g.prop("flag",0,-12,{"color": "#fbbf24"});
      g.prop("lamp",11,7,{"color": "#f87171"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("star",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#fbbf24"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("ufo",x,z,{color:"#8a9fb0",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得轨道星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上失控飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
