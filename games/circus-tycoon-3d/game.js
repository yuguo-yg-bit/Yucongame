(function () {
  'use strict';
  var ID = 'circus-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a3a5c', playerColor: '#f4c95d', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: false, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
  var seed=6101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    { var o=g.prop('sign',-8,-6,{interact:true,radius:3.0,s:1.15,name:'票务销售',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('ring',-4,-9,{interact:true,radius:3.0,s:1.15,name:'节目排练',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('table',0,-10,{interact:true,radius:3.0,s:1.15,name:'动物护理',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('flag',4,-9,{interact:true,radius:3.0,s:1.15,name:'舞台搭建',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('counter',8,-6,{interact:true,radius:3.0,s:1.15,name:'餐饮供应',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('robot',0,-3,{interact:true,radius:3.0,s:1.15,name:'安保巡逻',color:'#2f6a4a'}); o.cool=0; }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('cone',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<2;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('wheel',x,z,{s:(0.9+rnd()*(1.0-0.9)),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#3b2b45',speed:1.4,r:0.8,kind:'chase'}); }
    },
    onInteract: function (g, o) {
      var gain = GAINS[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('安保') >= 0 || o.name.indexOf('护理') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAINS = {'票务销售':65, '节目排练':70, '动物护理':55, '舞台搭建':60, '餐饮供应':50, '安保巡逻':40};
  new M3D.Runner(C);
})();
