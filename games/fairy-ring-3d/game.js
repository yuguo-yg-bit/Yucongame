(function () {
  'use strict';
  var ID = "fairy-ring-3d";
  var C = {
    id: ID, mode: "third", ground: "#3a5a4a", playerColor: "#a3e635", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.3, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2110; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("ring",-6,-6,{"color": "#a3e635"});
      g.prop("ring",7,-7,{"color": "#f0abfc"});
      g.prop("tree",-9,5,{"color": "#2a6b4a"});
      g.prop("tree",9,4,{"color": "#2a6b4a"});
      g.prop("lamp",0,-10,{"color": "#f0abfc"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("mushroom",x,z,{s:(0.9+rnd()*0.65),color:"#e879f9",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("balloon",x,z,{value:10,color:"#f0abfc"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#e9d5ff",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到魔法花朵  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到果冻精  −6'); },
  };
  new M3D.Runner(C);
})();
