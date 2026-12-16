(function () {
  'use strict';
  var ID = 'mulberry-grove-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a6b52', playerColor: '#c4b5fd', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.500000, jump: true, camDist: 5.8,
    goal: 19, timeLimit: 94,
    build: function (g) {
  var seed=4212; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<13;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.05+rnd()*0.4),color:'#3a7a4a',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('mushroom',x,z,{s:(1.00+rnd()*0.4),color:'#7c5a9a',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('fence',x,z,{s:(1.00+rnd()*0.4),color:'#9acaa0',ry:rnd()*6.28}); }
  for(i=0;i<25;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#8b5cf6','#c4b5fd','#a78bfa'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#4a3a66',speed:2.5,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集桑果晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
