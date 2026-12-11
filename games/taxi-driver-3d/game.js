(function () {
  'use strict';
  var ID = 'taxi-driver-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a4a55', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.6, jump: false, camDist: 6.4,
    goal: 16, timeLimit: 85,
    build: function (g) {
  var seed=1088; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('car',x,z,{s:1.0,color:['#e05a5a','#5a8ae0','#e0c05a'][i%3],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.5),color:['#3a5a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('coin',x,z,{value:14,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收到车费  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('发生碰撞  −6'); },
  };
  new M3D.Runner(C);
})();
