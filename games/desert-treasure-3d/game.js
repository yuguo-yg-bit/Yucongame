(function () {
  'use strict';
  var ID = 'desert-treasure-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#5c4a2e',
    playerColor: '#a3e635',
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 5.6,
    build: function (g) {
      var seed = 83;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('chest', 0.0, 11.1, { color:'#b98349', value:15 });
      for(i=0;i<15;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('chest',x,z,{color:'#b98349',value:15});
      }
      for(i=0;i<10;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('tree',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#8fa05a'});
      }
      for(i=0;i<4;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#6b5545',speed:1.40,r:0.9,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
