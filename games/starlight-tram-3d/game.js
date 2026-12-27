(function () {
  'use strict';
  var ID = "starlight-tram-3d";
  var M = M3D.models;
  M.g_tramTicket=function(r,o){r.draw("box",{"pos":[0,1.0,0],"scl":[0.9,0.55,0.06],"color":"#fde68a","rz":0.3,"emis":0.4});r.draw("box",{"pos":[0,1.0,-0.04],"scl":[0.62,0.14,0.03],"color":"#2f6a4a","rz":0.3});r.draw("sphere",{"pos":[0.32,1.12,-0.05],"scl":[0.12,0.12,0.06],"color":"#a3e635","emis":0.7});};
  M.g_signalDrone=function(r,o){r.draw("sphere",{"pos":[0,1.2,0],"scl":[1.05,0.35,1.05],"color":"#7d8f95"});r.draw("box",{"pos":[0,1.5,0],"scl":[0.65,0.45,0.6],"color":"#334155"});r.draw("sphere",{"pos":[0,1.52,-0.32],"scl":[0.18,0.12,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[-0.5,1.0,0],"scl":[0.2,0.2,0.2],"color":"#f4c95d","emis":0.5});r.draw("sphere",{"pos":[0.5,1.0,0],"scl":[0.2,0.2,0.2],"color":"#f4c95d","emis":0.5});};
  M.g_tramStop=function(r,o){r.draw("box",{"pos":[0,0.3,0],"scl":[3.6,0.6,1.3],"color":"#6d8a78"});r.draw("cyl",{"pos":[-1.4,1.8,0],"scl":[0.12,3,0.12],"color":"#94a3b8"});r.draw("cyl",{"pos":[1.4,1.8,0],"scl":[0.12,3,0.12],"color":"#94a3b8"});r.draw("box",{"pos":[0,3.2,0],"scl":[3.4,0.3,1.5],"color":"#2f6a4a"});r.draw("sphere",{"pos":[0,2.75,0],"scl":[0.36,0.36,0.08],"color":"#7dd3fc","emis":0.5});};
  M.g_trackSignal=function(r,o){r.draw("cyl",{"pos":[0,1.5,0],"scl":[0.12,3,0.12],"color":"#475569"});r.draw("box",{"pos":[0,2.8,0],"scl":[0.55,1.0,0.35],"color":"#1e293b"});r.draw("sphere",{"pos":[0,3.0,-0.2],"scl":[0.14,0.14,0.06],"color":"#4ade80","emis":0.7});r.draw("sphere",{"pos":[0,2.55,-0.2],"scl":[0.14,0.14,0.06],"color":"#f4c95d","emis":0.4});};
  M.g_dispatchBooth=function(r,o){r.draw("box",{"pos":[0,1.2,0],"scl":[1.8,2.4,1.5],"color":"#2f6a4a"});r.draw("box",{"pos":[0,1.5,-0.78],"scl":[1.3,1.0,0.06],"color":"#7dd3fc","emis":0.3});r.draw("box",{"pos":[0,2.5,0],"scl":[2.1,0.22,1.8],"color":"#1d4a34"});r.draw("sphere",{"pos":[0,3.0,0],"scl":[0.18,0.18,0.18],"color":"#f4c95d","emis":0.6});};
  M.g_tramCar=function(r,o){r.draw("box",{"pos":[0,1.0,0],"scl":[1.8,1.6,4.4],"color":"#e0a34e"});r.draw("box",{"pos":[0,1.65,0],"scl":[1.65,0.85,3.8],"color":"#bfe8d0","alpha":0.8});r.draw("box",{"pos":[0,0.45,0],"scl":[1.6,0.3,4.0],"color":"#334155"});r.draw("sphere",{"pos":[0,1.8,-2.22],"scl":[0.22,0.22,0.08],"color":"#fff3b0","emis":0.7});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1e2c3a",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 132,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61006;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_tramStop", "g_trackSignal", "lamp", "crate"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_tramStop', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_trackSignal', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 16 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_tramTicket', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_tramTicket', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_signalDrone', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_dispatchBooth', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"调度亭"});
      g.prop('g_tramCar', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"星轨电车"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集星轨车票  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.C.speed=8.4; setTimeout(function(){g.C.speed=5.4;}, 6500); g.showMsg('⚡ 疾行加速 6.5 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被信号无人机撞到  −6'); },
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
