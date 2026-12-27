(function () {
  'use strict';
  var ID = "pottery-kiln-village-3d";
  var M = M3D.models;
  M.g_clayVase=function(r,o){r.draw("sphere",{"pos":[0,0.62,0],"scl":[0.75,0.9,0.75],"color":"#c97b4f"});r.draw("cyl",{"pos":[0,1.25,0],"scl":[0.42,0.45,0.42],"color":"#c97b4f"});r.draw("torus",{"pos":[0,1.45,0],"scl":[0.44,0.09,0.44],"color":"#e8a87c"});r.draw("sphere",{"pos":[0,1.6,0],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.65});};
  M.g_kilnEmber=function(r,o){r.draw("octa",{"pos":[0,1.0,0],"scl":[0.9,1.3,0.9],"color":"#e2552f","emis":0.55});r.draw("sphere",{"pos":[0,1.05,-0.4],"scl":[0.12,0.12,0.06],"color":"#fff3b0","emis":0.8});r.draw("sphere",{"pos":[-0.18,1.05,-0.32],"scl":[0.08,0.08,0.05],"color":"#12251a"});r.draw("sphere",{"pos":[0.18,1.05,-0.32],"scl":[0.08,0.08,0.05],"color":"#12251a"});};
  M.g_dragonKiln=function(r,o){r.draw("sphere",{"pos":[0,1.0,0],"scl":[2.4,1.8,2.2],"color":"#8a5a34"});r.draw("box",{"pos":[0,1.1,-1.1],"scl":[1.2,1.1,0.15],"color":"#0c2418","emis":0.4});r.draw("box",{"pos":[0,1.0,-1.2],"scl":[0.95,0.75,0.08],"color":"#e2552f","emis":0.65});r.draw("cyl",{"pos":[0,2.3,0],"scl":[0.75,0.7,0.75],"color":"#5b3f24"});r.draw("sphere",{"pos":[0,2.8,0],"scl":[0.18,0.18,0.18],"color":"#f4c95d","emis":0.6});};
  M.g_clayShelf=function(r,o){r.draw("box",{"pos":[0,1.1,0],"scl":[2.0,2.2,0.6],"color":"#7a5a3c"});r.draw("box",{"pos":[0,0.65,-0.35],"scl":[1.8,0.08,0.05],"color":"#c69a5c"});r.draw("box",{"pos":[0,1.35,-0.35],"scl":[1.8,0.08,0.05],"color":"#c69a5c"});r.draw("sphere",{"pos":[-0.5,0.95,-0.4],"scl":[0.25,0.35,0.25],"color":"#c97b4f"});r.draw("sphere",{"pos":[0.45,1.65,-0.4],"scl":[0.25,0.35,0.25],"color":"#e8a87c"});};
  M.g_wheelBench=function(r,o){r.draw("box",{"pos":[0,0.45,0],"scl":[1.6,0.9,1.4],"color":"#7a5a3c"});r.draw("cyl",{"pos":[0,1.0,0],"scl":[0.95,0.18,0.95],"color":"#557361"});r.draw("sphere",{"pos":[0,1.4,0],"scl":[0.35,0.45,0.35],"color":"#c97b4f"});r.draw("sphere",{"pos":[0,1.9,0],"scl":[0.14,0.14,0.14],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#3b2f28",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 136,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61019;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_dragonKiln", "g_clayShelf", "crate", "fence"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_dragonKiln', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_clayShelf', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_clayVase', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_clayVase', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_kilnEmber', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_wheelBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"拉坯陶轮"});
      g.prop('g_glazeTable', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"施釉台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集素烧陶瓶  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){var dx=e.x-g.player.x,dz=e.z-g.player.z,d=Math.hypot(dx,dz)||1;e.x=Math.max(-18,Math.min(18,e.x+dx/d*7));e.z=Math.max(-18,Math.min(18,e.z+dz/d*7));}); g.showMsg('💥 冲击波震退周围敌人！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被窑火余烬撞到  −6'); },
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
