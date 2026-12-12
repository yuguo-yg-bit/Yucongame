(function () {
  'use strict';
  var ID = 'forest-ranger-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2a5a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 90,
    build: function (g) {
  var seed=2119; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.45),color:['#1f7a43','#259254'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('pine',x,z,{s:(1.0+rnd()*0.45),color:['#14663a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('mushroom',x,z,{value:12,color:['#d94f4f','#f4c95d'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#3b2b45'][i%1],speed:2.0,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集蘑菇标本  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
