(function () {
  'use strict';
  var ID = 'construction-worker-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6a5a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 88,
    build: function (g) {
  var seed=2118; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.8){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#8a7a4a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('cone',x,z,{s:(1.0+rnd()*0.45),color:['#ff8c42'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:12,color:['#f4c95d','#a3e635'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#c56a4a'][i%1],speed:1.8,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集建材工具  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机器人  −6'); },
  };
  new M3D.Runner(C);
})();
