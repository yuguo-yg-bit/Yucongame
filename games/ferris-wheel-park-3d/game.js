(function () {
  'use strict';
  var ID = "ferris-wheel-park-3d";
  var C = {
    id: ID, mode: "third", ground: "#4a2c6b", playerColor: "#f9a8d4", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 84,
    build: function (g) {
  var seed=5206; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("wheel",-11,-9,{"color": "#a78bfa"});
      g.prop("wheel",11,-8,{"color": "#f472b6", "s": 0.8});
      g.prop("slide",-9,9,{});
      g.prop("lamp",9,9,{"color": "#f4c95d"});
      g.prop("flag",0,-13,{"color": "#f9a8d4"});
      g.prop("fence",12,4,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("coin",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#f4c95d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得游乐币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上捣乱企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
