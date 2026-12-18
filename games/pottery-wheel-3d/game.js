(function () {
  'use strict';
  var ID = 'pottery-wheel-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2a1e',
    playerColor: '#d9a066',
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
      var seed = 4414;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = [["table","#9a6b40"],["shelf","#7a5a3c"],["barrel","#8a6236"],["crate","#8a6236"]];
      var half = 18.5;
      var sz = 13;
      for (i=0;i<26;i++) { x=(rnd()*2-1)*half; z=(rnd()*2-1)*half; if (Math.hypot(x,z-sz)<3.4) continue; var d=DECO[i%DECO.length]; g.prop(d[0], x, z, {s:0.8+rnd()*0.6, color:d[1]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*(half-0.8); z=(rnd()*2-1)*(half-0.8); if (Math.hypot(x,z-sz)<2.8) { i--; continue; } g.item('gem', x, z, {value:10, color:'#d9a066'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*(half-1.2); z=(rnd()*2-1)*(half-1.2); if (Math.hypot(x,z-sz)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#b8c8cc'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得陶土宝珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上拉坯机甲  −6'); }
  };
  new M3D.Runner(C);
})();
