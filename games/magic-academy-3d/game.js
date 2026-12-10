(function () {
  'use strict';
  var ID = 'magic-academy-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2b1f4a', playerColor: '#a78bfa',
    size: 20, start: [0, 12], speed: 5.4, jump: false,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2203; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#4c1d95", "#6d28d9", "#7c3aed", "#a78bfa"], dm = ["building", "lamp", "sign", "chest"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-12)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-12)<3){i--;continue;} g.item('crystal',x,z,{value:12,color:'#c4b5fd'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-12)<6){i--;continue;} g.enemy('bat',x,z,{color:'#7c3aed',speed:1.9,r:0.7,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取一枚魔法水晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被游荡的魔法蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
