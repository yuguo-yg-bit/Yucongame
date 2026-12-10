(function () {
  'use strict';
  var ID = 'subway-surf-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#26323c',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 13],
    speed: 6.6,
    jump: true,
    goal: 22,
    timeLimit: 120,
    camDist: 6.4,
    
    build: function (g) {
      var seed = 1692; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("building",x,z,{"color": "#2b4a5a", "h": 4}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("car",x,z,{"color": "#e05a5a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("crate",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("coin",x,z,{value:10,color:["#f4c95d", "#fde68a"]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("robot",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被巡检机器人撞到  −6'); },

  };
  new M3D.Runner(C);
})();
