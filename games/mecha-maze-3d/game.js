(function () {
  'use strict';
  var ID = 'mecha-maze-3d';
  var M = M3D.models;
  M.mecha=function(r,o){var c=o.color||'#38bdf8';r.draw('box',{pos:[-0.24,0.36,0],scl:[0.26,0.72,0.34],color:'#334155'});r.draw('box',{pos:[0.24,0.36,0],scl:[0.26,0.72,0.34],color:'#334155'});r.draw('box',{pos:[0,1.02,0],scl:[0.82,0.72,0.56],color:c});r.draw('box',{pos:[0,1.04,-0.3],scl:[0.4,0.2,0.08],color:'#a3e635',emis:.5});r.draw('box',{pos:[-0.6,1.0,0],scl:[0.24,0.7,0.26],color:'#475569'});r.draw('box',{pos:[0.6,1.0,0],scl:[0.24,0.7,0.26],color:'#475569'});r.draw('sphere',{pos:[0,1.56,0],scl:[0.46,0.42,0.42],color:'#64748b'});r.draw('sphere',{pos:[0,1.58,-0.22],scl:[0.2,0.12,0.06],color:'#f43f5e',emis:.6});};
M.core=function(r,o){r.draw('octa',{pos:[0,0.7,0],scl:[0.5,0.72,0.5],color:o.color||'#38bdf8',emis:.5});r.draw('torus',{pos:[0,0.7,0],scl:[0.55,0.55,0.55],color:'#e2e8f0'});};
M.terminal=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.0,1.1,0.8],color:o.color||'#334155'});r.draw('box',{pos:[0,1.35,0],scl:[0.9,0.55,0.12],color:'#0f172a'});r.draw('box',{pos:[0,1.36,-0.08],scl:[0.66,0.08,0.04],color:'#7dd3fc',emis:.55});r.draw('box',{pos:[0,1.14,-0.42],scl:[0.64,0.1,0.05],color:'#a3e635',emis:.4});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1a1f2b',
    playerColor: '#38bdf8',
    playerModel: 'mecha',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 6.2,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 78,
    build: function (g) {
      var seed = 21009;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["machine", "lamp", "crate", "crystal", "sign"];
      var DECOC = ["#475569", "#38bdf8", "#334155", "#7dd3fc", "#a3e635"];
      for (i = 0; i < 18; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      for (var mi=0; mi<4; mi++) { var rowZ = [-11,-5,1,7][mi]; for (var mj=-14; mj<=14; mj+=4) { if ((mj + rowZ) % 12 === 0) continue; if (rowZ === 7 && Math.abs(mj) < 3) continue; g.prop('machine', mj, rowZ, {s:1.2, color:'#475569', solid:true, sw:1.3, sd:1.0}); } }
g.prop('crate', -16, -14, {s:1.4,color:'#334155',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 16, -14, {s:1.4,color:'#334155',solid:true,sw:1.0,sd:1.0});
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
        g.item('core', x, z, { value: 10, color: '#38bdf8' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('core', x, z, { value: 10, color: '#38bdf8' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('robot', x, z, {speed:1.9, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#94a3b8'});
    }
      g.prop('terminal', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#1e40af',name:'机甲控制台'});
g.prop('terminal', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#0f766e',name:'维修终端'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('拾取机甲核心  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被警卫机器人撞到  −6'); },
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
