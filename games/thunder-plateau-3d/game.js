(function () {
  'use strict';
  var ID = 'thunder-plateau-3d';
  var C = {
    id: ID, mode: 'first', ground: '#5a6472', playerColor: '#93c5fd', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.500000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 92,
    build: function (g) {
  var seed=3707; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<15;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.15+rnd()*0.4),color:'#6a7280',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(1.00+rnd()*0.4),color:'#93c5fd',ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(1.00+rnd()*0.4),color:'#f4c95d',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:10+(i%3)*2,color:['#60a5fa','#93c5fd','#bfdbfe'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:'#9aa8b8',speed:2.4,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集雷晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
