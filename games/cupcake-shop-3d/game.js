(function () {
  'use strict';
  var ID = 'cupcake-shop-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#382a30',
    playerColor: '#f472b6',
    size: 19,
    start: [0, 12],
    speed: 5.8,
    jump: true,
    goal: 12,
    timeLimit: 100,
    camDist: 6.0,
    build: function (g) {
      var seed = 6118; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2f6a4a", "#5b6f64", "#7a5a3c", "#9a6b40"];
      var dm = ["counter", "oven", "shelf", "table"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-0,z-12)<2.8){i--;continue;} g.item('mushroom',x,z,{value:10,color:'#f4a8c0'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<5){i--;continue;} g.enemy('character',x,z,{color:'#a3e635',speed:1.3,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('烤好一个纸杯蛋糕  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到顾客  −6'); },
  };
  new M3D.Runner(C);
})();