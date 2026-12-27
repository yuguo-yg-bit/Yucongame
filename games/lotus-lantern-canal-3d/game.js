(function () {
  'use strict';
  var ID = "lotus-lantern-canal-3d";
  var M = M3D.models;
  M.g_lotusLamp=function(r,o){r.draw("sphere",{"pos":[0,0.62,0],"scl":[0.85,0.3,0.85],"color":"#34d399","emis":0.25});r.draw("sphere",{"pos":[0,0.85,0],"scl":[0.62,0.45,0.62],"color":"#fde68a","emis":0.55});r.draw("sphere",{"pos":[0,1.15,0],"scl":[0.16,0.16,0.16],"color":"#f4c95d","emis":0.7});};
  M.g_canalEel=function(r,o){r.draw("cyl",{"pos":[0,0.55,0],"scl":[0.5,1.8,0.5],"color":"#166b6b","rz":1.3});r.draw("sphere",{"pos":[-0.75,0.72,0],"scl":[0.45,0.38,0.38],"color":"#1f8a80"});r.draw("sphere",{"pos":[-0.95,0.8,-0.22],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[-0.95,0.8,0.22],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});r.draw("torus",{"pos":[0.65,0.4,0],"scl":[0.55,0.14,0.55],"color":"#4fd1c5","ry":1.57});};
  M.g_stoneBridge=function(r,o){r.draw("box",{"pos":[0,0.6,0],"scl":[4.2,0.4,1.4],"color":"#9aab9e"});r.draw("box",{"pos":[0,1.05,-0.7],"scl":[4.2,0.5,0.18],"color":"#b8c9bd"});r.draw("box",{"pos":[0,1.05,0.7],"scl":[4.2,0.5,0.18],"color":"#b8c9bd"});r.draw("cyl",{"pos":[-1.8,0.3,0],"scl":[0.6,0.6,0.6],"color":"#6d8a78"});r.draw("cyl",{"pos":[1.8,0.3,0],"scl":[0.6,0.6,0.6],"color":"#6d8a78"});};
  M.g_lotusPad=function(r,o){r.draw("cyl",{"pos":[0,0.1,0],"scl":[1.6,0.08,1.6],"color":"#2f8f5b"});r.draw("sphere",{"pos":[0,0.42,0],"scl":[0.65,0.45,0.65],"color":"#f9a8d4","emis":0.2});r.draw("sphere",{"pos":[0,0.55,0],"scl":[0.2,0.2,0.2],"color":"#f4c95d","emis":0.5});};
  M.g_lanternDock=function(r,o){r.draw("box",{"pos":[0,0.35,0],"scl":[2,0.7,1.5],"color":"#6d8a78"});r.draw("cyl",{"pos":[-0.6,1.1,0],"scl":[0.1,1.5,0.1],"color":"#8a6236"});r.draw("sphere",{"pos":[-0.6,1.9,0],"scl":[0.32,0.38,0.32],"color":"#fde68a","emis":0.65});r.draw("sphere",{"pos":[0.6,1.1,0],"scl":[0.35,0.2,0.35],"color":"#34d399","emis":0.3});};
  M.g_canalPavilion=function(r,o){r.draw("box",{"pos":[0,0.25,0],"scl":[3.2,0.5,3.2],"color":"#8a9e92"});r.draw("cyl",{"pos":[-1.3,1.6,-1.3],"scl":[0.18,2.6,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[1.3,1.6,-1.3],"scl":[0.18,2.6,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[-1.3,1.6,1.3],"scl":[0.18,2.6,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[1.3,1.6,1.3],"scl":[0.18,2.6,0.18],"color":"#7a3f2a"});r.draw("cone",{"pos":[0,3.3,0],"scl":[3.8,0.9,3.8],"color":"#2f6a4a"});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1c3b3a",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 138,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61004;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_stoneBridge", "g_lotusPad", "water", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_stoneBridge', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_lotusPad', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_lotusLamp', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_lotusLamp', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_canalEel', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_lanternDock', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"放灯石埠"});
      g.prop('g_canalPavilion', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"临水亭"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集莲花水灯  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){var dx=e.x-g.player.x,dz=e.z-g.player.z,d=Math.hypot(dx,dz)||1;e.x=Math.max(-18,Math.min(18,e.x+dx/d*7));e.z=Math.max(-18,Math.min(18,e.z+dz/d*7));}); g.showMsg('💥 冲击波震退周围敌人！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被水巷鳗影撞到  −6'); },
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
