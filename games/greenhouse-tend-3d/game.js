(function () {
  'use strict';
  var ID = 'greenhouse-tend-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2f5a35', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 6.0,
    goal: 20, timeLimit: 80,
    build: function (g) {
  var seed=1055; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*0.3),color:['#1f7a43','#259254'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:(0.9+rnd()*0.2),color:['#9a6b40'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.5){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*0.1),color:['#4a7f5f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#a3e635','#f4c95d'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#5a3f66'][i%1],speed:1.6,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('照料花朵  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
