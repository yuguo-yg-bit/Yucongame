(function () {
  'use strict';
  var ID = 'ice-cave-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2b4a5c',
    playerColor: '#67e8f9',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 18,
    timeLimit: 140,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1766; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("rock",x,z,{"color": "#6a8a9a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("ice",x,z,{"color": "#a5f3fc"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{"color": "#67e8f9"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("crystal",x,z,{}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("crystal",x,z,{value:10,color:["#a5f3fc", "#67e8f9"]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("jelly",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('碰到冰霜水母  −5'); },

  };
  new M3D.Runner(C);
})();
