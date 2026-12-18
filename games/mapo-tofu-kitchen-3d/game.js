(function () {
  'use strict';
  var ID = 'mapo-tofu-kitchen-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#3a1a12',
    playerColor: '#fb7185',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 180,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 3101;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = [["oven","#5b6f64"],["counter","#2f6a4a"],["table","#9a6b40"],["barrel","#8a3a2a"]];
      var half = 18.5;
      var sz = 13;
      for (i=0;i<26;i++) { x=(rnd()*2-1)*half; z=(rnd()*2-1)*half; if (Math.hypot(x,z-sz)<3.4) continue; var d=DECO[i%DECO.length]; g.prop(d[0], x, z, {s:0.8+rnd()*0.6, color:d[1]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*(half-0.8); z=(rnd()*2-1)*(half-0.8); if (Math.hypot(x,z-sz)<2.8) { i--; continue; } g.item('gem', x, z, {value:10, color:'#ef4444'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*(half-1.2); z=(rnd()*2-1)*(half-1.2); if (Math.hypot(x,z-sz)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#7c2d12'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得红亮辣椒  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上厨间机械鼠  −6'); }
  };
  new M3D.Runner(C);
})();
