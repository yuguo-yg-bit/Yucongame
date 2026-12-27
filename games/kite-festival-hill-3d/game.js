(function () {
  'use strict';
  var ID = "kite-festival-hill-3d";
  var M = M3D.models;
  M.g_silkKite=function(r,o){r.draw("box",{"pos":[0,1.0,0],"scl":[0.95,0.95,0.08],"color":"#f472b6","rz":0.78,"emis":0.25});r.draw("box",{"pos":[0,1.0,0],"scl":[0.95,0.95,0.05],"color":"#fde68a","rz":0.78,"ry":0.78});r.draw("box",{"pos":[0,0.32,-0.55],"scl":[0.05,1.0,0.05],"color":"#a3e635"});r.draw("sphere",{"pos":[0,1.0,0],"scl":[0.16,0.16,0.16],"color":"#f4c95d","emis":0.6});};
  M.g_windImp=function(r,o){r.draw("sphere",{"pos":[0,1.0,0],"scl":[0.85,0.8,0.85],"color":"#a7d8d0","alpha":0.7,"emis":0.2});r.draw("torus",{"pos":[0,1.0,0],"scl":[1.35,0.24,1.35],"color":"#dbeafe","ry":1.57,"emis":0.35});r.draw("sphere",{"pos":[-0.16,1.05,-0.38],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.16,1.05,-0.38],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});};
  M.g_kiteArch=function(r,o){r.draw("cyl",{"pos":[-1.6,1.5,0],"scl":[0.18,3,0.18],"color":"#8a6236"});r.draw("cyl",{"pos":[1.6,1.5,0],"scl":[0.18,3,0.18],"color":"#8a6236"});r.draw("box",{"pos":[0,3.05,0],"scl":[3.6,0.22,0.28],"color":"#a16207"});r.draw("box",{"pos":[0,2.4,0],"scl":[1.1,0.8,0.06],"color":"#f472b6","rz":0.3,"emis":0.2});};
  M.g_windmill=function(r,o){r.draw("cyl",{"pos":[0,1.9,0],"scl":[0.36,3.8,0.36],"color":"#8a6236"});r.draw("box",{"pos":[0,3.9,-0.25],"scl":[0.16,2.6,0.12],"color":"#d8f5df","rz":0.7});r.draw("box",{"pos":[0,3.9,-0.25],"scl":[2.6,0.16,0.12],"color":"#d8f5df","rz":0.7});r.draw("cone",{"pos":[0,4.35,0],"scl":[0.9,0.7,0.9],"color":"#2f6a4a"});};
  M.g_spoolStand=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.5,1.1,1],"color":"#7a5a3c"});r.draw("cyl",{"pos":[-0.35,1.35,0],"scl":[0.5,0.5,0.5],"color":"#d99a4e","rz":1.57});r.draw("cyl",{"pos":[0.4,1.35,0],"scl":[0.38,0.38,0.38],"color":"#f472b6","rz":1.57});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.16,0.16,0.16],"color":"#a3e635","emis":0.6});};
  M.g_kiteRack=function(r,o){r.draw("box",{"pos":[0,0.7,0],"scl":[2.2,1.4,0.4],"color":"#8a6236"});r.draw("box",{"pos":[-0.6,1.25,-0.25],"scl":[0.65,0.7,0.05],"color":"#38bdf8","rz":0.5,"emis":0.25});r.draw("box",{"pos":[0.15,1.25,-0.25],"scl":[0.65,0.7,0.05],"color":"#fde68a","rz":-0.4,"emis":0.25});r.draw("box",{"pos":[0.8,1.25,-0.25],"scl":[0.55,0.6,0.05],"color":"#f472b6","rz":0.4,"emis":0.25});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#2b4a3a",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 134,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61002;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_kiteArch", "g_windmill", "fence", "tree"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_kiteArch', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_windmill', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 17 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_silkKite', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_silkKite', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_windImp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_spoolStand', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"绕线轴架"});
      g.prop('g_kiteRack', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"纸鸢展架"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集彩绸纸鸢  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.C.speed=8.4; setTimeout(function(){g.C.speed=5.4;}, 6500); g.showMsg('⚡ 疾行加速 6.5 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被旋风小怪撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  window.__YG_GAME = game;
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
