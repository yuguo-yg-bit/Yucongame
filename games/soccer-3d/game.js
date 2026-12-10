(function () {
  'use strict';
  var ID = 'soccer-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1f5a34',
    playerColor: '#ffffff',
    size: 20,
    start: [0, 13],
    speed: 6.2,
    jump: true,
    goal: 14,
    timeLimit: 120,
    camDist: 6.2,
    
    build: function (g) {
      var seed = 1581; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{"color": "#d8f5df"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("cone",x,z,{"color": "#f4c95d"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sign",x,z,{}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("balloon",x,z,{value:10,color:["#ffffff", "#d8f5df"]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("character",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('漂亮射门  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被守门员拦下  −6'); },

  };
  new M3D.Runner(C);
})();
