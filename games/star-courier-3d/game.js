(function () {
  'use strict';
  var ID = 'star-courier-3d';
  var M = M3D.models;
  M.parcelPod=function(r,o){var c=o.color||'#fde68a';r.draw('box',{pos:[0,0.75,0],scl:[0.5,0.5,0.5],color:c,emis:.22});r.draw('box',{pos:[0,0.75,0],scl:[0.56,0.12,0.56],color:'#b45309'});r.draw('cyl',{pos:[0,1.18,0],scl:[0.05,0.4,0.05],color:'#d8e8dd'});r.draw('sphere',{pos:[0,1.42,0],scl:[0.14,0.14,0.14],color:'#7dd3fc',emis:.5});r.draw('box',{pos:[0,0.42,0],scl:[0.62,0.06,0.46],color:'#475569'});};
M.drone=function(r,o){var c=o.color||'#9fb8c8';r.draw('sphere',{pos:[0,1.0,0],scl:[0.72,0.5,0.72],color:c});r.draw('sphere',{pos:[0,0.88,-0.3],scl:[0.24,0.24,0.16],color:'#ff5b5b',emis:.65});r.draw('torus',{pos:[-0.58,1.22,0],scl:[0.5,0.14,0.5],color:'#64748b'});r.draw('torus',{pos:[0.58,1.22,0],scl:[0.5,0.14,0.5],color:'#64748b'});r.draw('cyl',{pos:[0,0.62,0],scl:[0.16,0.3,0.16],color:'#334155'});};
M.satellite=function(r,o){r.draw('box',{pos:[0,1.4,0],scl:[0.7,0.7,0.7],color:'#cbd5e1'});r.draw('box',{pos:[-0.85,1.4,0],scl:[1.1,0.06,0.5],color:'#38bdf8',alpha:.85,emis:.2});r.draw('box',{pos:[0.85,1.4,0],scl:[1.1,0.06,0.5],color:'#38bdf8',alpha:.85,emis:.2});r.draw('cone',{pos:[0,1.05,0],scl:[0.4,0.4,0.4],color:'#94a3b8'});r.draw('sphere',{pos:[0,1.85,0],scl:[0.16,0.16,0.16],color:'#fde68a',emis:.6});};
M.terminal=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.0,1.1,0.8],color:o.color||'#334155'});r.draw('box',{pos:[0,1.35,0],scl:[0.9,0.55,0.12],color:'#0f172a'});r.draw('box',{pos:[0,1.36,-0.08],scl:[0.66,0.08,0.04],color:'#7dd3fc',emis:.55});r.draw('box',{pos:[0,1.14,-0.42],scl:[0.64,0.1,0.05],color:'#a3e635',emis:.4});};
  var C = {
    id: ID,
    mode: 'first',
    ground: '#0b1424',
    playerColor: '#7dd3fc',
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 155,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 21001;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["star", "crystal", "satellite", "rock", "lamp"];
      var DECOC = ["#fde68a", "#38bdf8", "#94a3b8", "#475569", "#7dd3fc"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('machine', -13, -11, {s:1.3,color:'#1e3a5f',solid:true,sw:1.3,sd:1.0});
g.prop('machine', 13, -9, {s:1.3,color:'#1e3a5f',solid:true,sw:1.3,sd:1.0});
g.prop('crate', -14, 4, {s:1.4,color:'#475569',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 12, 6, {s:1.4,color:'#475569',solid:true,sw:1.0,sd:1.0});
g.prop('crate', -11, -3, {s:1.4,color:'#475569',solid:true,sw:1.0,sd:1.0});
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
        g.item('parcelPod', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('parcelPod', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('drone', x, z, {speed:1.7, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#9fb8c8'});
    }
      g.prop('terminal', -8, 8, {s:1.1,interact:true,radius:2.9,color:'#1e40af',name:'星际邮筒'});
g.prop('terminal', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#0f766e',name:'信号中继台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('送达星际邮包  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被巡航无人机撞到  −6'); },
    onInteract: function (g, n) {
      g.addScore(8);
      g.showMsg(n.name + ' 完成  +8');
    }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
