(function () {
  'use strict';
  var ID = "sailcloth-loft-3d";
  var M = M3D.models;
  M.sailRoll=function(r,o){r.draw('cyl',{pos:[0,0.8,0],scl:[0.7,1.0,0.7],color:'#f1f5f9',rz:1.57});r.draw('cyl',{pos:[0,0.8,0],scl:[0.45,1.08,0.45],color:'#e2e8f0',rz:1.57});r.draw('torus',{pos:[-0.5,0.8,0],scl:[0.72,0.72,0.72],color:'#38bdf8',ry:1.57,emis:0.3});r.draw('torus',{pos:[0.5,0.8,0],scl:[0.72,0.72,0.72],color:'#94a3b8',ry:1.57});r.draw('box',{pos:[0,0.35,0],scl:[0.9,0.08,0.9],color:'#8a6236'});};
  M.sewingBot=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.1,1.1,0.8],color:'#64748b'});r.draw('box',{pos:[0,1.25,-0.1],scl:[1.0,0.35,0.55],color:'#cbd5e1'});r.draw('cyl',{pos:[0,1.65,0.15],scl:[0.12,0.7,0.12],color:'#94a3b8'});r.draw('cone',{pos:[0,1.15,-0.5],scl:[0.14,0.45,0.14],color:'#38bdf8',rx:1.57,emis:0.55});r.draw('sphere',{pos:[-0.2,0.95,-0.42],scl:[0.08,0.08,0.05],color:'#ff5b5b',emis:0.65});r.draw('sphere',{pos:[0.2,0.95,-0.42],scl:[0.08,0.08,0.05],color:'#ff5b5b',emis:0.65});};
  M.sailMast=function(r,o){r.draw('cyl',{pos:[0,1.8,0],scl:[0.18,3.6,0.18],color:'#8a6236'});r.draw('box',{pos:[0.75,2.0,0],scl:[1.4,2.4,0.08],color:'#f1f5f9',rz:0.05});r.draw('box',{pos:[0.75,2.0,0.06],scl:[0.2,2.4,0.04],color:'#38bdf8'});r.draw('box',{pos:[0,3.4,0],scl:[2.0,0.1,0.1],color:'#64748b'});r.draw('sphere',{pos:[0,3.7,0],scl:[0.16,0.16,0.16],color:'#f4c95d',emis:0.55});};
  M.sewBench=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#7a5a3c'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#e2e8f0'});r.draw('box',{pos:[0,1.45,0],scl:[1.2,0.06,0.7],color:'#f8fafc'});r.draw('cyl',{pos:[0.65,1.45,-0.2],scl:[0.25,0.4,0.25],color:'#38bdf8',emis:0.3});r.draw('cyl',{pos:[-0.65,1.4,0.2],scl:[0.2,0.3,0.2],color:'#94a3b8'});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#2b4150",
    playerColor: "#38bdf8",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 134,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41016;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["sailMast", "crate", "table", "lamp"];
      var DECOC = ["#e2e8f0", "#8a6236", "#9a6b40", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('sailMast', -13, -10, {s:1.2, color:'#e2e8f0', solid:true, sw:1.2, sd:1.2});
      g.prop('sailMast', 13, -9, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', -12, 6, {s:1.3, color:'#9a6b40', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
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
        g.item('sailRoll', x, z, { value: 10, color: '#e2e8f0' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('sailRoll', x, z, { value: 10, color: '#e2e8f0' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('sewingBot', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#8a6236' });
      }
      g.prop('sewBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#e2e8f0', name:'裁帆案台'});
      g.prop('sewBench', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'缝线机台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集帆布卷  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.invuln = 2.6; var p=g.player; g.enemies.forEach(function(e){var dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1; e.x+=dx/d*3.6; e.z+=dz/d*3.6;}); g.showMsg('✨ 震退周围敌人！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被缝纫机偶撞到  −6'); },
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
