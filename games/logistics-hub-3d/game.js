(function () {
  'use strict';
  var ID = 'logistics-hub-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2a3040', playerColor: '#fbbf24',
    size: 22, start: [0, 14], speed: 5.0, jump: false,
    goal: 0, timeLimit: 0, camDist: 6.4,
    build: function (g) {
      var seed = 4159; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      function st(model,x,z,name,color){ var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.1,name:name,color:color}); o.cool=0; return o; }
      st('bin',8.0,-3.6,'包裹收件','#427a5c');
      st('shelf',5.5,-6.3,'智能分拣','#2f6a4a');
      st('crate',2.0,-7.8,'装车发运','#7a5a3c');
      st('cashier',-2.0,-7.8,'客户下单','#2f6a4a');
      st('sign',-5.5,-6.3,'路线调度','#1f6b45');
      st('building',-8.0,-3.6,'仓储入库','#3a5a7a');
      var dc = ["#8a6236", "#6b7280", "#4a5a7a", "#3f7f5f"], dm = ["crate", "barrel", "machine", "chair"];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-0,z-14)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length]}); }
      for(i=0;i<8;i++){ var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*8,Math.sin(a)*7,{color:'#7dd3fc',speed:1.1,r:0.6,kind:'patrol',bx:Math.cos(a+1.4)*11,bz:Math.sin(a+1.4)*9}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1500, rent: 120, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = {'包裹收件':[45,8,2,'收件完成'],'智能分拣':[60,10,5,'分拣完成'],'装车发运':[75,12,6,'发运完成'],'客户下单':[90,14,6,'下单完成'],'路线调度':[110,16,7,'调度完成'],'仓储入库':[55,9,4,'入库完成']};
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
