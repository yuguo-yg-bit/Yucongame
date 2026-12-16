(function () {
  'use strict';
  var ID = 'foggy-marsh-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a5a4a', playerColor: '#a7f3d0', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.400000, jump: true, camDist: 5.8,
    goal: 17, timeLimit: 90,
    build: function (g) {
  var seed=3505; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('mushroom',x,z,{s:(1.10+rnd()*0.4),color:'#6b8f5a',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.00+rnd()*0.4),color:'#4a5a4a',ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(1.00+rnd()*0.4),color:'#2b8fb3',ry:rnd()*6.28}); }
  for(i=0;i<23;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:10+(i%3)*2,color:['#6ee7b7','#a7f3d0','#5eead4'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.9,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集萤光晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
