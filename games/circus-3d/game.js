(function () {
  'use strict';
  var ID = 'circus-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2440',
    playerColor: '#f472b6',
    size: 20,
    start: [0, 13],
    speed: 5.8,
    jump: true,
    goal: 16,
    timeLimit: 130,
    camDist: 6.0,
    
    build: function (g) {
      var seed = 1322; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("cone",x,z,{"color": "#f472b6"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("balloon",x,z,{"color": "#f4c95d"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("building",x,z,{"color": "#7a3a6a", "h": 3}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("wheel",x,z,{}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("star",x,z,{value:10,color:["#fde68a", "#f472b6"]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("ufo",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('获得表演星星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞碟撞飞  −6'); },

  };
  new M3D.Runner(C);
})();
