(function () {
  'use strict';
  var ID = 'tree-house-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1e3a22',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.8,
    
    build: function (g) {
      var seed = 1359; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<16;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("tree",x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("pine",x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("table",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("crate",x,z,{value:10,color:["#b98349", "#8a6236"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("bat",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搬回一份建材  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被乌鸦俯冲  −5'); },

  };
  new M3D.Runner(C);
})();
