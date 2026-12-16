(function () {
  'use strict';
  var ID = 'coral-atoll-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2b8fb3', playerColor: '#f9a8d4', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.400000, jump: true, camDist: 5.8,
    goal: 20, timeLimit: 96,
    build: function (g) {
  var seed=4010; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(1.00+rnd()*0.4),color:'#7dd3fc',ry:rnd()*6.28}); }
  for(i=0;i<10;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('mushroom',x,z,{s:(1.00+rnd()*0.4),color:'#f472b6',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.90+rnd()*0.4),color:'#5a8a9a',ry:rnd()*6.28}); }
  for(i=0;i<26;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#38bdf8','#f472b6','#fda4af'][i%3]}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:2.0,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集海晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
