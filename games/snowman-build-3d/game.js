(function () {
  'use strict';
  var ID = 'snowman-build-3d';
  var C = {

    id: ID, mode: 'third', ground: '#cfe3ef', playerColor: '#f87171', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5, jump: true, camDist: 6.2,
    goal: 17, timeLimit: 90,
    build: function (g) {
      var seed = 6055; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['tree'], dc = ['#1f5a43', '#2a6b50'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.3-0.9),color:dc[i%dc.length]}); }
      var dm = ['rock'], dc = ['#a8c0d0'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1-0.9),color:dc[i%dc.length]}); }
      for(i=0;i<21;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:10,color:'#ffffff'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('penguin',x,z,{color:'#26333c',speed:1.8,r:0.85,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('滚好一个雪球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被企鹅撞倒  −' + 6); },
  };
  new M3D.Runner(C);
})();
