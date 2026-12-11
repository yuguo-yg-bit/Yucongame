(function () {
  'use strict';
  var ID = 'ocean-cleanup-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f6a8a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: false, camDist: 6.0,
    goal: 20, timeLimit: 85,
    build: function (g) {
  var seed=1222; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.3),color:['#5f6f66'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*0.2),color:['#4a7f5f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crate',x,z,{value:10,color:['#8a6236','#6d8a78'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc','#e0b0ff'][i%2],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞垃圾  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上水母  −6'); },
  };
  new M3D.Runner(C);
})();
