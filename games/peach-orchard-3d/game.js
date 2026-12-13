(function () {
  'use strict';
  var ID = "peach-orchard-3d";
  var C = {
    id: ID, mode: "third", ground: "#2c4a2e", playerColor: "#fb7185", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=6111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("tree",-9,-6,{"s":1.3,"color":"#259254"});
      g.prop("tree",10,5,{"s":1.2,"color":"#259254"});
      g.prop("tree",-8,7,{"s":1.2,"color":"#259254"});
      g.prop("fence",0,-10,{});
      g.prop("fence",8,8,{});
      g.prop("sign",-11,2,{"color":"#fb7185"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("balloon",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#fb7185"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("bat",x,z,{color:"#831843",speed:1.8,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采摘蜜桃  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
