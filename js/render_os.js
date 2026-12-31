(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const cfg = GAME_DATA.config || {};
  const scenarios = (GAME_DATA.scenarios && GAME_DATA.scenarios.routes) || {};

  const APP_ICONS = {
    talk: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-talk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#53e35e"/>
            <stop offset="100%" stop-color="#14b83f"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-talk)"/>
        <path d="M30 14C19.5 14 11 20.6 11 28.7c0 5.1 3.4 9.6 8.6 12.2l-1.4 5.9c-.2.7.5 1.3 1.2.9l7.1-4.1c1.1.1 2.3.2 3.5.2 10.5 0 19-6.6 19-14.7S40.5 14 30 14z" fill="#ffffff"/>
        <rect x="21" y="25.2" width="18" height="2.8" rx="1.4" fill="#1ec147"/>
        <rect x="21" y="30.5" width="12" height="2.8" rx="1.4" fill="#1ec147"/>
      </svg>
    `,
    chat: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-chat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2edb9e"/>
            <stop offset="100%" stop-color="#0d9468"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-chat)"/>
        <path d="M30 13.5c-9.1 0-16.5 7.1-16.5 15.8 0 3.1.9 6 2.6 8.4L14 45.8l8.5-2.3c2.3 1.1 4.8 1.6 7.5 1.6 9.1 0 16.5-7.1 16.5-15.8S39.1 13.5 30 13.5z" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M21 29.8l3.8 3.8 7.6-8.4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28.2 32.8l1.6 1.6 7.8-8.6" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
      </svg>
    `,
    sms: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-sms" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6af27e"/>
            <stop offset="100%" stop-color="#22c144"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-sms)"/>
        <path d="M30 14.5C19.8 14.5 11.5 21 11.5 29c0 8 8.3 14.5 18.5 14.5 2.4 0 4.6-.3 6.7-1 2.7 1.8 6.4 3 9.2 3.1-1.9-1.9-3-4-3.3-5.8 3.6-2.7 5.9-6.5 5.9-10.8 0-8-8.3-14.5-18.5-14.5z" fill="#ffffff"/>
      </svg>
    `,
    mail: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-mail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3cb4ff"/>
            <stop offset="100%" stop-color="#1668f3"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-mail)"/>
        <rect x="11" y="17" width="38" height="26" rx="4.5" fill="#ffffff"/>
        <path d="M12.6 40.8l11.2-10.2M47.4 40.8L36.2 30.6" fill="none" stroke="#bfd8ff" stroke-width="2" stroke-linecap="round"/>
        <path d="M12.6 19.2L30 32.5 47.4 19.2" fill="none" stroke="#1e7bf5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    gram: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gramOrigBg" cx="25%" cy="105%" r="120%">
            <stop offset="0%" stop-color="#fdf497" />
            <stop offset="10%" stop-color="#fdf497" />
            <stop offset="45%" stop-color="#fd5949" />
            <stop offset="68%" stop-color="#d6249f" />
            <stop offset="100%" stop-color="#285aeb" />
          </radialGradient>
        </defs>
        <rect width="64" height="64" fill="url(#gramOrigBg)" />
        <rect x="40" y="17" width="8" height="4" rx="1.5" fill="#ffffff" opacity="0.9" />
        <path d="M14 23C14 21.3 15.3 20 17 20H22L24.5 16.5C25 15.8 25.8 15.4 26.7 15.4H37.3C38.2 15.4 39 15.8 39.5 16.5L42 20H47C48.7 20 50 21.3 50 23V43C50 44.7 48.7 46 47 46H17C15.3 46 14 44.7 14 43V23Z" fill="#ffffff" />
        <circle cx="32" cy="33" r="9.5" fill="#8b2671" />
        <circle cx="32" cy="33" r="6" fill="#d6249f" />
        <circle cx="29.8" cy="30.8" r="1.8" fill="#ffffff" opacity="0.9" />
      </svg>
    `,
    map: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="60" height="60" fill="#f4f1ea"/>
        <path d="M0 0h28l-6 28L0 24z" fill="#a6e2a1"/>
        <rect x="34" y="38" width="26" height="22" fill="#b6e6b0"/>
        <path d="M0 44Q24 38 60 22v8Q24 46 0 52z" fill="#70c3ff"/>
        <path d="M18 0l22 60" stroke="#ffffff" stroke-width="6.5"/>
        <path d="M0 24l60 14" stroke="#ffffff" stroke-width="5"/>
        <ellipse cx="32" cy="37" rx="5.5" ry="2.2" fill="rgba(0,0,0,0.2)"/>
        <path d="M32 11c-5.8 0-10.5 4.5-10.5 10.2 0 7 10.5 15.8 10.5 15.8s10.5-8.8 10.5-15.8C42.5 15.5 37.8 11 32 11z" fill="#ff3b30"/>
        <circle cx="32" cy="21" r="4" fill="#ffffff"/>
      </svg>
    `,
    search: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-search" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#40b8ff"/>
            <stop offset="100%" stop-color="#1269f2"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="#fbfbfd"/>
        <circle cx="30" cy="30" r="21" fill="url(#ico-search)"/>
        <g stroke="rgba(255,255,255,0.65)" stroke-width="1.3" stroke-linecap="round">
          <line x1="30" y1="12" x2="30" y2="15"/>
          <line x1="30" y1="45" x2="30" y2="48"/>
          <line x1="12" y1="30" x2="15" y2="30"/>
          <line x1="45" y1="30" x2="48" y2="30"/>
        </g>
        <polygon points="39.5,20.5 32.8,32.8 27.2,27.2" fill="#ff453a"/>
        <polygon points="20.5,39.5 27.2,27.2 32.8,32.8" fill="#ffffff"/>
        <circle cx="30" cy="30" r="1.4" fill="rgba(0,0,0,0.18)"/>
      </svg>
    `,
    photos: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="60" height="60" fill="#ffffff"/>
        <g fill-opacity="0.78">
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#ff9500"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#ffcc00" transform="rotate(45 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#6ed64a" transform="rotate(90 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#34c759" transform="rotate(135 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#32ade6" transform="rotate(180 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#5856d6" transform="rotate(225 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#af52de" transform="rotate(270 30 30)"/>
          <rect x="24.5" y="11" width="11" height="18" rx="5.5" fill="#ff2d55" transform="rotate(315 30 30)"/>
        </g>
      </svg>
    `,
    memo: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="60" height="60" fill="#ffffff"/>
        <rect width="60" height="16" fill="#ffd426"/>
        <rect y="16" width="60" height="1.5" fill="#e8c21d" opacity="0.5"/>
        <line x1="6" y1="20.5" x2="54" y2="20.5" stroke="#d5d5da" stroke-width="1.5" stroke-dasharray="2 3.5" stroke-linecap="round"/>
        <g stroke="#d8d8df" stroke-width="1.5" stroke-linecap="round">
          <line x1="8" y1="29" x2="52" y2="29"/>
          <line x1="8" y1="37" x2="52" y2="37"/>
          <line x1="8" y1="45" x2="52" y2="45"/>
          <line x1="8" y1="53" x2="52" y2="53"/>
        </g>
      </svg>
    `
  };

  function getWallpaperStyle() {
    const wp = cfg.wallpaper || {};
    return `background-image: url('${wp.src || "assets/wallpaper.jpg"}'), ${wp.fallbackCss || "linear-gradient(160deg, #1b2432, #090b0f)"};`;
  }

  function renderStatusBar(state) {
    const timeStr = window.GAME_STATE.formatMinutes(state.minutes);
    const pct = Math.max(0, Math.min(100, Number(state.battery) || 0));
    const batColor = pct <= 20 ? "#ff453a" : "currentColor";
    const fillW = Math.max(2, Math.round((16 * pct) / 100));

    return `
      <div class="status-bar">
        <span class="ios-sb-time">${timeStr}</span>
        <span class="ios-sb-right">
          <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true">
            <rect x="0" y="7" width="2.6" height="4" rx="0.8" fill="currentColor"/>
            <rect x="4.2" y="5" width="2.6" height="6" rx="0.8" fill="currentColor"/>
            <rect x="8.4" y="2.8" width="2.6" height="8.2" rx="0.8" fill="currentColor"/>
            <rect x="12.6" y="0.5" width="2.6" height="10.5" rx="0.8" fill="currentColor" opacity="0.35"/>
          </svg>
          <span class="ios-sb-pct">${pct}%</span>
          <svg width="24" height="12" viewBox="0 0 24 12" aria-hidden="true">
            <rect x="0.8" y="1" width="19.4" height="10" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55"/>
            <rect x="2.5" y="2.7" width="${fillW}" height="6.6" rx="1.4" fill="${batColor}"/>
            <path d="M21.8 4.1v3.8c.9-.2 1.4-.9 1.4-1.9s-.5-1.7-1.4-1.9z" fill="currentColor" opacity="0.5"/>
          </svg>
        </span>
      </div>
    `;
  }

  function renderToast(state) {
    if (!state.toast) return "";
    return `<div class="toast-banner" data-action="dismiss-toast">${state.toast}</div>`;
  }

  function renderLockScreen(state) {
    const timeStr = window.GAME_STATE.formatMinutes(state.minutes);
    return `
      <div class="lock-screen" style="${getWallpaperStyle()}">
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
    const readThreads = state.readThreads || {};
    let count = 0;
    Object.keys(accounts).forEach((id) => {
      const acc = accounts[id];
      if (acc.app === appKey && !readThreads[id]) {
        count += 1;
      }
    });
    return count;
  }

  function renderAppTile(state, app, showLabel) {
    const unread = getUnreadCount(state, app.id);
    const badge = unread > 0 ? `<span class="ios-badge">${unread}</span>` : "";
    const extraAlert = app.id === "gram" && state.hugoNotifyActive ? `<span class="ios-badge">!</span>` : "";
    const iconSvg = APP_ICONS[app.id] || "";

    return `
      <div class="ios-tile ${showLabel ? "" : "is-dock"} tap-press" data-action="open-app" data-app="${app.id}">
        <div class="ios-icon-wrap">
          ${badge || extraAlert}
          <div class="ios-icon">${iconSvg}</div>
        </div>
        ${showLabel ? `<div class="ios-label">${app.label}</div>` : ""}
      </div>
    `;
  }

  function renderHomeScreen(state) {
    const gridApps = [
      { id: "mail", label: "Mail" },
      { id: "photos", label: "Photos" },
      { id: "memo", label: "Memo" },
      { id: "map", label: "Map" },
      { id: "search", label: "Search" }
    ];

    const dockApps = [
      { id: "talk", label: "Talk" },
      { id: "chat", label: "Chat" },
      { id: "sms", label: "メッセージ" },
      { id: "gram", label: "Gram" }
    ];

    const gridTiles = gridApps.map((app) => renderAppTile(state, app, true)).join("");
    const dockTiles = dockApps.map((app) => renderAppTile(state, app, false)).join("");

    const remaining = typeof state.minutes === "number" && state.minutes <= 1440
      ? Math.max(0, 600 - state.minutes)
      : null;
    const checkoutMain = remaining !== null ? `あと${remaining}分` : "10:00";

    const loopCount = (state.meta && state.meta.loopCount) || 1;
    const clearedCount = state.meta && Array.isArray(state.meta.clearedRoutes)
      ? state.meta.clearedRoutes.length
      : 0;

    return `
      <div class="screen home-screen" style="${getWallpaperStyle()}">
        ${renderToast(state)}

        <div class="ios-widget-row">
          <div class="ios-widget">
            <div class="ios-widget-kicker">CHECKOUT</div>
            <div class="ios-widget-main">${checkoutMain}</div>
            <div class="ios-widget-sub">チェックアウト 10:00</div>
          </div>
          <div class="ios-widget">
            <div class="ios-widget-kicker">記録</div>
            <div class="ios-widget-main">${loopCount}周目</div>
            <div class="ios-widget-sub">開放済：${clearedCount}ルート</div>
          </div>
        </div>

        <div class="ios-grid">${gridTiles}</div>

        <div class="ios-bottom-area">
          <button type="button" class="ios-search-pill tap-press" data-action="open-app" data-app="search">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" stroke="currentColor" stroke-width="1.6"/>
              <path d="M10.8 10.8L14 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <span>検索</span>
          </button>

          <div class="ios-dock">${dockTiles}</div>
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
