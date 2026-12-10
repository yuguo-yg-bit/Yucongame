(function () {
  'use strict';
  var ID = 'golf-course-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#17362a',
    playerColor: '#a3e635',
    size: 21,
    start: [0, 14],
    speed: 6.4,
    jump: true,
    goal: 16,
    timeLimit: 120,
    camDist: 6.0,
    build: function (g) {
      var seed = 6113; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f7a43", "#14663a", "#a3e635", "#5f6f66"];
      var dm = ["tree", "pine", "flag", "rock"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0,z-14)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item('coin',x,z,{value:10,color:'#f0f4ee'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-14)<5){i--;continue;} g.enemy('character',x,z,{color:'#f4a261',speed:1.4,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一颗高尔夫球  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('一脚踩进沙坑  −6'); },
  };
  new M3D.Runner(C);
})();