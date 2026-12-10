(function () {
  'use strict';
  var ID = 'hot-air-balloon-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2f4a3c',
    playerColor: '#f472b6',
    size: 20,
    start: [0, 13],
    speed: 6.0,
    jump: true,
    goal: 16,
    timeLimit: 140,
    camDist: 6.2,
    
    build: function (g) {
      var seed = 1655; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("tree",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("building",x,z,{"color": "#3a5a4a", "h": 3}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("balloon",x,z,{"color": "#f4c95d"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("balloon",x,z,{value:10,color:["#f472b6", "#f4c95d", "#38bdf8"]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("ufo",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('追上气球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到飞碟  −6'); },

  };
  new M3D.Runner(C);
})();
