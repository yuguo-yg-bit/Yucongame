(function () {
  'use strict';
  var ID = "obstacle-course-3d";
  var C = {
    id: ID, mode: "third", ground: "#4a4a2c", playerColor: "#a3e635", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 82,
    build: function (g) {
  var seed=5220; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("cone",-10,-9,{});
      g.prop("cone",10,-9,{});
      g.prop("wheel",-8,8,{"color": "#a3e635"});
      g.prop("wheel",8,8,{"color": "#f4c95d"});
      g.prop("flag",0,-12,{"color": "#a3e635"});
      g.prop("fence",11,6,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("ring",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#a3e635"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("robot",x,z,{color:"#7d8f95",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得能量环  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡逻机器人  −6'); },
  };
  new M3D.Runner(C);
})();
