(function () {
  'use strict';
  var ID = 'science-lab-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2f4a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: false, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
  var seed=1144; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('shelf',x,z,{s:1.0,color:['#7a5a3c'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('machine',x,z,{s:(1.0+rnd()*0.1),color:['#427a5c'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:(0.9+rnd()*0.1),color:['#9a6b40'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<16;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#38bdf8','#a3e635','#f472b6'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('回收试剂  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机器人  −6'); },
  };
  new M3D.Runner(C);
})();
