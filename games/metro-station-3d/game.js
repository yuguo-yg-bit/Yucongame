(function () {
  'use strict';
  var ID = 'metro-station-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#232b3a',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 6.6,
    jump: true,
    goal: 16,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6104; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f6b45", "#557361", "#f4c95d", "#2f6a4a"];
      var dm = ["sign", "fence", "lamp", "car", "counter"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('coin',x,z,{value:10,color:'#f4c95d'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('character',x,z,{color:'#94a3b8',speed:1.8,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('检到一张车票  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到赶车的乘客  −6'); },
  };
  new M3D.Runner(C);
})();