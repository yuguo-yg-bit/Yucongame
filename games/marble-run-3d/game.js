(function () {
  'use strict';
  var ID = "marble-run-3d";
  var C = {
    id: ID, mode: "first", ground: "#2c4a6b", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 80,
    build: function (g) {
  var seed=5213; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("ring",-10,-9,{"color": "#67e8f9"});
      g.prop("ring",10,-9,{"color": "#a78bfa"});
      g.prop("cone",-8,8,{});
      g.prop("cone",8,8,{});
      g.prop("lamp",0,-12,{"color": "#7dd3fc"});
      g.prop("crystal",11,7,{"color": "#a78bfa"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("gem",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#a78bfa"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#c084fc",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得弹珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上水母  −6'); },
  };
  new M3D.Runner(C);
})();
