(function () {
  'use strict';
  var ID = 'tea-hills-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a6b3c', playerColor: '#86efac', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.2, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 88,
    build: function (g) {
  var seed=4212; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#259254'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#1d8450'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('fence',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#557361'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('sign',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:11,color:['#a3e635'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#5f8a5a',speed:1.8,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采摘鲜嫩茶芽  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上采摘机器人  −6'); },
  };
  new M3D.Runner(C);
})();
