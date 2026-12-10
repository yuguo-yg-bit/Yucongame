(function () {
  'use strict';
  var ID = 'tv-station-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a2740',
    playerColor: '#f4c95d',
    size: 22,
    start: [0, 14],
    speed: 5.0,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.4,
    build: function (g) {
      var seed = 7101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      function st(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.1,name:name,color:color});o.cool=0;return o;}
      st('machine',8.0,-3.6,'新闻采编','#427a5c');
      st('counter',5.5,-6.3,'节目录制','#2f6a4a');
      st('shelf',2.0,-7.8,'演播室','#7a5a3c');
      st('cashier',-2.0,-7.8,'广告招商','#2f6a4a');
      st('sign',-5.5,-6.3,'节目播出','#1f6b45');
      st('building',-8.0,-3.6,'收视调研','#3a5a7a');
      var dc = ["#3f8a5c", "#9a6b40", "#f4c95d", "#8a6236"];
      var dm = ["chair", "table", "lamp", "crate", "barrel"];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*19.0; z=(rnd()*2-1)*19.0; if(Math.hypot(x-0,z-14)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length]}); }
      for(i=0;i<8;i++){ var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*8,Math.sin(a)*7,{color:'#7dd3fc',speed:1.1,r:0.6,kind:'patrol',bx:Math.cos(a+1.4)*11,bz:Math.sin(a+1.4)*9}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1500, rent: 120, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = { '新闻采编':[45,8,0,'新闻采编完成'], '节目录制':[60,10,5,'节目录制完成'], '演播室':[75,12,6,'演播室完成'], '广告招商':[90,14,6,'广告招商完成'], '节目播出':[110,16,7,'节目播出完成'], '收视调研':[55,9,4,'收视调研完成'] };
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