(function () {
  'use strict';
  var ID = "copper-wire-telegraph-3d";
  var M = M3D.models;
  M.telegraphRoll=function(r,o){r.draw('cyl',{pos:[0,0.85,0],scl:[0.55,1.0,0.55],color:'#fef3c7',rz:1.57});r.draw('cyl',{pos:[0,0.85,0],scl:[0.28,1.08,0.28],color:'#d99a4e',rz:1.57});r.draw('box',{pos:[0,0.4,0],scl:[0.8,0.08,0.65],color:'#fde68a',rx:0.3});r.draw('box',{pos:[0,0.75,-0.32],scl:[0.4,0.2,0.04],color:'#b45309'});r.draw('sphere',{pos:[0,1.35,0],scl:[0.16,0.16,0.16],color:'#a3e635',emis:0.5});};
  M.telegraphBot=function(r,o){r.draw('box',{pos:[0,0.9,0],scl:[0.9,1.2,0.8],color:'#475569'});r.draw('box',{pos:[0,1.65,0],scl:[0.75,0.45,0.65],color:'#94a3b8'});r.draw('cyl',{pos:[0,2.0,0],scl:[0.05,0.5,0.05],color:'#d99a4e'});r.draw('sphere',{pos:[0,2.28,0],scl:[0.16,0.16,0.16],color:'#a3e635',emis:0.65});r.draw('box',{pos:[0,1.65,-0.36],scl:[0.5,0.12,0.05],color:'#ff5b5b',emis:0.65});r.draw('cyl',{pos:[-0.55,0.3,0],scl:[0.18,0.6,0.18],color:'#334155'});r.draw('cyl',{pos:[0.55,0.3,0],scl:[0.18,0.6,0.18],color:'#334155'});};
  M.telegraphPole=function(r,o){r.draw('cyl',{pos:[0,1.6,0],scl:[0.18,3.2,0.18],color:'#6b4a2a'});r.draw('box',{pos:[0,2.9,0],scl:[1.8,0.12,0.12],color:'#8a6236'});r.draw('cyl',{pos:[-0.7,3.0,0],scl:[0.16,0.22,0.16],color:'#d99a4e'});r.draw('cyl',{pos:[0.7,3.0,0],scl:[0.16,0.22,0.16],color:'#d99a4e'});r.draw('box',{pos:[0,2.1,-0.14],scl:[0.35,0.4,0.04],color:'#fde68a',emis:0.4});};
  M.telegraphDesk=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#5b3f24'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#d8b98a'});r.draw('box',{pos:[0,1.32,-0.1],scl:[0.9,0.2,0.6],color:'#334155'});r.draw('cyl',{pos:[0,1.5,-0.2],scl:[0.06,0.35,0.06],color:'#d99a4e'});r.draw('sphere',{pos:[0.6,1.42,0.2],scl:[0.2,0.2,0.2],color:'#a3e635',emis:0.5});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#2a3338",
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
      var seed = 41020;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["telegraphPole", "machine", "crate", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('telegraphPole', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('telegraphPole', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('telegraphRoll', x, z, { value: 10, color: '#8a6236' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('telegraphRoll', x, z, { value: 10, color: '#8a6236' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('telegraphBot', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('telegraphDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'发报电键台'});
      g.prop('telegraphDesk', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:'译电归档台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集电报纸卷  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.C.speed = 8.4; setTimeout(function(){g.C.speed = 5.4;}, 6500); g.showMsg('✨ 疾行加速 6.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被电报机偶撞到  −6'); },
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
