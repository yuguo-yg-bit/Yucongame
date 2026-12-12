(function () {
  'use strict';
  var ID = 'vineyard-harvest-3d';
  var C = {
    id: ID, mode: 'first', ground: '#4a5a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.4, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 90,
    build: function (g) {
  var seed=2108; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<11;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.45),color:['#2f7a4a','#1f6b45'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('fence',x,z,{s:(1.0+rnd()*0.45),color:['#557361'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#a78bfa','#7dd3fc'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#3b2b45'][i%1],speed:1.9,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采摘紫葡萄  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
