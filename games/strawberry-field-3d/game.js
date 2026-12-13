(function () {
  'use strict';
  var ID = "strawberry-field-3d";
  var C = {
    id: ID, mode: "third", ground: "#2e4a28", playerColor: "#f43f5e", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=6818; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("mushroom",-9,-6,{"s":1.2,"color":"#f43f5e"});
      g.prop("mushroom",9,5,{"s":1.1,"color":"#fb7185"});
      g.prop("fence",-8,7,{});
      g.prop("fence",8,-7,{});
      g.prop("sign",0,-10,{"color":"#e11d48"});
      g.prop("tree",-11,3,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("balloon",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#f43f5e"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采摘草莓  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
