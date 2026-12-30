(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const cfg = GAME_DATA.config || {};
  const scenarios = (GAME_DATA.scenarios && GAME_DATA.scenarios.routes) || {};

  function renderStatusBar(state) {
    const timeStr = window.GAME_STATE.formatMinutes(state.minutes);
    return `
      <div class="status-bar">
        <span>${timeStr}</span>
        <span>${state.battery}%</span>
      </div>
    `;
  }

  function renderToast(state) {
    if (!state.toast) return "";
    return `<div class="toast-banner" data-action="dismiss-toast">${state.toast}</div>`;
  }

  function renderLockScreen(state) {
    const timeStr = window.GAME_STATE.formatMinutes(state.minutes);
    const wp = cfg.wallpaper || {};
    const bgStyle = `background-image: url('${wp.src || "assets/wallpaper.jpg"}'), ${wp.fallbackCss || "linear-gradient(160deg, #1b2432, #090b0f)"};`;

    return `
      <div class="lock-screen" style="${bgStyle}">
        <div>
          <div style="text-align:center;font-size:12px;color:var(--text-sub);margin-bottom:8px;">
            睡眠モード解除
          </div>
          <div class="lock-clock">
            <div class="lock-time">${timeStr}</div>
            <div class="lock-date">チェックアウト 10:00</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${state.hugoNotifyActive ? `<div class="toast-banner tap-press" data-action="open-app" data-app="gram">Gram：Vivienne Hugo から新着通知</div>` : ""}
          <button class="btn tap-press" data-action="unlock">タップしてロック解除</button>
        </div>
      </div>
    `;
  }

  function getUnreadCount(state, appKey) {
    const accounts = GAME_DATA.accounts || {};
    let count = 0;
    Object.keys(accounts).forEach((id) => {
      const acc = accounts[id];
      if (acc.app === appKey && !state.readThreads[id]) {
        count += 1;
      }
    });
    return count;
  }

  function renderHomeScreen(state) {
    const apps = [
      { id: "talk", label: "Talk" },
      { id: "chat", label: "Chat" },
      { id: "sms", label: "メッセージ" },
      { id: "mail", label: "Mail" },
      { id: "gram", label: "Gram" },
      { id: "map", label: "Map" },
      { id: "search", label: "Search" },
      { id: "photos", label: "Photos" },
      { id: "memo", label: "Memo" }
    ];

    const tiles = apps.map((app) => {
      const unread = getUnreadCount(state, app.id);
      const badge = unread > 0 ? `<span class="badge">${unread}</span>` : "";
      const extraAlert = app.id === "gram" && state.hugoNotifyActive ? `<span class="badge">!</span>` : "";
      return `
        <div class="app-tile tap-press" data-action="open-app" data-app="${app.id}">
          ${badge || extraAlert}
          <div class="app-icon">${app.label.slice(0, 4)}</div>
          <div class="app-label">${app.label}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="screen">
        ${renderToast(state)}
        <div class="home-grid">${tiles}</div>
        <div style="margin-top:auto;padding:12px 18px;font-size:12px;color:var(--text-sub);display:flex;justify-content:space-between;">
          <span>${state.meta.loopCount}周目</span>
          <span>開放済：${state.meta.clearedRoutes.length}ルート</span>
        </div>
      </div>
    `;
  }

  function renderEndingScreen(state) {
    const routeKey = state.lockedRoute || (state.endingId === "END_SPECIAL" ? "special" : "ego");
    const route = scenarios[routeKey] || scenarios.ego || {
      title: "エンディング",
      replyText: "",
      followUp: "",
      endingId: state.endingId || "END_EGO"
    };

    return `
      <div class="screen" style="padding:24px 20px;justify-content:center;gap:16px;">
        <div style="font-size:12px;color:var(--text-sub);letter-spacing:0.08em;">${route.endingId}</div>
        <h2 style="margin:0;font-size:22px;">${route.title}</h2>
        <div class="bubble me" style="margin-left:0;max-width:100%;">${route.replyText}</div>
        <p style="margin:0;font-size:14px;line-height:1.7;color:var(--text-sub);">${route.followUp}</p>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
          <button class="btn tap-press" data-action="next-loop">次の周回へ進む（記録引き継ぎ）</button>
        </div>
      </div>
    `;
  }

  window.RENDER_OS = {
    renderStatusBar,
    renderLockScreen,
    renderHomeScreen,
    renderEndingScreen
  };
})();
