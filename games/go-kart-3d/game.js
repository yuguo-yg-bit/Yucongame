(function () {
  'use strict';
  var ID = 'go-kart-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#24313a',
    playerColor: '#e05a5a',
    size: 21,
    start: [0, 14],
    speed: 7.2,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6119; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#ff8c42", "#e05a5a", "#557361", "#1f6b45"];
      var dm = ["cone", "car", "fence", "sign"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0,z-14)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item('flag',x,z,{value:10,color:'#a3e635'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-14)<5){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.8,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集一面赛道旗  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍车  −6'); },
  };
  new M3D.Runner(C);
})();