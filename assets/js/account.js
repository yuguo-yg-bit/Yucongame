/* 玉国游戏 · 账号系统：注册 / 登录 / 会话 / 分数上报 / 排行榜 */
(function (global) {
  'use strict';
  var DB = global.YG_DB;
  var SESSION_KEY = 'yucongame_session';

  function b64url(buf) {
    return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function randomHex(n) {
    var a = new Uint8Array(n); crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (h) { return b64url(h); });
  }
  // 密码派生：salt + password 多轮哈希，避免明文/简单哈希入库
  function hashPassword(password, salt) {
    return sha256(salt + '::' + password + '::yucongame').then(function (once) {
      return sha256(salt + '::' + once + '::' + password);
    });
  }

  function current() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; }
  }
  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, email: user.email, nickname: user.nickname || user.email.split('@')[0] }));
  }
  function logout() { localStorage.removeItem(SESSION_KEY); }

  function register(email, password, birthday, gender, nickname) {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Promise.reject(new Error('邮箱格式不正确'));
    if (password.length < 6) return Promise.reject(new Error('密码至少 6 位'));
    if (!birthday) return Promise.reject(new Error('请选择生日'));
    if (!gender) return Promise.reject(new Error('请选择性别'));
    var nick = String(nickname || '').trim() || email.split('@')[0];
    var salt = randomHex(16);
    return DB.sql("SELECT id FROM users WHERE email=?", [email]).then(function (r) {
      if (r.rows.length) throw new Error('该邮箱已注册');
      return hashPassword(password, salt);
    }).then(function (hash) {
      var created = new Date().toISOString();
      return DB.sql(
        "INSERT INTO users (email,password,salt,birthday,gender,nickname,created_at) VALUES (?,?,?,?,?,?,?)",
        [email, hash, salt, birthday, gender, nick, created]
      );
    }).then(function (r) {
      return { id: r.lastInsertRowid, email: email, nickname: nick };
    });
  }

  function login(email, password) {
    email = String(email || '').trim().toLowerCase();
    return DB.sql("SELECT id,email,password,salt,nickname FROM users WHERE email=?", [email]).then(function (r) {
      if (!r.rows.length) throw new Error('邮箱或密码错误');
      var u = r.rows[0];
      return hashPassword(password, u.salt).then(function (hash) {
        if (hash !== u.password) throw new Error('邮箱或密码错误');
        return { id: u.id, email: u.email, nickname: u.nickname };
      });
    });
  }

  // 上报分数：仅当分数高于云端已有记录才更新
  function submitScore(game, score) {
    var me = current();
    if (!me) return Promise.resolve(false);
    score = Math.max(0, Math.floor(Number(score) || 0));
    return DB.sql(
      "INSERT INTO scores (user_id,game,score,updated_at) VALUES (?,?,?,?) " +
      "ON CONFLICT(user_id,game) DO UPDATE SET score=max(scores.score,excluded.score), updated_at=excluded.updated_at",
      [me.id, game, score, new Date().toISOString()]
    ).then(function () { return true; }).catch(function () { return false; });
  }

  function leaderboard(game, limit) {
    limit = limit || 50;
    var sql = "SELECT s.game, s.score, u.nickname, u.email, s.updated_at " +
      "FROM scores s JOIN users u ON u.id=s.user_id ";
    var args = [];
    if (game) { sql += "WHERE s.game=? "; args.push(game); }
    sql += "ORDER BY s.score DESC, s.updated_at ASC LIMIT ?"; args.push(limit);
    return DB.sql(sql, args).then(function (r) { return r.rows; });
  }

  function myRank(me) {
    me = me || current();
    if (!me) return Promise.resolve(null);
    return DB.sql(
      "SELECT game, score FROM scores WHERE user_id=? ORDER BY score DESC", [me.id]
    ).then(function (r) { return r.rows; });
  }


  // 用时/步数类游戏换算为“速度分”：数值越小得分越高
  function speedScore(raw) {
    raw = Math.max(0, Number(raw) || 0);
    return Math.max(1, Math.round(100000 / (1 + raw)));
  }
  function reportSpeed(game, raw) {
    if (!current()) return Promise.resolve(false);
    return submitScore(game, speedScore(raw));
  }
  // 自动上报钩子：接入 YG.best(key,value) 的写入路径
  function installAutoReport() {
    if (!global.YG) return;
    var orig = global.YG.best.bind(global.YG);
    global.YG.best = function (key, value) {
      var isNew = orig(key, value);
      if (isNew && value !== undefined && current()) {
        submitScore(key, value);
      }
      return isNew;
    };
  }

  global.YG_ACCOUNT = {
    register: register,
    login: login,
    logout: logout,
    current: current,
    setSession: setSession,
    submitScore: submitScore,
    speedScore: speedScore,
    reportSpeed: reportSpeed,
    leaderboard: leaderboard,
    myRank: myRank,
    hashPasswordTest: hashPassword,
    installAutoReport: installAutoReport
  };
  installAutoReport();
})(window);
