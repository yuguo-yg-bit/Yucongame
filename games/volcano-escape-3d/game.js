(function () {
  'use strict';
  var ID = 'volcano-escape-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a241e',
    playerColor: '#a3e635',
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 16,
    timeLimit: 100,
    camDist: 5.6,
    build: function (g) {
      var seed = 197;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('crystal', 0.0, 11.1, { color:'#7dd3fc', value:10 });
      for(i=0;i<19;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('crystal',x,z,{color:'#7dd3fc',value:10});
      }
      for(i=0;i<8;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('rock',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#3b2b26'});
      }
      for(i=0;i<6;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#e2552f',speed:1.80,r:1.4,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
