(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const accounts = GAME_DATA.accounts || {};
  const messages = GAME_DATA.messages || {};
  const records = GAME_DATA.records || {};
  const scenarios = GAME_DATA.scenarios || {};
  const routes = scenarios.routes || {};

  let currentLineTab = "all";

  function getLineCategory(acc) {
    if (acc.official) return "official";
    if (acc.isGroup || acc.group || acc.type === "group") return "groups";
    const name = acc.name || "";
    if (name === "潔家" || name.includes("サッカー部") || name.includes("グループ")) {
      return "groups";
    }
    return "friends";
  }

  function getTimeLabel(state) {
    if (window.GAME_STATE && typeof window.GAME_STATE.formatMinutes === "function") {
      return window.GAME_STATE.formatMinutes(state.minutes);
    }
    return "";
  }

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-line-tab]");
    if (!tabBtn) return;
    const nextTab = tabBtn.getAttribute("data-line-tab") || "all";
    currentLineTab = nextTab;

    const container = tabBtn.closest(".line-list-screen");
    if (!container) return;

    container.querySelectorAll("[data-line-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-line-tab") === nextTab);
    });

    container.querySelectorAll(".line-row").forEach((row) => {
      const cat = row.getAttribute("data-line-cat") || "friends";
      row.style.display = nextTab === "all" || cat === nextTab ? "flex" : "none";
    });
  });

  function renderAppHeader(title, backAction, rightHtml = "") {
    return `
      <div class="app-header">
        <button class="btn tap-press" data-action="${backAction}">戻る</button>
        <div style="font-weight:700;font-size:15px;">${title}</div>
        <div>${rightHtml}</div>
      </div>
    `;
  }

  function renderTalkList(state) {
    const ids = Object.keys(accounts).filter((id) => accounts[id].app === "talk");
    const tabs = [
      { key: "all", label: "すべて" },
      { key: "friends", label: "友だち" },
      { key: "groups", label: "グループ" },
      { key: "official", label: "公式" }
    ];

    const tabButtons = tabs.map((t) => `
      <button type="button" class="line-tab${currentLineTab === t.key ? " is-active" : ""}" data-line-tab="${t.key}">
        ${t.label}
      </button>
    `).join("");

    const rows = ids.map((id) => {
      const acc = accounts[id];
      const cat = getLineCategory(acc);
      const visible = currentLineTab === "all" || cat === currentLineTab;
      const list = messages[id] || [];
      const last = list[list.length - 1];
      const unread = !state.readThreads[id];
      const badge = unread
        ? `<span class="line-unread${acc.muted ? " is-muted" : ""}">1</span>`
        : "";

      return `
        <div class="line-row tap-press" data-action="open-thread" data-thread="${id}" data-line-cat="${cat}" style="${visible ? "" : "display:none;"}">
          <div class="line-avatar" style="background:${acc.iconColor || "#9ca3af"};"></div>
          <div class="line-row-body">
            <div class="line-row-name">${acc.pinned ? "📌 " : ""}${acc.name}</div>
            <div class="line-row-preview">${last ? last.text : ""}</div>
          </div>
          <div class="line-row-meta">
            <span class="line-row-time">${last ? last.time : ""}</span>
            ${badge}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="screen line-list-screen">
        <div class="line-list-header">
          <div class="line-list-top">
            <button type="button" class="line-back-btn is-blue tap-press" data-action="go-home">‹ ホーム</button>
            <span class="line-list-clock">${getTimeLabel(state)}</span>
          </div>
          <div class="line-list-title">トーク</div>
          <div class="line-tabs">${tabButtons}</div>
        </div>
        <div class="line-list-scroll">${rows}</div>
      </div>
    `;
  }

  function renderTalkThread(state, threadId) {
    const acc = accounts[threadId] || { name: threadId, app: "talk" };
    const baseList = messages[threadId] || [];
    const replied = state.repliedThreads[threadId];

    const bubbles = baseList.map((m, idx) => {
      const divider = idx === baseList.length - 1 && !state.readThreads[threadId]
        ? `<div class="line-unread-divider"><span>ここから未読メッセージ</span></div>`
        : "";

      if (m.from === "me") {
        return `
          ${divider}
          <div class="line-msg-row is-me">
            ${m.time ? `<span class="line-msg-time">${m.time}</span>` : ""}
            <div class="line-bubble me">${m.text}</div>
          </div>
        `;
      }

      return `
        ${divider}
        <div class="line-msg-row">
          <div class="line-msg-col">
            ${m.sender ? `<div class="line-msg-sender">${m.sender}</div>` : ""}
            <div class="line-bubble">${m.text}</div>
          </div>
          ${m.time ? `<span class="line-msg-time">${m.time}</span>` : ""}
        </div>
      `;
    }).join("");

    const replyBubble = replied && routes[threadId]
      ? `<div class="line-msg-row is-me"><div class="line-bubble me">${routes[threadId].replyText}</div></div>`
      : "";

    let actions = "";
    if (acc.official) {
      actions = `
        <div class="rich-menu">
          <button class="btn tap-press" data-action="toast" data-msg="新作スパイクの案内を表示しました">新作を見る</button>
          <button class="btn tap-press" data-action="toast" data-msg="キャンペーン対象外です">特典確認</button>
        </div>
      `;
    } else if (routes[threadId] && threadId !== "ego") {
      const label = threadId === "nagi" ? "返信して通話・風呂場を確認" : "この相手に返信して確定";
      actions = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <button class="btn tap-press key-hit" data-action="lock-route" data-route="${threadId}">${label}</button>
        </div>
      `;
    } else if (scenarios.hints && scenarios.hints[threadId]) {
      actions = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <div class="line-hint-text">目撃メモ：${scenarios.hints[threadId]}</div>
        </div>
      `;
    }

    return `
      <div class="screen line-chat-screen">
        <div class="line-chat-header">
          <button type="button" class="line-back-btn is-white tap-press" data-action="open-app">‹ トーク</button>
          <div class="line-chat-title">${acc.name}</div>
          <div class="line-chat-spacer"></div>
        </div>
        <div class="line-chat-scroll">${bubbles}${replyBubble}</div>
        ${actions}
      </div>
    `;
  }

  function renderThreadList(state, appKey, title) {
    if (appKey === "talk") {
      return renderTalkList(state);
    }

    const ids = Object.keys(accounts).filter((id) => accounts[id].app === appKey);
    const rows = ids.map((id) => {
      const acc = accounts[id];
      const list = messages[id] || [];
      const last = list[list.length - 1];
      const unread = !state.readThreads[id];
      const badge = unread && !acc.muted
        ? `<span class="badge" style="position:static;">1</span>`
        : unread && acc.muted
          ? `<span class="badge muted" style="position:static;">1</span>`
          : "";

      return `
        <div class="thread-row tap-press" data-action="open-thread" data-thread="${id}">
          <div class="avatar-solid" style="background:${acc.iconColor || "#3f3f46"};"></div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;gap:8px;">
              <strong style="font-size:14px;">${acc.pinned ? "📌 " : ""}${acc.name}</strong>
              <span style="font-size:11px;color:var(--text-sub);">${last ? last.time : ""}</span>
            </div>
            <div style="font-size:12px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${last ? last.text : ""}
            </div>
          </div>
          ${badge}
        </div>
      `;
    }).join("");

    let extraBanner = "";
    if (appKey === "gram") {
      extraBanner = `
        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <button class="btn tap-press" style="flex:1;" data-action="gram-tab" data-tab="main">メイン</button>
          <button class="btn tap-press" style="flex:1;" data-action="gram-tab" data-tab="requests">
            リクエスト${state.meta.loopCount >= 2 ? "（捨て垢あり）" : ""}
          </button>
        </div>
      `;
      if (state.gramTab === "requests") {
        const secretBox = state.meta.loopCount >= 2 ? `
          <div class="bubble" style="max-width:100%;margin-top:8px;">
            <div style="font-size:11px;color:var(--text-sub);">差出人不明アカウント</div>
            <div>昨夜の記録、まだ残ってる。パスコードは 0342。</div>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <input id="special-pass-input" class="btn" style="flex:1;cursor:text;" placeholder="4桁パスコード" maxlength="4" />
              <button class="btn tap-press" data-action="unlock-special">解錠</button>
            </div>
          </div>
        ` : `<div style="font-size:13px;color:var(--text-sub);">応援・祝福メッセージ（未承認）</div>`;

        return `
          <div class="screen">
            ${renderAppHeader(title, "go-home")}
            <div class="scroll-area">${extraBanner}${secretBox}</div>
          </div>
        `;
      }
    }

    return `
      <div class="screen">
        ${renderAppHeader(title, "go-home")}
        <div class="scroll-area">${extraBanner}${rows}</div>
      </div>
    `;
  }

  function renderThreadView(state, threadId) {
    const acc = accounts[threadId] || { name: threadId, app: "talk" };
    if (acc.app === "talk") {
      return renderTalkThread(state, threadId);
    }

    const baseList = messages[threadId] || [];
    const replied = state.repliedThreads[threadId];

    const bubbles = baseList.map((m, idx) => {
      const divider = idx === baseList.length - 1 && !state.readThreads[threadId]
        ? `<div class="unread-divider">ここから未読メッセージ</div>`
        : "";
      const cls = m.from === "me" ? "bubble me" : "bubble";
      const sender = m.sender ? `<div style="font-size:11px;color:var(--text-sub);margin-bottom:2px;">${m.sender}</div>` : "";
      return `${divider}<div class="${cls}">${sender}<div>${m.text}</div><div style="font-size:10px;color:var(--text-sub);margin-top:4px;">${m.time || ""}</div></div>`;
    }).join("");

    const replyBubble = replied && routes[threadId]
      ? `<div class="bubble me"><div>${routes[threadId].replyText}</div></div>`
      : "";

    let actions = "";
    if (acc.official) {
      actions = `
        <div class="rich-menu">
          <button class="btn tap-press" data-action="toast" data-msg="新作スパイクの案内を表示しました">新作を見る</button>
          <button class="btn tap-press" data-action="toast" data-msg="キャンペーン対象外です">特典確認</button>
        </div>
      `;
    } else if (routes[threadId] && threadId !== "ego") {
      const label = threadId === "nagi" ? "返信して通話・風呂場を確認" : "この相手に返信して確定";
      actions = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <button class="btn tap-press key-hit" data-action="lock-route" data-route="${threadId}">${label}</button>
        </div>
      `;
    } else if (scenarios.hints && scenarios.hints[threadId]) {
      actions = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <div style="font-size:12px;color:var(--text-sub);">目撃メモ：${scenarios.hints[threadId]}</div>
        </div>
      `;
    }

    return `
      <div class="screen">
        ${renderAppHeader(acc.name, "open-app", "")}
        <div class="scroll-area">${bubbles}${replyBubble}</div>
        ${actions}
      </div>
    `;
  }

  function renderMailApp(state) {
    const folder = state.mailFolder || "inbox";
    const list = (records.mail && records.mail[folder]) || [];
    const items = list.map((m) => `
      <div class="thread-row">
        <div style="flex:1;">
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-sub);">
            <span>${m.label || ""} ${m.star ? "★" : ""}</span>
            <span>${m.time || ""}</span>
          </div>
          <div style="font-weight:700;font-size:14px;margin:2px 0;">${m.subject}</div>
          <div style="font-size:12px;color:var(--text-sub);">${m.body}</div>
        </div>
      </div>
    `).join("");

    return `
      <div class="screen">
        ${renderAppHeader("Mail", "go-home")}
        <div class="scroll-area">
          <div style="display:flex;gap:8px;margin-bottom:10px;">
            <button class="btn tap-press" data-action="mail-folder" data-folder="inbox">受信</button>
            <button class="btn tap-press" data-action="mail-folder" data-folder="drafts">下書き</button>
            <button class="btn tap-press" data-action="mail-folder" data-folder="spam">迷惑</button>
          </div>
          ${items}
        </div>
      </div>
    `;
  }

  function renderMapApp(state) {
    const m = (records && records.map) || (window.GAME_DATA && window.GAME_DATA.map) || {
      hotelName: "Hotel Palm Crown",
      area: "現在地：ホテル客室",
      venueName: "パーティー会場"
    };

    return `
      <div class="screen map-screen">
        ${renderAppHeader("Map", "go-home")}
        <div class="map-canvas">
          <svg viewBox="0 0 390 620" class="map-svg" xmlns="http://www.w3.org/2000/svg" aria-label="現在地マップ">
            <rect width="390" height="620" fill="#d9efd6" />
            <polygon points="0,0 265,0 0,340" fill="#a8dff5" />
            <polygon points="390,260 390,620 140,620" fill="#68c6ea" />
            <polygon points="390,235 390,270 110,620 75,620" fill="#f3e6bd" />

            <path d="M90,415 C115,390 155,400 160,435 C165,465 135,485 110,470 C85,455 75,435 90,415 Z" fill="#9bd8f0" />
            <path d="M275,270 C305,250 345,255 340,285 C335,310 300,320 280,305 C265,295 260,280 275,270 Z" fill="#9bd8f0" />
            <ellipse cx="305" cy="215" rx="22" ry="12" transform="rotate(-35 305 215)" fill="#b7e4c7" />
            <ellipse cx="62" cy="520" rx="28" ry="18" transform="rotate(-25 62 520)" fill="#b7e4c7" />

            <line x1="-15" y1="365" x2="295" y2="-10" stroke="#c8d0d6" stroke-width="26" />
            <line x1="-15" y1="365" x2="295" y2="-10" stroke="#e9eef1" stroke-width="20" />
            <line x1="-15" y1="365" x2="295" y2="-10" stroke="#cfd6dc" stroke-width="1.5" stroke-dasharray="6,6" />

            <path d="M135,175 Q175,190 185,235 Q195,275 155,315 Q120,350 95,390" fill="none" stroke="#eef1f3" stroke-width="9" stroke-linecap="round" />
            <path d="M170,130 Q215,155 245,195 Q275,230 250,275" fill="none" stroke="#eef1f3" stroke-width="7" stroke-linecap="round" />
            <path d="M95,390 Q70,455 125,495 Q180,530 225,470" fill="none" stroke="#eef1f3" stroke-width="6" stroke-linecap="round" />

            <g fill="#f7efe3" stroke="#dfd3c0" stroke-width="2">
              <path d="M95,380 L150,315 L175,335 L120,400 Z" />
              <path d="M60,365 L105,330 L128,358 L83,393 Z" />
              <path d="M150,315 L235,230 L262,258 L177,343 Z" />
              <circle cx="206" cy="286" r="17" fill="#fdfaf5" />
              <path d="M235,230 L295,180 L330,210 L270,260 Z" />
              <path d="M285,155 L340,120 L365,155 L310,190 Z" />
            </g>
          </svg>

          <div class="map-venue-pin" style="left: 71%; top: 31%;">
            <span class="map-venue-dot"></span>
            <span class="map-venue-label">${m.venueName}</span>
          </div>

          <div class="map-user-marker" style="left: 52.8%; top: 46.1%;" title="現在地">
            <span class="map-pulse"></span>
            <span class="map-accuracy"></span>
            <span class="map-dot"></span>
          </div>

          <div class="map-scale">
            <span>50 m</span>
            <div class="map-scale-bar"></div>
          </div>
        </div>

        <div class="map-sheet">
          <div class="map-sheet-handle"></div>
          <div class="map-sheet-title">${m.hotelName}</div>
          <div class="map-sheet-sub">${m.area}</div>
        </div>
      </div>
    `;
  }

  function renderSearchApp(state) {
    const items = (records.searchHistory || []).map((q) => `
      <div class="thread-row"><div style="font-size:14px;">${q}</div></div>
    `).join("");
    return `<div class="screen">${renderAppHeader("Search", "go-home")}<div class="scroll-area">${items}</div></div>`;
  }

  function renderPhotosApp(state) {
    const list = (records.photos || []).map((p) => {
      if (p.hidden && !state.hiddenUnlocked) {
        return `
          <div class="bubble" style="max-width:100%;">
            <div style="font-weight:700;">${p.label}（ロック中）</div>
            <div style="font-size:12px;color:var(--text-sub);margin:6px 0;">4桁パスコードを入力して確認</div>
            <div style="display:flex;gap:8px;">
              <input id="photo-pass-input" class="btn" style="flex:1;cursor:text;" placeholder="0342" maxlength="4" />
              <button class="btn tap-press" data-action="unlock-photo">開く</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="bubble" style="max-width:100%;">
          <div style="font-weight:700;">${p.label}</div>
          <div style="font-size:12px;color:var(--text-sub);">${p.time} / ${p.src}</div>
        </div>
      `;
    }).join("");
    return `<div class="screen">${renderAppHeader("Photos", "go-home")}<div class="scroll-area">${list}</div></div>`;
  }

  function renderMemoApp(state) {
    const items = (records.memos || []).map((m) => `
      <div class="bubble" style="max-width:100%;">
        <div style="font-weight:700;">${m.title}</div>
        <div style="font-size:13px;color:var(--text-sub);margin-top:4px;">${m.locked && !state.hiddenUnlocked ? "ロックされています" : m.body}</div>
      </div>
    `).join("");
    return `<div class="screen">${renderAppHeader("Memo", "go-home")}<div class="scroll-area">${items}</div></div>`;
  }

  function renderAppScreen(state) {
    if (state.screen === "thread" && state.activeThread) {
      return renderThreadView(state, state.activeThread);
    }
    switch (state.activeApp) {
      case "talk": return renderThreadList(state, "talk", "Talk");
      case "chat": return renderThreadList(state, "chat", "Chat");
      case "sms":  return renderThreadList(state, "sms", "メッセージ");
      case "gram": return renderThreadList(state, "gram", "Gram");
      case "mail": return renderMailApp(state);
      case "map":  return renderMapApp(state);
      case "search": return renderSearchApp(state);
      case "photos": return renderPhotosApp(state);
      case "memo": return renderMemoApp(state);
      default: return renderThreadList(state, "talk", "Talk");
    }
  }

  window.RENDER_APPS = {
    renderAppScreen
  };
})();
