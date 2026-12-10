(function () {
  'use strict';
  var ID = 'windmill-farm-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#4a4a20',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.6,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.8,
    
    build: function (g) {
      var seed = 1729; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("building",x,z,{"color": "#7a7a4a", "h": 4}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("tree",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("barrel",x,z,{"color": "#8a6236"}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("star",x,z,{value:10,color:["#f4c95d", "#fde68a"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("bat",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('割到一束麦穗  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被乌鸦抢走麦穗  −5'); },

  };
  new M3D.Runner(C);
})();
