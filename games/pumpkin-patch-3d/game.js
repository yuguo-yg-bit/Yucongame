(function () {
  'use strict';
  var ID = 'pumpkin-patch-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b2a1c',
    playerColor: '#f97316',
    size: 20,
    start: [0, 13],
    speed: 5.6,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1248; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("mushroom",x,z,{"color": "#e07a2d"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("tree",x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("crate",x,z,{"color": "#7a5a2c"}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("chest",x,z,{value:10}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("character",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收获南瓜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被稻草人吓了一跳  −6'); },

  };
  new M3D.Runner(C);
})();
