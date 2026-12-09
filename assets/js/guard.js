/* 玉国游戏 · 人机验证守卫
 * 规则：验证服务可用时校验，不可用时一律放行（绝不把玩家挡在门外）
 * site key 由 secure.js 运行时解密得到，secret key 只在服务端 Worker 里 */
(function () {
  'use strict';

  // 验证端点：部署在你的 Cloudflare Workers 上
  var WORKER = 'https://yuguogame.sgg12332108-825.workers.dev/';
  var API = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__ygTurnstileReady';

  var widgetIds = { login: null, reg: null };
  var siteKey = null;
  var TIMEOUT = 4000; // 校验超时上限，超时即放行

  // 载入人机验证脚本，失败则静默（后续 verify 会自动放行）
  function loadScript() {
    var s = document.createElement('script');
    s.src = API; s.async = true; s.defer = true;
    s.onerror = function () {};
    document.head.appendChild(s);
  }

  // 脚本就绪回调（全局，供 Turnstile 调用）
  window.__ygTurnstileReady = function () {
    if (!window.turnstile || typeof window.turnstile.render !== 'function') return;
    window.YG_DB.turnstile().then(function (sk) {
      siteKey = sk;
      try {
        if (document.getElementById('cfLogin')) {
          widgetIds.login = window.turnstile.render('#cfLogin', {
            sitekey: sk, theme: 'dark', size: 'normal', retry: 'auto'
          });
        }
        if (document.getElementById('cfReg')) {
          widgetIds.reg = window.turnstile.render('#cfReg', {
            sitekey: sk, theme: 'dark', size: 'normal', retry: 'auto'
          });
        }
      } catch (e) {}
    }).catch(function () {});
  };

  // 校验指定表单的验证结果。返回 Promise<boolean>，任何异常都放行(true)
  function verify(which) {
    return new Promise(function (resolve) {
      var finished = false;
      function finish(ok) {
        if (finished) return;
        finished = true;
        resolve(ok !== false); // 只有明确 false 才拦截
      }

      var token = null;
      try {
        var wid = widgetIds[which];
        if (window.turnstile && wid != null && typeof window.turnstile.getResponse === 'function') {
          token = window.turnstile.getResponse(wid);
          window.turnstile.reset(wid); // token 一次性，取到后立即换新
        }
      } catch (e) {}

      // 验证框没渲染出来 / 用户没勾选 → 不拦截，保持原登录体验
      if (!token) { finish(true); return; }

      var timer = setTimeout(function () { finish(true); }, TIMEOUT); // 网络慢/卡 → 放行
      try {
        fetch(WORKER, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: token })
        }).then(function (r) { return r.json(); })
          .then(function (d) {
            clearTimeout(timer);
            finish(!!(d && d.success));
          })
          .catch(function () { clearTimeout(timer); finish(true); }); // Worker 未部署/报错 → 放行
      } catch (e) {
        clearTimeout(timer);
        finish(true);
      }
    });
  }

  window.YG_GUARD = {
    verify: verify,
    ready: function () { return !!siteKey; }
  };

  loadScript();
})();
