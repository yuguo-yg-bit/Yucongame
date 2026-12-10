(function () {
  'use strict';
  var ID = 'forest-escape-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#153423',
    playerColor: '#a3e635',
    size: 18.0,
    start: [-14.0, -14.0],
    speed: 5.20,
    jump: false,
    goal: 0,
    timeLimit: 120,
    camDist: 5.6,
    build: function (g) {
      var seed = 61;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<42;i++){
        x=-14+(i%7)*4.6; z=-14+Math.floor(i/7)*4.6;
        if(Math.abs(x-(-14.0))<3 && Math.abs(z-(-14.0))<3)continue;
        if(i%3===0)continue;
        g.prop('rock',x,z,{s:.9,solid:true,sw:1.5,sd:1.5,color:'#4b6357'});
      }
      g.prop('portal',14.0,14.0,{interact:true,radius:2.4,s:1.2,name:'出口'});
      g.prop('sign',-14.0,-15.8,{interact:true,radius:2.8,s:1.0,name:'路标',color:'#1f6b45'});
      for(var j=0;j<30;j++){var jx=-16+(j%6)*6, jz=-16+Math.floor(j/6)*6; if(Math.abs(jx)<3&&Math.abs(jz)<3)continue; g.prop('pine',jx,jz,{s:1.1,solid:true,sw:1.0,sd:1.0,color:'#14663a'});}

    },
    onInteract: function (g, o) {
      if(o.name==='路标'){g.addScore(5);g.showMsg('查看路标  +5');return;}
      if(o.model==='portal'){
        var bonus=Math.max(0,Math.ceil(g.timeLeft))*4;
        g.addScore(bonus+30);
        g.end(true,'成功找到出口！时间奖励 +'+bonus+'，总得分 '+g.score+'。');
      }
    },

  };
  new M3D.Runner(C);
})();
