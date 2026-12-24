/* 熔岩栈道 3D —— 真 WebGL 第一视角立体平台：塌陷预警 / 跳跃越缝 / 五层加速 / 熔岩巨兽 */
(function () {
  'use strict';
  var ID = 'lava-tiles';
  var N = 7, CELL = 2.8, STAGES = 5;
  var st = { stage: 1, lives: 3, gems: 0, need: 0, collapseT: 0, interval: 1.5, warn: 0.95, tiles: [], grid: [], t: 0 };

  function gx(c) { return (c - 3) * CELL; }
  function tileAt(x, z) {
    var c = Math.round(x / CELL) + 3, r = Math.round(z / CELL) + 3;
    if (c < 0 || r < 0 || c >= N || r >= N) return null;
    if (Math.abs(x - gx(c)) > 1.25 || Math.abs(z - gx(r)) > 1.25) return null;
    return { c: c, r: r, t: st.grid[r][c] };
  }

  function buildStage(g) {
    var i, c, r;
    g.props = []; g.walls = []; g.items = []; g.enemies = [];
    st.grid = []; st.tiles = [];
    var p0 = g.player;
    // 岩浆海面装饰
    for (i = 0; i < 5; i++) {
      g.prop('crystal', -12 + i * 6, -13.5, { color: '#fb923c', s: 1.1 + (i % 2) * 0.5, y: -0.2 });
      g.prop('crystal', -12 + i * 6, 13.5, { color: '#fb923c', s: 1.0 + ((i + 1) % 2) * 0.5, y: -0.2 });
    }
    for (i = 0; i < N; i++) {
      st.grid[i] = []; st.tiles[i] = [];
      for (var j = 0; j < N; j++) {
        var x = gx(j), z = gx(i);
        var pr = g.prop('ice', x, z, { color: '#6b7280', s: 1, y: 0.02 });
        pr.w = 2.55; pr.d = 2.55;
        st.grid[i][j] = { state: 0, timer: 0, prop: pr, gem: false };
        st.tiles[i].push(st.grid[i][j]);
      }
    }
    // 起始预塌陷（高关卡更多）
    var pre = (st.stage - 1) * 3;
    for (i = 0; i < pre; i++) {
      var rr = (i * 3 + st.stage) % N, cc = (i * 5 + 2) % N;
      if (Math.abs(rr - 3) <= 1 && Math.abs(cc - 3) <= 1) continue;
      melt(st.grid[rr][cc]);
    }
    // 宝石：四角 + 中环，保证在安全台上
    var gemCells = [[1, 1], [1, 5], [5, 1], [5, 5], [1, 3], [5, 3], [3, 1], [3, 5]];
    var count = Math.min(6 + st.stage, 11);
    for (i = 0; i < count; i++) {
      var q = gemCells[i % gemCells.length];
      var t = st.grid[q[0]][q[1]];
      var x2 = gx(q[1]), z2 = gx(q[0]);
      g.item('gem', x2, z2, { color: '#38bdf8', value: 20, kind: 'gem' });
      t.gem = true;
    }
    st.need = count; st.gems = 0;
    st.interval = Math.max(0.72, 1.5 - (st.stage - 1) * 0.17);
    st.warn = Math.max(0.65, 0.95 - (st.stage - 1) * 0.06);
    st.collapseT = st.interval * 0.8;
    // 中央安全台永久不可塌
    // 玩家回中心
    p0.x = 0; p0.z = 3.2; p0.y = 0; p0.vy = 0; p0.yaw = 0; p0.pitch = -0.12;
    // 终层熔岩巨兽
    if (st.stage >= STAGES) {
      var e = g.enemy('bat', 0, -5, { color: '#f97316', speed: 2.3, r: 0.95, s: 1.5, kind: 'chase' });
      e.bx = 0; e.bz = -5;
    } else if (st.stage >= 3) {
      var e2 = g.enemy('jelly', 0, -5, { color: '#fb923c', speed: 1.7 + st.stage * 0.15, r: 0.9, s: 1.2, kind: 'chase' });
    }
  }

  function melt(t) {
    t.state = 2; t.prop.model = 'lava'; t.prop.color = '#ff4d1a';
  }
  function warnTile(t) {
    if (t.state !== 0 || t.gem) return;
    t.state = 1; t.timer = st.warn;
    t.prop.model = 'lava'; t.prop.color = '#f59e0b';
  }

  function damage(g, msg, force) {
    if (!force && g.invuln > 0) return;
    if (!g.running) return;
    st.lives--;
    g.invuln = 1.6;
    g.addScore(-8);
    g.showMsg(msg + ' 生命 -1（剩 ' + st.lives + '）');
    if (window.YG) YG.bad();
    if (st.lives <= 0) {
      g.end(false, '被岩浆吞没！止步第 ' + st.stage + ' 层，得分 ' + g.score + '，最佳 ' + (window.YG ? YG.best(ID) : g.score) + '。再来一局？');
      return;
    }
    g.player.x = 0; g.player.z = 3.2; g.player.y = 0; g.player.vy = 0;
  }

  var C = {
    id: ID, mode: 'first', ground: '#3a0e06', playerColor: '#fdba74',
    size: 20, start: [0, 3.2], startYaw: 0, speed: 5.6, jump: true,
    fov: 68, fogStart: 16, fogEnd: 46, grid: false, fence: false,
    build: function (g) { buildStage(g); },
    extraText: function () {
      var h = ''; for (var i = 0; i < st.lives; i++) h += '♥';
      return '第' + st.stage + '/' + STAGES + '层 · ' + h + ' · 宝石 ' + st.gems + '/' + st.need;
    },
    onStart: function (g) {
      st.stage = 1; st.lives = 3; st.gems = 0; st.t = 0;
      buildStage(g);
      g.showMsg('第 1 层：石台会先冒火光，快离开并收集宝石！J 可跳跃越缝');
    },
    onPickup: function (g, it) {
      g.addScore(it.value);
      st.gems++;
      if (window.YG) YG.good();
      if (st.gems >= st.need) stageClear(g);
    },
    onHit: function (g) {
      damage(g, '🔥 被熔岩巨兽撞上！', true);
    },
    update: function (g, dt) {
      st.t += dt;
      var p = g.player, i, j;
      if (!st.grid.length) return;
      // 塌陷倒计时
      st.collapseT -= dt;
      if (st.collapseT <= 0) {
        st.collapseT = st.interval;
        // 每次预警 1-2 块（高关卡更多）
        var n = 1 + (st.stage >= 4 ? 1 : 0);
        for (var k = 0; k < n; k++) {
          for (var tries = 0; tries < 20; tries++) {
            var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
            if (r === 3 && c === 3) continue;
            var t = st.grid[r][c];
            if (t.state === 0 && !t.gem) { warnTile(t); break; }
          }
        }
      }
      // 预警 → 岩浆
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        var tt = st.grid[i][j];
        if (tt.state === 1) {
          tt.timer -= dt;
          if (tt.timer <= 0) melt(tt);
        }
      }
      // 玩家站在岩浆上（跳跃中不判定）
      if (p.y <= 0.25) {
        var cur = tileAt(p.x, p.z);
        if (!cur || cur.t.state === 2) damage(g, cur ? '🔥 踩进岩浆！' : '🔥 坠落岩浆海！');
      }
    }
  };

  function stageClear(g) {
    var bonus = 100 + st.stage * 60;
    g.addScore(bonus);
    if (window.YG) YG.good();
    if (st.stage >= STAGES) {
      g.end(true, '🎉 通过五层熔岩栈道！本局得分 ' + g.score + '，最佳 ' + (window.YG ? YG.best(ID) : g.score) + '。');
      return;
    }
    st.stage++;
    buildStage(g);
    g.showMsg('★ 进入第 ' + st.stage + ' 层！塌陷更快' + (st.stage === STAGES ? '，熔岩巨兽出现！' : '') + ' 奖励 +' + bonus);
  }

  window.__LAVA = { st: st };
  window.__YGAME = new M3D.Runner(C);
})();
