/* 金豆迷城 3D —— 真 WebGL 第二视角立体迷宫：五层回廊 / 能量星反杀 / 幽灵追击 / 幽灵王 */
(function () {
  'use strict';
  var ID = 'pacman';
  var CELL = 3.0, STAGES = 5;
  var LAYOUTS = [
    ['#########','#.......#','#.#.#.#.#','#.......#','#.#.#.#.#','#.......#','#.#.#.#.#','#.......#','#########'],
    ['#########','#...#...#','#.#...#.#','#.......#','###.#.###','#.......#','#.#...#.#','#...#...#','#########'],
    ['#########','#...#...#','#.#...#.#','#.......#','#.##.##.#','#.......#','#.#...#.#','#...#...#','#########'],
    ['#########','#.......#','#.##.##.#','#.......#','#.#.#.#.#','#.......#','#.##.##.#','#.......#','#########'],
    ['#########','#...#...#','#.#.#.#.#','#.......#','##.#.#.##','#.......#','#.#.#.#.#','#...#...#','#########']
  ];
  var WALL_COLORS = ['#25406e', '#2b3f66', '#3a2f66', '#1f3b5c', '#4a2340'];
  var GHOST_COLORS = ['#f87171', '#60a5fa', '#fbbf24', '#c084fc', '#fb7185'];
  var GHOST_N = [2, 3, 3, 4, 5];

  var st = { stage: 1, lives: 3, powered: 0, dotsLeft: 0, playerCell: [7, 1], t: 0 };

  function pos(c, r) { return { x: (c - 4) * CELL, z: (r - 4) * CELL }; }

  function buildStage(g) {
    var L = LAYOUTS[(st.stage - 1) % LAYOUTS.length];
    var i, c, r;
    g.props = []; g.walls = []; g.items = []; g.enemies = [];
    var open = [];
    for (r = 0; r < 9; r++) for (c = 0; c < 9; c++) {
      var p = pos(c, r);
      if (L[r][c] === '#') {
        g.prop('building', p.x, p.z, { s: 1.05, sw: 2.72, sd: 2.72, solid: true, color: WALL_COLORS[(st.stage - 1) % WALL_COLORS.length] });
      } else {
        open.push([c, r]);
      }
    }
    // 玩家出生点固定左下角，(1,7)/(7,7)/(1,1) 为能量星
    var corner = { '1,1': 1, '7,1': 1, '1,7': 1, '7,7': 1 };
    var dots = 0;
    for (i = 0; i < open.length; i++) {
      c = open[i][0]; r = open[i][1];
      var cp = pos(c, r), key = c + ',' + r;
      if (c === st.playerCell[0] && r === st.playerCell[1]) continue;
      if (corner[key]) {
        g.item('star', cp.x, cp.z, { color: '#fde047', value: 30, kind: 'power', y: 0.1 });
        dots++;
      } else {
        g.item('coin', cp.x, cp.z, { color: '#facc15', value: 5, kind: 'dot' });
        dots++;
      }
    }
    st.dotsLeft = dots;
    // 玩家落位
    var pp = pos(st.playerCell[0], st.playerCell[1]);
    g.player.x = pp.x; g.player.z = pp.z; g.player.y = 0;
    // 幽灵：避开玩家的开阔点位
    var far = open.filter(function (q) { return Math.hypot(q[0] - st.playerCell[0], q[1] - st.playerCell[1]) > 4; });
    var n = GHOST_N[(st.stage - 1) % GHOST_N.length];
    var spd = 2.05 + st.stage * 0.32;
    for (i = 0; i < n; i++) {
      var cell = far[(i * 5 + 2) % far.length], gp = pos(cell[0], cell[1]);
      var boss = (st.stage === STAGES && i === n - 1);
      var e = g.enemy('jelly', gp.x, gp.z, {
        color: boss ? '#f43f5e' : GHOST_COLORS[i % GHOST_COLORS.length],
        r: boss ? 1.15 : 0.85, s: boss ? 1.35 : 1.0, kind: 'patrol', speed: 0, bx: gp.x, bz: gp.z
      });
      e.sx = gp.x; e.sz = gp.z; e.gs = (boss ? 1.25 : 1.0) * spd; e.eatCd = 0; e.boss = boss;
      e.off = (i % 2 === 0 ? 1 : -1) * (1.2 + i * 0.4);
      e.frozen = false;
    }
    st.t = 0;
    g.player.yaw = 0; g.player.pitch = -0.18;
  }

  function ghostStep(g, e, dt) {
    if (e.frozen) return;
    var p = g.player;
    var tx = p.x + (e.boss ? 0 : e.off), tz = p.z + (e.boss ? 0 : -e.off * 0.6);
    var dx = tx - e.x, dz = tz - e.z, d = Math.hypot(dx, dz) || 1;
    var step = e.gs * dt;
    // 优先主轴，撞墙再试副轴，保持走廊内有真实碰撞
    var axes = Math.abs(dx) > Math.abs(dz)
      ? [[dx / d, 0], [0, dz / (Math.abs(dz) || 1)]]
      : [[0, dz / d], [dx / (Math.abs(dx) || 1), 0]];
    for (var a = 0; a < 2; a++) {
      var nx = e.x + axes[a][0] * step, nz = e.z + axes[a][1] * step;
      if (!g.blocked(nx, nz)) { e.x = nx; e.z = nz; e.ry = Math.atan2(axes[a][0], -axes[a][1]); return; }
    }
    // 卡住时侧向绕行
    var sx = Math.sin(st.t * 1.7 + e.off) * step, sz = Math.cos(st.t * 1.7 + e.off) * step;
    if (!g.blocked(e.x + sx, e.z)) e.x += sx;
    if (!g.blocked(e.x, e.z + sz)) e.z += sz;
  }

  var C = {
    id: ID, mode: 'third', ground: '#0f1628', playerColor: '#facc15', playerModel: 'character',
    size: 20, start: [-9, 9], startYaw: 0, speed: 6.0, jump: false,
    camDist: 7.6, camHeight: 8.8, fov: 64, fogStart: 26, fogEnd: 82,
    grid: false, fence: false,
    build: function (g) { buildStage(g); },
    extraText: function () {
      var h = ''; for (var i = 0; i < st.lives; i++) h += '♥';
      return '第' + st.stage + '/' + STAGES + '层 · ' + h + ' · 剩余金豆 ' + st.dotsLeft + (st.powered > 0 ? ' · ⚡' + st.powered.toFixed(1) + 's' : '');
    },
    onStart: function (g) {
      st.stage = 1; st.lives = 3; st.powered = 0; st.playerCell = [7, 1];
      buildStage(g);
      g.showMsg('第 1 层：吃光金豆，能量星可定住幽灵');
    },
    onPickup: function (g, it) {
      if (it.kind === 'power') {
        st.powered = Math.max(2.5, 6.0 - (st.stage - 1) * 0.5);
        g.addScore(it.value);
        g.showMsg('⚡ 能量星！幽灵定身 ' + st.powered.toFixed(1) + 's，撞上去反杀 +80');
        if (window.YG) YG.good();
      } else {
        g.addScore(it.value);
      }
      st.dotsLeft--;
      if (st.dotsLeft <= 0) stageClear(g);
    },
    onHit: function (g) {
      if (st.lives <= 0) return;
      st.lives--;
      g.addScore(-8);
      g.showMsg('👻 被幽灵抓到！生命 -1（剩 ' + st.lives + '）');
      if (st.lives <= 0) {
        g.end(false, '三条命用尽！倒在第 ' + st.stage + ' 层，得分 ' + g.score + '，最佳 ' + (window.YG ? YG.best(ID) : g.score) + '。再来一局？');
      }
    },
    update: function (g, dt) {
      st.t += dt;
      var p = g.player, i, e, d;
      if (st.powered > 0) {
        st.powered -= dt;
        for (i = 0; i < g.enemies.length; i++) {
          e = g.enemies[i]; e.frozen = true;
          d = Math.hypot(p.x - e.x, p.z - e.z);
          if (d < 1.55 && e.eatCd <= 0) {
            e.eatCd = 2.2; g.addScore(80);
            g.showMsg('💥 反杀' + (e.boss ? '幽灵王' : '幽灵') + ' +80');
            if (window.YG) YG.good();
            e.x = e.sx; e.z = e.sz;
          }
        }
        if (st.powered <= 0) {
          st.powered = 0;
          for (i = 0; i < g.enemies.length; i++) g.enemies[i].frozen = false;
          g.showMsg('能量星失效，幽灵恢复追击！');
        }
      } else {
        for (i = 0; i < g.enemies.length; i++) g.enemies[i].frozen = false;
      }
      for (i = 0; i < g.enemies.length; i++) {
        e = g.enemies[i];
        if (e.eatCd > 0) e.eatCd -= dt;
        ghostStep(g, e, dt);
      }
    }
  };

  function stageClear(g) {
    var bonus = 100 + st.stage * 60;
    g.addScore(bonus);
    if (window.YG) YG.good();
    if (st.stage >= STAGES) {
      g.end(true, '🎉 通关五层金豆迷城，击败幽灵王！本局得分 ' + g.score + '，最佳 ' + (window.YG ? YG.best(ID) : g.score) + '。');
      return;
    }
    st.stage++;
    st.powered = 0;
    buildStage(g);
    g.showMsg('★ 进入第 ' + st.stage + ' 层！幽灵更快' + (st.stage === STAGES ? '，幽灵王现身！' : '') + ' 层奖励 +' + bonus);
    if (window.YG && YG.good) YG.good();
  }

  window.__PAC = { st: st };
  window.__YGAME = new M3D.Runner(C);
})();
