(function () {
  'use strict';
  var ID = 'lava-temple-3d';
  var C = {
    id: ID, mode: 'first', ground: '#4a2a22', playerColor: '#f4c95d', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.2, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 85,
    build: function (g) {
  var seed=4515; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
    for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lava',x,z,{s:(3+rnd()*(6-3)),color:['#f08c3a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.5-0.9)),color:['#4a2a22'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#e2552f'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<19;i++){ x=(rnd()*2-1)*14.5; z=(rnd()*2-1)*14.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crystal',x,z,{value:13,color:['#e2552f'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#3b2b45',speed:2.2,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集能量水晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
