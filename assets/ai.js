// AI 接口占位。
// 现在：AI_ENDPOINT 为空，用本地文字生成解读，不调用任何外部服务。
// 以后：部署一个后端（例如 Cloudflare Worker 调用 Claude API）后，把地址填到 AI_ENDPOINT，
// 后端收到 POST {kind, payload}，返回 {text}。前端代码不用改。
window.SiteAI = (function () {
  var AI_ENDPOINT = "";

  function ask(kind, payload, fallback) {
    if (!AI_ENDPOINT) return Promise.resolve(fallback());
    return fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: kind, payload: payload })
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { return d.text || fallback(); })
      .catch(function () { return fallback(); });
  }

  return { ask: ask, enabled: function () { return !!AI_ENDPOINT; } };
})();
