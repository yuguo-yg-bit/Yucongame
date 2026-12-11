(function () {
  'use strict';
  var ID = 'comet-chase-3d';
  var C = {
    id: ID, mode: 'first', ground: '#252b40', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.6, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 80,
    build: function (g) {
  var seed=1011; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('building',x,z,{s:(1.1+rnd()*0.3),color:['#3a4a6a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('crystal',x,z,{s:(1.0+rnd()*0.3),color:['#7dd3fc','#a3e635'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:12,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:['#8a9fb0'][i%1],speed:1.9,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集彗星能量  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上游荡飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
