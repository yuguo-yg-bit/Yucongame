(function () {
  'use strict';
  var ID = 'hazel-wood-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a6b3a', playerColor: '#a3e635', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.500000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 94,
    build: function (g) {
  var seed=4616; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<14;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.10+rnd()*0.4),color:'#3a7a42',ry:rnd()*6.28}); }
  for(i=0;i<7;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(1.00+rnd()*0.4),color:'#2f6a3a',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.90+rnd()*0.4),color:'#6a7a5a',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:10+(i%3)*2,color:['#8a6236','#b98349','#a3e635'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f75',speed:2.1,r:0.85,kind:'patrol',bx:Math.max(-17,Math.min(17,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集榛果晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
