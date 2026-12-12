(function () {
  'use strict';
  var ID = 'underwater-ruins-3d';
  var C = {
    id: ID, mode: 'first', ground: '#123f52', playerColor: '#67e8f9', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.0, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 88,
    build: function (g) {
  var seed=3303; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.5-0.9)),color:['#4a7f8a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(3+rnd()*(6-3)),color:['#38bdf8'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#9fe8c0'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<19;i++){ x=(rnd()*2-1)*14.5; z=(rnd()*2-1)*14.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:14,color:['#f4c95d'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.5,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞海底宝箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
