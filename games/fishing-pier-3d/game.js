(function () {
  'use strict';
  var ID = 'fishing-pier-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1b3a4a',
    playerColor: '#67e8f9',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 15,
    timeLimit: 150,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1544; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("barrel",x,z,{"color": "#8a6236"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("crate",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sign",x,z,{"color": "#1f6b45"}); }
      for(i=0;i<15;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("fish",x,z,{value:10,color:["#67e8f9", "#38bdf8"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("jelly",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捞到一条大鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被水母蜇到  −5'); },

  };
  new M3D.Runner(C);
})();
