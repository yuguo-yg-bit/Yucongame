(function () {
  'use strict';
  var ID = 'glacier-fjord-3d';
  var C = {
    id: ID, mode: 'first', ground: '#8ab4c8', playerColor: '#bae6fd', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.500000, jump: true, camDist: 5.8,
    goal: 19, timeLimit: 94,
    build: function (g) {
  var seed=3909; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('ice',x,z,{s:(1.00+rnd()*0.4),color:'#a8e0f0',ry:rnd()*6.28}); }
  for(i=0;i<12;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.10+rnd()*0.4),color:'#7a9aab',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(1.00+rnd()*0.4),color:'#3a6a6a',ry:rnd()*6.28}); }
  for(i=0;i<25;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:10+(i%3)*2,color:['#7dd3fc','#bae6fd','#e0f2fe'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#8aa8b8',speed:2.1,r:0.85,kind:'patrol',bx:Math.max(-17,Math.min(17,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
