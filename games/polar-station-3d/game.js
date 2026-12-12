(function () {
  'use strict';
  var ID = 'polar-station-3d';
  var C = {
    id: ID, mode: 'first', ground: '#7d9fb0', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.6, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 85,
    build: function (g) {
  var seed=3101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
    for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('ice',x,z,{s:(3+rnd()*(6-3)),color:['#8fc4d8'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#8a8f9a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*13.5; z=(rnd()*2-1)*13.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:12,color:['#bfeaff'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('penguin',x,z,{color:'#26333c',speed:1.8,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集冰晶样本  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上极地企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
