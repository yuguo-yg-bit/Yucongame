(function () {
  'use strict';
  var ID = 'cruise-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f4e63', playerColor: '#67e8f9', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: false, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2200, rent: 200, rep: 50 },
    build: function (g) {
  var seed=6202; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    { var o=g.prop('bed',-8,-6,{interact:true,radius:3.0,s:1.15,name:'客房服务',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('oven',-4,-9,{interact:true,radius:3.0,s:1.15,name:'餐厅运营',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('wheel',0,-10,{interact:true,radius:3.0,s:1.15,name:'甲板娱乐',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('sign',4,-9,{interact:true,radius:3.0,s:1.15,name:'航道管理',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('cashier',8,-6,{interact:true,radius:3.0,s:1.15,name:'港口对接',color:'#2f6a4a'}); o.cool=0; }
    { var o=g.prop('robot',0,-3,{interact:true,radius:3.0,s:1.15,name:'救生安全',color:'#2f6a4a'}); o.cool=0; }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#5f9a7a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#8a6236'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(3+rnd()*(6-3)),color:['#2b8fb3'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.4,r:0.85,kind:'chase'}); }
    },
    onInteract: function (g, o) {
      var gain = GAINS[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('救生') >= 0 || o.name.indexOf('安全') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 22 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAINS = {'客房服务':70, '餐厅运营':65, '甲板娱乐':60, '航道管理':55, '港口对接':60, '救生安全':40};
  new M3D.Runner(C);
})();
