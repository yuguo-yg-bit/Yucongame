(function () {
  'use strict';
  var ID = 'cocoa-grove-3d';
  var C = {
    id: ID, mode: 'third', ground: '#5a4632', playerColor: '#a3e635', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.400000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 95,
    build: function (g) {
  var seed=3202; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.15+rnd()*0.4),color:'#3e6b3a',ry:rnd()*6.28}); }
  for(i=0;i<7;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.00+rnd()*0.4),color:'#6b5b47',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(1.00+rnd()*0.4),color:'#8a6236',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:10+(i%3)*2,color:['#8a5a34','#b98349','#f4c95d'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:2.0,r:0.85,kind:'patrol',bx:Math.max(-17,Math.min(17,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集可可果  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
