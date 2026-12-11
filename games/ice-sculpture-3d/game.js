(function () {
  'use strict';
  var ID = 'ice-sculpture-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6a8a9a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: false, camDist: 6.0,
    goal: 18, timeLimit: 80,
    build: function (g) {
  var seed=1188; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(1.0+rnd()*0.3),color:['#7dd3fc','#bfeaff'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.3),color:['#a8c8d8'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:12,color:['#e0f7ff','#a3e635'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('penguin',x,z,{color:['#26333c'][i%1],speed:1.7,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
