(function () {
  'use strict';
  var ID = 'lighthouse-keeper-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a6a7a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.4, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 90,
    build: function (g) {
  var seed=2102; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.1+rnd()*0.45),color:['#6b7a80','#87949a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<7;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('barrel',x,z,{s:(1.0+rnd()*0.45),color:['#3f7f5f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:12,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集灯油火种  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
