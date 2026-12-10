(function () {
  'use strict';
  var ID = 'ant-colony-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2c3a1c',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.8,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.4,
    
    build: function (g) {
      var seed = 1174; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("mushroom",x,z,{"color": "#d9534f"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("tree",x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("rock",x,z,{"color": "#6b5b3a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("star",x,z,{value:10,color:["#f4c95d", "#fde68a"]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("bat",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搬起食物碎屑  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被蜘蛛吓到  −5'); },

  };
  new M3D.Runner(C);
})();
