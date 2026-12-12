(function () {
  'use strict';
  var ID = 'coffee-run-3d';
  var C = {
    id: ID, mode: 'first', ground: '#4a3a2a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.8, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
  var seed=2112; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<7;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.4){continue;} g.prop('counter',x,z,{s:(1.0+rnd()*0.45),color:['#2f6a4a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('table',x,z,{s:(1.0+rnd()*0.45),color:['#9a6b40'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('coin',x,z,{value:12,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.8,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('送出咖啡订单  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上服务机器人  −6'); },
  };
  new M3D.Runner(C);
})();
