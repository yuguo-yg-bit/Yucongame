(function () {
  'use strict';
  var ID = "market-stall-3d";
  var C = {
    id: ID, mode: "third", ground: "#5a4a2f", playerColor: "#f4c95d", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.3, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2113; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("counter",-7,-6,{});
      g.prop("counter",7,-7,{});
      g.prop("shelf",-9,5,{});
      g.prop("shelf",9,4,{});
      g.prop("lamp",0,-10,{"color": "#f4c95d"});
      g.prop("sign",0,-8,{"color": "#a3e635"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("table",x,z,{s:(0.9+rnd()*0.65),color:"#9a6b40",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("chest",x,z,{value:10,color:"#f472b6"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集遗失商品  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被购物车撞到  −6'); },
  };
  new M3D.Runner(C);
})();
