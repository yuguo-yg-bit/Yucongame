(function () {
  'use strict';
  var ID = 'ginkgo-grove-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6b6b3a', playerColor: '#facc15', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.500000, jump: true, camDist: 5.8,
    goal: 20, timeLimit: 96,
    build: function (g) {
  var seed=3404; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<14;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.10+rnd()*0.4),color:'#b58b2a',ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(1.00+rnd()*0.4),color:'#8a7a2a',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.90+rnd()*0.4),color:'#7a7a5a',ry:rnd()*6.28}); }
  for(i=0;i<26;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10+(i%3)*2,color:['#facc15','#fde68a','#f4c95d'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#4a3a52',speed:2.5,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集金叶晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
