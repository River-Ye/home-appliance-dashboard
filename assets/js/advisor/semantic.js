(() => {
  "use strict";
  const dashboard = globalThis.applianceDashboard;
  const advisor = dashboard.advisor ||= {};
  const workerURL = new URL("semantic-worker.js", document.currentScript.src);
  let active = null;

  function release(session, error) {
    if (active === session) active = null;
    session.worker.terminate();
    for (const request of session.pending.values()) {
      clearTimeout(request.timeout);
      request.reject(error);
    }
    session.pending.clear();
  }

  function unloadSemantic() {
    if (active) release(active, new Error("已停止 AI 語意搜尋。"));
  }

  function request(session, payload, limit) {
    return new Promise((resolve, reject) => {
      if (session !== active) throw new Error("請重新啟用 AI 語意搜尋。");
      const id = ++session.next;
      const timeout = setTimeout(() => release(session, new Error("AI 語意搜尋逾時。")), limit);
      session.pending.set(id, { resolve, reject, timeout });
      session.worker.postMessage({ ...payload, id });
    });
  }

  async function loadSemantic(onProgress = () => {}) {
    if (active) return active.ready;
    if (!/^https?:$/.test(location.protocol) || !globalThis.Worker || !globalThis.WebAssembly) {
      throw new Error("此環境不支援裝置端語意搜尋，仍可使用一般選購。");
    }
    const version = dashboard.meta.cacheVersion;
    workerURL.searchParams.set("v", version);
    const worker = new Worker(workerURL, { type: "module" });
    const session = active = { worker, next: 0, pending: new Map() };
    worker.onerror = event => {
      event.preventDefault();
      release(session, new Error("無法載入本機 AI，請稍後重試。"));
    };
    worker.onmessage = ({ data }) => {
      if (active !== session) return;
      if (typeof data.progress === "number") return onProgress(data.progress);
      const task = session.pending.get(data.id);
      if (!task) return;
      if (data.error) return release(session, new Error(data.error));
      clearTimeout(task.timeout);
      session.pending.delete(data.id);
      task.resolve(data.scores);
    };
    session.ready = request(session, { version, count: dashboard.meta.expectedProductCount }, 120000)
      .then(() => async text => {
        if (typeof text !== "string" || !text.trim()) return {};
        return request(session, { text: text.trim().slice(0, 320) }, 15000);
      });
    return session.ready;
  }

  Object.assign(advisor, { loadSemantic, unloadSemantic });
})();
