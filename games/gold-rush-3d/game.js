(function () {
  'use strict';
  var ID = 'gold-rush-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#4a3a24',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.5,
    jump: true,
    goal: 20,
    timeLimit: 140,
    camDist: 6.0,
    
    build: function (g) {
      var seed = 1285; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<16;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("rock",x,z,{"color": "#7a6a4a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("barrel",x,z,{"color": "#8a6236"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("crate",x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sign",x,z,{"color": "#8a5a34"}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("coin",x,z,{value:10,color:["#f4c95d", "#fde68a"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("robot",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挖到金块  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被竞争矿工撞到  −6'); },

  };
  new M3D.Runner(C);
})();
