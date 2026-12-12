(function () {
  'use strict';
  var ID = 'ferry-captain-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2a6a8a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.0, jump: false, camDist: 5.8,
    goal: 16, timeLimit: 92,
    build: function (g) {
  var seed=2115; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<7;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('water',x,z,{s:(1.0+rnd()*0.45),color:['#2b8fb3'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.45),color:['#5f6f66'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:12,color:['#f4c95d','#7dd3fc'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('接送乘客船票  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上礁石水母  −6'); },
  };
  new M3D.Runner(C);
})();
