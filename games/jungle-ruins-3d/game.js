(function () {
  'use strict';
  var ID = 'jungle-ruins-3d';
  var M = M3D.models;
  M.snake=function(r,o){var c=o.color||'#22c55e';for(var i=0;i<5;i++){r.draw('sphere',{pos:[Math.sin(i*0.7)*0.3,0.42,0.32-i*0.26],scl:[0.44,0.38,0.44],color:c});}r.draw('sphere',{pos:[0,0.62,-0.86],scl:[0.52,0.44,0.52],color:c});r.draw('sphere',{pos:[-0.14,0.7,-1.1],scl:[0.07,0.07,0.06],color:'#facc15',emis:.4});r.draw('sphere',{pos:[0.14,0.7,-1.1],scl:[0.07,0.07,0.06],color:'#facc15',emis:.4});r.draw('cyl',{pos:[0,0.44,-1.25],scl:[0.03,0.3,0.03],rx:Math.PI/2,color:'#ef4444'});};
M.jadeMask=function(r,o){r.draw('box',{pos:[0,0.72,0],scl:[0.54,0.66,0.16],color:o.color||'#34d399',emis:.2});r.draw('box',{pos:[-0.14,0.8,-0.09],scl:[0.14,0.1,0.04],color:'#064e3b'});r.draw('box',{pos:[0.14,0.8,-0.09],scl:[0.14,0.1,0.04],color:'#064e3b'});r.draw('box',{pos:[0,0.54,-0.09],scl:[0.2,0.06,0.04],color:'#064e3b'});};
  var C = {
    id: ID,
    mode: 'first',
    ground: '#14532d',
    playerColor: '#86efac',
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 21014;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "pine", "rock", "mushroom", "flag"];
      var DECOC = ["#166534", "#15803d", "#6b7280", "#d94f4f", "#fbbf24"];
      for (i = 0; i < 28; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('building', -13, -10, {s:1.05,color:'#3f6212',solid:true,sw:2.4,sd:2.2,h:3.0});
g.prop('building', 12, -9, {s:1.05,color:'#3f6212',solid:true,sw:2.4,sd:2.2,h:3.0});
g.prop('rock', -14, 4, {s:1.6,color:'#4b5563',solid:true,sw:1.2,sd:1.0});
g.prop('rock', 13, 4, {s:1.6,color:'#4b5563',solid:true,sw:1.2,sd:1.0});
g.prop('crate', -9, -2, {s:1.4,color:'#5c4028',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 9, -2, {s:1.4,color:'#5c4028',solid:true,sw:1.0,sd:1.0});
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
        g.item('jademask', x, z, { value: 10, color: '#34d399' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('jademask', x, z, { value: 10, color: '#34d399' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('snake', x, z, {speed:1.75, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#22c55e'});
    }
      g.prop('portal', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#10b981',name:'祭祀石坛'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#78716c',name:'石匣'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('发现玉面具  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被丛林毒蛇撞到  −6'); },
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
