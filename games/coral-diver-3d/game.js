(function () {
  'use strict';
  var ID = 'coral-diver-3d';
  var M = M3D.models;
  M.pearl=function(r,o){r.draw('sphere',{pos:[0,0.65,0],scl:[0.5,0.5,0.5],color:o.color||'#e0f2fe',emis:.35});r.draw('torus',{pos:[0,0.28,0],scl:[0.46,0.4,0.46],color:'#f472b6'});};
M.coral=function(r,o){var c=o.color||'#f472b6';for(var i=0;i<4;i++){var a=i/4*Math.PI*2;r.draw('cyl',{pos:[Math.cos(a)*0.3,0.55,Math.sin(a)*0.3],scl:[0.16,1.1+i%2*0.4,0.16],color:c});r.draw('sphere',{pos:[Math.cos(a)*0.3,1.15+i%2*0.2,Math.sin(a)*0.3],scl:[0.26,0.26,0.26],color:c});}};
  var C = {
    id: ID,
    mode: 'first',
    ground: '#0f3d4a',
    playerColor: '#7dd3fc',
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 4.8,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 22,
    fogEnd: 78,
    build: function (g) {
      var seed = 21008;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["fish", "crystal", "water", "rock", "fish"];
      var DECOC = ["#f4a261", "#f472b6", "#2b8fb3", "#5f8a9a", "#fbbf24"];
      for (i = 0; i < 26; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('coral', -13, -10, {s:1.3,color:'#f472b6',solid:true,sw:1.0,sd:1.0});
g.prop('coral', 12, -9, {s:1.3,color:'#38bdf8',solid:true,sw:1.0,sd:1.0});
g.prop('coral', -14, 4, {s:1.2,color:'#fb7185',solid:true,sw:1.0,sd:1.0});
g.prop('coral', 13, 4, {s:1.2,color:'#34d399',solid:true,sw:1.0,sd:1.0});
g.prop('rock', -9, -2, {s:1.6,color:'#3f6b75',solid:true,sw:1.1,sd:1.0});
g.prop('rock', 9, -2, {s:1.6,color:'#3f6b75',solid:true,sw:1.1,sd:1.0});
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
        g.item('pearl', x, z, { value: 10, color: '#e0f2fe' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('pearl', x, z, { value: 10, color: '#e0f2fe' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('jelly', x, z, {speed:1.3, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#c084fc'});
    }
      g.prop('chest', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#b45309',name:'沉船宝箱'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#be185d',name:'珊瑚宝箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('采到深海珍珠  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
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
