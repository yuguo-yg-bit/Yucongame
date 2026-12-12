(function () {
  'use strict';
  var ID = 'airport-ground-3d';
  var C = {
    id: ID, mode: 'third', ground: '#5a6a6a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.6, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 88,
    build: function (g) {
  var seed=2116; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<7;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.8){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#4a6a8a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<7;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('flag',x,z,{s:(1.0+rnd()*0.45),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:12,color:['#f4c95d','#7dd3fc'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('car',x,z,{color:['#b53a4a'][i%1],speed:2.3,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集行李锥桶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上牵引车  −6'); },
  };
  new M3D.Runner(C);
})();
