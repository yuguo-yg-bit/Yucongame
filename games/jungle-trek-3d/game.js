(function () {
  'use strict';
  var ID = 'jungle-trek-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2a5a2f', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.2, jump: true, camDist: 6.0,
    goal: 18, timeLimit: 85,
    build: function (g) {
  var seed=1199; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.4){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.3),color:['#1f7a43','#14663a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('mushroom',x,z,{s:(0.9+rnd()*0.2),color:['#d94f4f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*0.3),color:['#5f6f66'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#a3e635','#f4c95d'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#5a3f66'][i%1],speed:1.7,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集标本  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
