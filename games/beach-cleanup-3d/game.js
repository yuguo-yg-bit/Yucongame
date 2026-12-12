(function () {
  'use strict';
  var ID = 'beach-cleanup-3d';
  var C = {
    id: ID, mode: 'third', ground: '#c8b88a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.4, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 88,
    build: function (g) {
  var seed=2107; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.4){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.45),color:['#1f7a43'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.45),color:['#c2a878','#d8c89a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:12,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡拾贝壳垃圾  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
