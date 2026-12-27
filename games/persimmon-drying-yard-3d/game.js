(function () {
  'use strict';
  var ID = "persimmon-drying-yard-3d";
  var M = M3D.models;
  M.persimmonString=function(r,o){r.draw('box',{pos:[0,1.25,0],scl:[1.0,0.06,0.06],color:'#a16207'});r.draw('sphere',{pos:[-0.28,0.92,0],scl:[0.38,0.4,0.38],color:'#f97316'});r.draw('sphere',{pos:[0.28,0.92,0],scl:[0.38,0.4,0.38],color:'#fb923c'});r.draw('sphere',{pos:[0,0.55,0],scl:[0.38,0.4,0.38],color:'#ea580c'});r.draw('box',{pos:[-0.28,0.92,-0.2],scl:[0.18,0.1,0.06],color:'#15803d'});r.draw('sphere',{pos:[0,0.55,-0.28],scl:[0.16,0.06,0.16],color:'#fffbeb',emis:0.3});};
  M.yardSparrow=function(r,o){r.draw('sphere',{pos:[0,0.9,0],scl:[0.55,0.5,0.5],color:'#92400e'});r.draw('sphere',{pos:[0,1.2,-0.22],scl:[0.34,0.32,0.32],color:'#b45309'});r.draw('cone',{pos:[0,1.18,-0.55],scl:[0.16,0.3,0.16],color:'#f59e0b',rx:-1.57});r.draw('box',{pos:[-0.52,1.0,0],scl:[0.65,0.08,0.35],color:'#d97706',rz:0.4});r.draw('box',{pos:[0.52,1.0,0],scl:[0.65,0.08,0.35],color:'#d97706',rz:-0.4});r.draw('sphere',{pos:[-0.12,1.24,-0.38],scl:[0.06,0.06,0.04],color:'#111827'});};
  M.dryingRack=function(r,o){r.draw('cyl',{pos:[-1.0,1.0,0],scl:[0.12,2.0,0.12],color:'#6b4a2a'});r.draw('cyl',{pos:[1.0,1.0,0],scl:[0.12,2.0,0.12],color:'#6b4a2a'});r.draw('box',{pos:[0,1.95,0],scl:[2.2,0.1,0.12],color:'#8a6236'});r.draw('sphere',{pos:[-0.5,1.35,0],scl:[0.32,0.34,0.32],color:'#ea580c'});r.draw('sphere',{pos:[0,1.35,0],scl:[0.32,0.34,0.32],color:'#f97316'});r.draw('sphere',{pos:[0.5,1.35,0],scl:[0.32,0.34,0.32],color:'#fb923c'});};
  M.persimmonTable=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.1],color:'#8a6236'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.25],color:'#d8b98a'});r.draw('cyl',{pos:[-0.45,1.4,0],scl:[0.45,0.45,0.45],color:'#a16207'});r.draw('sphere',{pos:[0.45,1.4,0],scl:[0.32,0.32,0.32],color:'#f97316',emis:0.2});r.draw('sphere',{pos:[0,1.45,0.3],scl:[0.22,0.22,0.22],color:'#fb923c',emis:0.2});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#4b3820",
    playerColor: "#fb923c",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 140,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41006;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["dryingRack", "tree", "crate", "lamp"];
      var DECOC = ["#b45309", "#ea580c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('dryingRack', -12, -10, {s:1.3, color:'#b45309', solid:true, sw:1.2, sd:1.2});
      g.prop('dryingRack', 12, -9, {s:1.3, color:'#ea580c', solid:true, sw:1.2, sd:1.2});
      g.prop('dryingRack', -13, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('dryingRack', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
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
        g.item('persimmonString', x, z, { value: 10, color: '#b45309' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('persimmonString', x, z, { value: 10, color: '#b45309' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('yardSparrow', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#ea580c' });
      }
      g.prop('persimmonTable', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#b45309', name:'削皮晾晒台'});
      g.prop('persimmonTable', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#ea580c', name:'霜糖收集筐'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集霜糖柿饼  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5800); g.showMsg('✨ 定身全场 5.8 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被晒院雀影撞到  −6'); },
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
