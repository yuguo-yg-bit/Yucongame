(function () {
  'use strict';
  var ID = 'sandwich-run-3d';
  var C = {
    id: ID, mode: 'first', ground: '#5a4a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.8, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
  var seed=2111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('table',x,z,{s:(1.0+rnd()*0.45),color:['#9a6b40'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('chair',x,z,{s:(1.0+rnd()*0.45),color:['#3f8a5c'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:12,color:['#f4c95d','#e07a5f'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#7d8f95'][i%1],speed:1.9,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('取送三明治订单  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机器人  −6'); },
  };
  new M3D.Runner(C);
})();
