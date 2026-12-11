(function () {
  'use strict';
  var ID = 'shipwreck-dive-3d';
  var C = {

    id: ID, mode: 'first', ground: '#1f5a72', playerColor: '#7dd3fc', playerModel: 'character',
    size: 19, start: [0, 13], speed: 4.6, jump: true, camDist: 5.6,
    goal: 16, timeLimit: 95,
    build: function (g) {
      var seed = 5370; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['rock'], dc = ['#2f6b72', '#3a7a82'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.3-0.9),color:dc[i%dc.length]}); }
      var dm = ['barrel'], dc = ['#4a6b6a'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('coin',x,z,{value:11,color:'#f4c95d'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.5,r:0.9,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞一枚金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −' + 6); },
  };
  new M3D.Runner(C);
})();
