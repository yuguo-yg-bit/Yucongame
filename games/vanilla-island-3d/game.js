(function () {
  'use strict';
  var ID = 'vanilla-island-3d';
  var C = {
    id: ID, mode: 'third', ground: '#c2b280', playerColor: '#fef08a', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.400000, jump: true, camDist: 5.8,
    goal: 19, timeLimit: 96,
    build: function (g) {
  var seed=5020; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.05+rnd()*0.4),color:'#3a9a6a',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(1.00+rnd()*0.4),color:'#2b8fb3',ry:rnd()*6.28}); }
  for(i=0;i<7;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.90+rnd()*0.4),color:'#b0a080',ry:rnd()*6.28}); }
  for(i=0;i<25;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('coin',x,z,{value:10+(i%3)*2,color:['#fef08a','#fde047','#f4c95d'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:2.0,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集香草晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
