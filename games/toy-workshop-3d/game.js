(function () {
  'use strict';
  var ID = 'toy-workshop-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2f42',
    playerColor: '#f472b6',
    size: 20,
    start: [0, 13],
    speed: 5.6,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.8,
    
    build: function (g) {
      var seed = 1803; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("table",x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("shelf",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("machine",x,z,{"color": "#7a5a8a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("chair",x,z,{}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("coin",x,z,{value:10,color:["#f4c95d", "#f472b6"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("robot",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('找到零件  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被发条玩具撞到  −6'); },

  };
  new M3D.Runner(C);
})();
