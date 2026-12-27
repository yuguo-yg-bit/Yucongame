(function () {
  'use strict';
  var ID = "copper-bell-caravan-3d";
  var M = M3D.models;
  M.copperBell=function(r,o){r.draw('cone',{pos:[0,0.85,0],scl:[0.7,0.75,0.7],color:'#d99a4e',emis:0.2});r.draw('torus',{pos:[0,0.48,0],scl:[0.68,0.68,0.68],color:'#b45309'});r.draw('sphere',{pos:[0,0.38,0],scl:[0.18,0.22,0.18],color:'#fde68a',emis:0.5});r.draw('sphere',{pos:[0,1.28,0],scl:[0.16,0.16,0.16],color:'#f4c95d',emis:0.5});r.draw('box',{pos:[0,0.2,0],scl:[0.55,0.08,0.55],color:'#7c4a1e'});};
  M.sandScorpion=function(r,o){r.draw('sphere',{pos:[0,0.5,0],scl:[0.9,0.45,0.65],color:'#8a4b2a'});r.draw('cyl',{pos:[0.65,0.72,0],scl:[0.22,0.9,0.22],color:'#a16207',rx:-0.8});r.draw('sphere',{pos:[0.9,1.05,0],scl:[0.28,0.28,0.28],color:'#b45309'});r.draw('cone',{pos:[1.1,0.98,0],scl:[0.18,0.42,0.18],color:'#f59e0b',rz:-0.6});r.draw('box',{pos:[-0.4,0.35,-0.32],scl:[0.4,0.08,0.12],color:'#6b3418',ry:0.4});r.draw('box',{pos:[-0.4,0.35,0.32],scl:[0.4,0.08,0.12],color:'#6b3418',ry:-0.4});r.draw('sphere',{pos:[0.85,1.12,-0.1],scl:[0.06,0.06,0.05],color:'#ff5b5b',emis:0.6});};
  M.tent=function(r,o){r.draw('cone',{pos:[0,1.2,0],scl:[2.3,2.4,2.3],color:'#c2784a'});r.draw('cyl',{pos:[0,0.1,0],scl:[2.4,0.2,2.4],color:'#8a6236'});r.draw('box',{pos:[0,0.8,-1.15],scl:[0.7,1.4,0.06],color:'#3f2a18'});r.draw('sphere',{pos:[0,2.5,0],scl:[0.18,0.18,0.18],color:'#f4c95d',emis:0.6});r.draw('cone',{pos:[1.1,1.7,0.5],scl:[0.24,0.7,0.24],color:'#a16207'});};
  M.caravanDesk=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#7c4a1e'});r.draw('box',{pos:[0,1.15,0],scl:[2.0,0.12,1.15],color:'#d99a4e'});r.draw('box',{pos:[0,1.45,-0.25],scl:[0.9,0.55,0.08],color:'#fde68a',emis:0.3});r.draw('sphere',{pos:[0.6,1.42,0.2],scl:[0.22,0.28,0.22],color:'#f4c95d',emis:0.45});r.draw('cyl',{pos:[-0.7,1.5,0.2],scl:[0.12,0.6,0.12],color:'#b45309'});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#4a3a24",
    playerColor: "#f4c95d",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 136,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41004;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["tent", "crate", "lamp", "rock"];
      var DECOC = ["#c2784a", "#8a6236", "#f4c95d", "#9c7b56"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('tent', -12, -10, {s:1.3, color:'#c2784a', solid:true, sw:1.2, sd:1.2});
      g.prop('tent', 12, -9, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', -13, 5, {s:1.4, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', 12, 6, {s:1.4, color:'#9c7b56', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 18 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('copperBell', x, z, { value: 10, color: '#c2784a' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('copperBell', x, z, { value: 10, color: '#c2784a' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('sandScorpion', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#8a6236' });
      }
      g.prop('caravanDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#c2784a', name:'商队货单'});
      g.prop('caravanDesk', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'驼铃驿站'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集古铜铃铛  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.invuln = 2.6; var p=g.player; g.enemies.forEach(function(e){var dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1; e.x+=dx/d*3.6; e.z+=dz/d*3.6;}); g.showMsg('✨ 震退周围敌人！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被沙丘蝎影撞到  −6'); },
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
