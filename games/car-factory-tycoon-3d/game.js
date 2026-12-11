(function () {
  'use strict';
  var ID = 'car-factory-tycoon-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4652', playerColor: '#fbbf24', playerModel: 'character',
    size: 22, start: [0, 14], speed: 5, jump: true, camDist: 6.4,
    build: function (g) {
      var seed = 6740; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      function st(model,x,z,name,color){ var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.15,name:name,color:color}); o.cool=0; return o; }
      st('machine',-7.83,-5.59,'冲压车间','#427a5c');
      st('robot',-5.14,-7.72,'车身焊接','#6b7f8a');
      st('machine',-1.79,-8.85,'喷漆涂装','#8a5ac0');
      st('counter',1.79,-8.85,'总装线','#2f6a4a');
      st('shelf',5.14,-7.72,'质检下线','#7a5a3c');
      st('car',7.83,-5.59,'整车交付','#e05a5a');
      for(i=0;i<14;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#8a6236'][i%1]}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('barrel',x,z,{s:1+rnd()*(1-1),color:['#3f7f5f'][i%1]}); }
      for(i=0;i<7;i++){ var a=i/7*Math.PI*2; g.enemy('robot',Math.cos(a)*8,Math.sin(a)*7,{color:'#fbbf24',speed:1.1,r:0.6,kind:'patrol',bx:Math.cos(a+1.4)*11,bz:Math.sin(a+1.4)*9}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1600, rent: 140, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = {
        '冲压车间':[45,8,3,'冲压完成'],'车身焊接':[60,10,4,'焊接完成'],'喷漆涂装':[70,11,5,'涂装完成'],'总装线':[85,13,6,'总装完成'],'质检下线':[100,14,6,'质检完成'],'整车交付':[120,16,7,'交付完成']
      };
      var d = map[o.name]; if (!d) { g.showMsg('这里暂时无法操作'); return; }
      if (o.cool > 0) { g.showMsg(o.name + '冷却中 ' + Math.ceil(o.cool) + 's'); return; }
      o.cool = d[2];
      g.cash += d[0]; g.addScore(d[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(d[3] + '  +¥' + d[0] + '  +' + d[1] + '分');
      if (window.YG) YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往人员，小心碰撞'); },
    onDayEnd: function (g) { var b=Math.round(g.cash*0.03+g.rep*0.6); g.addScore(b); g.showMsg('今日结算 +'+b+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); },
  };
  new M3D.Runner(C);
})();
