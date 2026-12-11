(function () {
  'use strict';
  var ID = 'bakery-worker-3d';
  var C = {

    id: ID, mode: 'first', ground: '#5a4636', playerColor: '#fbbf24', playerModel: 'character',
    size: 17, start: [0, 11], speed: 4.8, jump: true, camDist: 5.5,
    goal: 16, timeLimit: 85,
    build: function (g) {
      var seed = 6603; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      var dm = ['oven'], dc = ['#5b6f64'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      var dm = ['counter'], dc = ['#2f6a4a'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:11,color:'#e0a458'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#8a6a4a',speed:1.7,r:0.85,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('端出一份面包  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到烤箱机器人  −' + 6); },
  };
  new M3D.Runner(C);
})();
