(function () {
  'use strict';
  var ID = "glacier-mail-post-3d";
  var M = M3D.models;
  M.g_iceLetter=function(r,o){r.draw("box",{"pos":[0,0.9,0],"scl":[0.95,0.62,0.12],"color":"#e0f7ff","rz":0.35,"emis":0.3});r.draw("box",{"pos":[0,0.9,-0.07],"scl":[0.7,0.08,0.03],"color":"#38bdf8","rz":0.35,"emis":0.5});r.draw("sphere",{"pos":[0,0.9,0],"scl":[0.14,0.14,0.14],"color":"#a3e635","emis":0.7});};
  M.g_frostOwl=function(r,o){r.draw("sphere",{"pos":[0,1.1,0],"scl":[0.75,1.0,0.7],"color":"#e8f4f8"});r.draw("sphere",{"pos":[0,1.75,0],"scl":[0.5,0.45,0.48],"color":"#f4f9fb"});r.draw("sphere",{"pos":[-0.16,1.78,-0.24],"scl":[0.11,0.11,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.16,1.78,-0.24],"scl":[0.11,0.11,0.06],"color":"#ff5b5b","emis":0.7});r.draw("cone",{"pos":[0,1.55,-0.42],"scl":[0.14,0.22,0.14],"color":"#f4c95d","rx":-1.57});};
  M.g_icePostBox=function(r,o){r.draw("box",{"pos":[0,0.9,0],"scl":[0.9,1.8,0.8],"color":"#2f6a8a"});r.draw("box",{"pos":[0,1.85,0],"scl":[1.05,0.25,0.95],"color":"#a8e0f0","emis":0.25});r.draw("box",{"pos":[0,1.35,-0.42],"scl":[0.55,0.12,0.05],"color":"#f4c95d"});r.draw("cyl",{"pos":[0,0.15,0],"scl":[1.0,0.3,1.0],"color":"#a8e0f0"});};
  M.g_sortingDesk=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2.2,1.1,1],"color":"#557361"});r.draw("box",{"pos":[0,1.15,0],"scl":[2.35,0.1,1.15],"color":"#dbeafe"});r.draw("box",{"pos":[-0.55,1.35,0],"scl":[0.55,0.35,0.6],"color":"#fde68a"});r.draw("box",{"pos":[0.5,1.35,0],"scl":[0.55,0.35,0.6],"color":"#a8e0f0"});r.draw("sphere",{"pos":[0,1.75,0],"scl":[0.16,0.16,0.16],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#23414f",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 130,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61009;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_icePostBox", "pine", "ice", "sign"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_icePostBox', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('pine', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 15 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_iceLetter', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_iceLetter', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_frostOwl', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_sortingDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"分拣邮台"});
      g.prop('g_sledRack', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"雪橇架"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集冰封信件  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被霜羽雪鸮撞到  −6'); },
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
