(function () {
  'use strict';
  var ID = 'temple-run-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6a5a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    goal: 16, timeLimit: 85,
    build: function (g) {
  var seed=1211; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.4){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.4),color:['#8a6236','#6a5a3a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('sign',x,z,{s:1.0,color:['#1f6b45'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.2),color:['#5f6f66'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<16;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:14,color:['#b98349','#8a5a34'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#5a3f66'][i%1],speed:1.6,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('找到文物  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被守卫撞到  −6'); },
  };
  new M3D.Runner(C);
})();
