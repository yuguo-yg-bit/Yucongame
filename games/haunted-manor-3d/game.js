(function () {
  'use strict';
  var ID = 'haunted-manor-3d';
  var M = M3D.models;
  M.candle=function(r,o){r.draw('cyl',{pos:[0,0.4,0],scl:[0.26,0.8,0.26],color:o.color||'#fef3c7'});r.draw('cone',{pos:[0,0.95,0],scl:[0.18,0.36,0.18],color:'#fb923c',emis:.65});r.draw('sphere',{pos:[0,0.9,0],scl:[0.16,0.16,0.16],color:'#fde68a',emis:.6});};
M.ghost=function(r,o){var c=o.color||'#e2e8f0';r.draw('sphere',{pos:[0,1.0,0],scl:[0.8,0.95,0.8],color:c,alpha:.82,emis:.12});r.draw('cone',{pos:[0,0.42,0],scl:[0.56,0.8,0.56],color:c,alpha:.8});r.draw('sphere',{pos:[-0.18,1.08,-0.32],scl:[0.12,0.16,0.08],color:'#111827'});r.draw('sphere',{pos:[0.18,1.08,-0.32],scl:[0.12,0.16,0.08],color:'#111827'});r.draw('sphere',{pos:[0,0.84,-0.36],scl:[0.14,0.18,0.06],color:'#111827'});};
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1a1424',
    playerColor: '#c4b5fd',
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.1,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 20,
    fogEnd: 74,
    build: function (g) {
      var seed = 21012;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["lamp", "chair", "table", "bat", "crystal"];
      var DECOC = ["#a78bfa", "#6b21a8", "#4c1d95", "#3b2b45", "#c4b5fd"];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('table', -13, -10, {s:1.3,color:'#4c1d95',solid:true,sw:1.8,sd:1.1});
g.prop('table', 12, -9, {s:1.3,color:'#4c1d95',solid:true,sw:1.8,sd:1.1});
g.prop('crate', -14, 4, {s:1.4,color:'#3b2b45',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 13, 4, {s:1.4,color:'#3b2b45',solid:true,sw:1.0,sd:1.0});
g.prop('shelf', -10, -2, {s:1.2,color:'#4c1d95',solid:true,sw:1.8,sd:0.55});
g.prop('shelf', 10, -2, {s:1.2,color:'#4c1d95',solid:true,sw:1.8,sd:0.55});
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
        g.item('candle', x, z, { value: 10, color: '#fef3c7' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('candle', x, z, { value: 10, color: '#fef3c7' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('ghost', x, z, {speed:1.4, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#e2e8f0'});
    }
      g.prop('chest', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#6d28d9',name:'古箱'});
g.prop('portal', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#a78bfa',name:'幽灵之门'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('点亮幽灵蜡烛  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被幽灵撞到  −6'); },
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
