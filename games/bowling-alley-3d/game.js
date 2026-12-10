(function () {
  'use strict';
  var ID = 'bowling-alley-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#42342a',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: false,
    goal: 14,
    timeLimit: 130,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1618; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("counter",x,z,{"color": "#5a3a2a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("shelf",x,z,{"color": "#4a3626"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("barrel",x,z,{"color": "#7a5a3a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("cone",x,z,{value:10,color:["#ffffff", "#fde68a"]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("robot",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('击倒球瓶  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被回球机撞到  −5'); },

  };
  new M3D.Runner(C);
})();
