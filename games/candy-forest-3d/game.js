(function () {
  'use strict';
  var ID = "candy-forest-3d";
  var C = {
    id: ID, mode: "third", ground: "#5a3a5a", playerColor: "#f472b6", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.3, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2103; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("tree",-8,-5,{"color": "#8a4a7a", "color2": "#a85a90"});
      g.prop("tree",7,-6,{"color": "#8a4a7a"});
      g.prop("tree",-6,7,{"color": "#8a4a7a"});
      g.prop("lamp",0,-9,{"color": "#f472b6"});
      g.prop("lamp",9,4,{"color": "#fbcfe8"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("mushroom",x,z,{s:(0.9+rnd()*0.65),color:"#f472b6",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("balloon",x,z,{value:10,color:"#fb7185"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#f9a8d4",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到糖果  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到果冻怪  −6'); },
  };
  new M3D.Runner(C);
})();
