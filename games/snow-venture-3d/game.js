(function () {
  'use strict';
  var ID = 'snow-venture-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a3a48',
    playerColor: '#7dd3fc',
    size: 20,
    start: [0, 13],
    speed: 6.4,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6108; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#14663a", "#5f6f66", "#f4c95d", "#557361"];
      var dm = ["pine", "rock", "lamp", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('crystal',x,z,{value:10,color:'#7dd3fc'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('penguin',x,z,{color:'#26333c',speed:1.7,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾到一枚冰晶  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('滑倒摔了一跤  −6'); },
  };
  new M3D.Runner(C);
})();