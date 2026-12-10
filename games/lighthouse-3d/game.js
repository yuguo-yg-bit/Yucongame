(function () {
  'use strict';
  var ID = 'lighthouse-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#16323f',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 15,
    timeLimit: 0,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1211; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("building",x,z,{"color": "#3a5a6a", "h": 4.5}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{"color": "#fde68a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("barrel",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("rock",x,z,{"color": "#4a6a72"}); }
      for(i=0;i<15;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("star",x,z,{value:10,color:["#fde68a", "#67e8f9"]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("jelly",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('点亮航标星光  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('撞上漂浮水母  −5'); },

  };
  new M3D.Runner(C);
})();
