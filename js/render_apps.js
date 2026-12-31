(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const accounts = GAME_DATA.accounts || {};
  const messages = GAME_DATA.messages || {};
  const records = GAME_DATA.records || {};
  const scenarios = (GAME_DATA.scenarios && GAME_DATA.scenarios.routes) || {};

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(minutes) {
    if (window.GAME_STATE && typeof window.GAME_STATE.formatMinutes === "function") {
      return window.GAME_STATE.formatMinutes(minutes);
    }
    const m = Math.max(0, Number(minutes) || 0);
    const hh = String(Math.floor(m / 60) % 24).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function renderAppHeader(title, backAction = "go-home", extraAttr = "") {
    return `
      <div class="app-header">
        <button class="btn tap-press" data-action="${backAction}" ${extraAttr}>戻る</button>
        <div style="font-weight:700;font-size:15px;">${escapeHtml(title)}</div>
        <div style="width:52px;"></div>
      </div>
    `;
  }

  function getThreadsByApp(appKey) {
    return Object.keys(accounts)
      .map((id) => Object.assign({ id }, accounts[id]))
      .filter((acc) => acc.app === appKey);
  }

  function getThreadMessages(threadId) {
    const raw = messages[threadId];
    if (Array.isArray(raw)) return raw;
    if (raw && Array.isArray(raw.items)) return raw.items;
    return [];
  }

  /* ===== Talk（LINE風） ===== */
  function renderTalkList(state) {
    const list = getThreadsByApp("talk");
    list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const rows = list.map((acc) => {
      const msgs = getThreadMessages(acc.id);
      const last = msgs[msgs.length - 1] || {};
      const unread = !state.readThreads[acc.id];
      const badgeClass = acc.muted ? "line-unread is-muted" : "line-unread";
      const preview = last.text || acc.preview || "メッセージがあります";
      const timeLabel = last.time || acc.lastTime || "";
      const color = acc.color || "#64748b";

      return `
        <div class="line-row" data-action="open-thread" data-thread="${escapeHtml(acc.id)}">
          <div class="line-avatar" style="background:${escapeHtml(color)};"></div>
          <div class="line-row-body">
            <div class="line-row-name">${acc.pinned ? "📌 " : ""}${escapeHtml(acc.name || acc.id)}</div>
            <div class="line-row-preview">${escapeHtml(preview)}</div>
          </div>
          <div class="line-row-meta">
            <div class="line-row-time">${escapeHtml(timeLabel)}</div>${unread ? `<span class="${badgeClass}">${escapeHtml(acc.unreadCount || 1)}</span>` : ""}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="screen line-list-screen">
        <div class="line-list-header">
          <div class="line-list-top">
            <button class="line-back-btn is-blue" data-action="go-home">＜ ホーム</button>
            <div class="line-list-clock">${formatTime(state.minutes)}</div>
          </div>
          <div class="line-list-title">Talk</div>
          <div class="line-tabs">
            <span class="line-tab is-active">すべて</span>
            <span class="line-tab">友だち</span>
            <span class="line-tab">グループ</span>
            <span class="line-tab">公式</span>
