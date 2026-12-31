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
            <div class="line-row-time">${escapeHtml(timeLabel)}</div>
            ${unread ? `<span class="${badgeClass}">${escapeHtml(acc.unreadCount || 1)}</span>` : ""}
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
          </div>
        </div>
        <div class="line-list-scroll">
          ${rows || `<div class="line-hint-text" style="padding:20px 0;">トークはありません</div>`}
        </div>
      </div>
    `;
  }

  function renderTalkThread(state, threadId) {
    const acc = accounts[threadId] || { id: threadId, name: threadId, app: "talk" };
    const msgs = getThreadMessages(threadId);
    let dividerInserted = false;

    const body = msgs.map((m) => {
      const isMe = m.from === "me" || m.sender === "me";
      const showDivider = m.unreadStart && !dividerInserted;
      if (showDivider) dividerInserted = true;
      const dividerHtml = showDivider
        ? `<div class="line-unread-divider"><span>ここから未読メッセージ</span></div>`
        : "";

      if (m.canceled) {
        return `
          ${dividerHtml}
          <div class="line-unread-divider"><span>${escapeHtml(m.time || "")} メッセージの送信を取り消しました</span></div>
        `;
      }

      if (isMe) {
        return `
          ${dividerHtml}
          <div class="line-msg-row is-me">
            <div class="line-msg-time">${escapeHtml(m.time || "")}</div>
            <div class="line-bubble me">${escapeHtml(m.text || "")}</div>
          </div>
        `;
      }

      return `
        ${dividerHtml}
        <div class="line-msg-row">
          <div class="line-msg-col">
            ${m.senderName ? `<div class="line-msg-sender">${escapeHtml(m.senderName)}</div>` : ""}
            <div class="line-bubble">${escapeHtml(m.text || "")}</div>
          </div>
          <div class="line-msg-time">${escapeHtml(m.time || "")}</div>
        </div>
      `;
    }).join("");

    let footerHtml = "";
    if (acc.category === "official" || Array.isArray(acc.richMenu)) {
      const items = acc.richMenu || ["新作を見る", "キャンペーン"];
      footerHtml = `
        <div class="rich-menu">
          ${items.map((label) => `
            <button class="btn" data-action="toast" data-msg="${escapeHtml(label)}（閲覧専用）">${escapeHtml(label)}</button>
          `).join("")}
        </div>
      `;
    } else if (acc.routeKey && scenarios[acc.routeKey]) {
      const r = scenarios[acc.routeKey];
      footerHtml = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <button class="btn key-hit" data-action="lock-route" data-route="${escapeHtml(acc.routeKey)}">
            返信する：${escapeHtml(r.choiceLabel || r.title || `${acc.name}に返す`)}
          </button>
        </div>
      `;
    } else if (threadId === "rin" && state.rinPromptActive && scenarios.rin) {
      footerHtml = `
        <div class="rich-menu" style="grid-template-columns:1fr;">
          <button class="btn key-hit" data-action="lock-route" data-route="rin">
            返信する：昨夜のことを聞いてみる
          </button>
        </div>
      `;
    }

    return `
      <div class="screen line-chat-screen">
        <div class="line-chat-header">
          <button class="line-back-btn is-white" data-action="open-app" data-app="talk">＜ 戻る</button>
          <div class="line-chat-title">${escapeHtml(acc.name || threadId)}</div>
          <div class="line-chat-spacer"></div>
        </div>
        <div class="line-chat-scroll">
          ${body || `<div class="line-hint-text">メッセージはありません</div>`}
        </div>
        ${footerHtml}
      </div>
    `;
  }

  /* ===== Chat（WhatsApp風） ===== */
  function renderChatList(state) {
    const list = getThreadsByApp("chat");
    const rows = list.map((acc) => {
      const msgs = getThreadMessages(acc.id);
      const last = msgs[msgs.length - 1] || {};
      const unread = !state.readThreads[acc.id];
      return `
        <div class="thread-row" data-action="open-thread" data-thread="${escapeHtml(acc.id)}">
          <div class="avatar-solid" style="background:${escapeHtml(acc.color || "#10b981")};"></div>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:14px;">${escapeHtml(acc.name || acc.id)}</div>
            <div style="font-size:12px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${escapeHtml(last.text || acc.preview || "")}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            <span style="font-size:11px;color:var(--text-sub);">${escapeHtml(last.time || acc.lastTime || "")}</span>
            ${unread ? `<span class="badge" style="position:static;">1</span>` : ""}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="screen">
        ${renderAppHeader("Chat", "go-home")}
        <div class="scroll-area">${rows || `<div style="color:var(--text-sub);font-size:13px;">チャットはありません</div>`}</div>
      </div>
    `;
  }

  function renderGenericThread(state, threadId, backApp) {
    const acc = accounts[threadId] || { id: threadId, name: threadId };
    const msgs = getThreadMessages(threadId);
    const body = msgs.map((m) => {
      const isMe = m.from === "me" || m.sender === "me";
      return `<div class="bubble ${isMe ? "me" : ""}">${escapeHtml(m.text || "")}</div>`;
    }).join("");

    const routeBtn = acc.routeKey && scenarios[acc.routeKey]
      ? `<div class="rich-menu" style="grid-template-columns:1fr;">
           <button class="btn" data-action="lock-route" data-route="${escapeHtml(acc.routeKey)}">
             返信する：${escapeHtml(scenarios[acc.routeKey].choiceLabel || `${acc.name}に返す`)}
           </button>
         </div>`
      : "";

    return `
      <div class="screen">
        ${renderAppHeader(acc.name || threadId, "open-app", `data-app="${escapeHtml(backApp)}"`)}
        <div class="scroll-area">${body || `<div style="color:var(--text-sub);font-size:13px;">メッセージはありません</div>`}</div>
        ${routeBtn}
      </div>
    `;
  }

  /* ===== SMS（メッセージ / 絵心さん） ===== */
  function renderSmsList(state) {
    const list = getThreadsByApp("sms");
    const rows = list.map((acc) => {
      const msgs = getThreadMessages(acc.id);
      const last = msgs[msgs.length - 1] || {};
      const unread = !state.readThreads[acc.id];
      return `
        <div class="thread-row" data-action="open-thread" data-thread="${escapeHtml(acc.id)}">
          <div class="avatar-solid" style="background:${escapeHtml(acc.color || "#22c55e")};"></div>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:14px;">${escapeHtml(acc.name || acc.id)}</div>
            <div style="font-size:12px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${escapeHtml(last.text || acc.preview || "")}
            </div>
          </div>
          ${unread ? `<span class="badge" style="position:static;">1</span>` : ""}
        </div>
      `;
    }).join("");

    return `
      <div class="screen">
        ${renderAppHeader("メッセージ", "go-home")}
        <div class="scroll-area">${rows || `<div style="color:var(--text-sub);font-size:13px;">メッセージはありません</div>`}</div>
      </div>
    `;
  }

  /* ===== Mail ===== */
  function renderMailApp(state) {
    const folder = state.mailFolder || "inbox";
    const mailData = records.mail || {};
    const items = Array.isArray(mailData[folder]) ? mailData[folder] : [];

    const tabs = [
      { id: "inbox", label: "受信" },
      { id: "draft", label: "下書き" },
      { id: "spam", label: "迷惑メール" }
    ].map((t) => `
      <button class="btn" style="${folder === t.id ? "background:#2563eb;border-color:#2563eb;" : ""}" data-action="mail-folder" data-folder="${t.id}">
        ${t.label}
      </button>
    `).join("");

    const listHtml = items.map((item) => `
      <div class="bubble" style="max-width:100%;margin-bottom:10px;">
        <div style="font-weight:700;font-size:14px;">${escapeHtml(item.subject || "（件名なし）")}</div>
        <div style="font-size:11px;color:var(--text-sub);margin:2px 0 6px;">${escapeHtml(item.from || "")} ${escapeHtml(item.time || "")}</div>
        <div style="font-size:13px;line-height:1.5;">${escapeHtml(item.body || "")}</div>
      </div>
    `).join("");

    return `
      <div class="screen">
        ${renderAppHeader("Mail", "go-home")}
        <div style="display:flex;gap:8px;padding:10px 16px;">${tabs}</div>
        <div class="scroll-area">
          ${listHtml || `<div style="color:var(--text-sub);font-size:13px;">メールはありません</div>`}
        </div>
      </div>
    `;
  }

  /* ===== Gram ===== */
  function renderGramApp(state) {
    const tab = state.gramTab || "main";
    const list = getThreadsByApp("gram").filter((acc) => {
      if (tab === "request") return acc.category === "request";
      return acc.category !== "request";
    });

    const tabs = `
      <div style="display:flex;gap:8px;padding:10px 16px;">
        <button class="btn" style="${tab === "main" ? "background:#2563eb;border-color:#2563eb;" : ""}" data-action="gram-tab" data-tab="main">メイン</button>
        <button class="btn" style="${tab === "request" ? "background:#2563eb;border-color:#2563eb;" : ""}" data-action="gram-tab" data-tab="request">リクエスト</button>
      </div>
    `;

    const rows = list.map((acc) => `
      <div class="thread-row" data-action="open-thread" data-thread="${escapeHtml(acc.id)}">
        <div class="avatar-solid" style="background:${escapeHtml(acc.color || "#ec4899")};"></div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:14px;">${escapeHtml(acc.name || acc.id)}</div>
          <div style="font-size:12px;color:var(--text-sub);">${escapeHtml(acc.preview || "DMを表示")}</div>
        </div>
      </div>
    `).join("");

    return `
      <div class="screen">
        ${renderAppHeader("Gram", "go-home")}
        ${tabs}
        <div class="scroll-area">${rows || `<div style="color:var(--text-sub);font-size:13px;">DMはありません</div>`}</div>
      </div>
    `;
  }

  /* ===== Map ===== */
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
          <svg viewBox="0 0 390 620" preserveAspectRatio="xMidYMid slice" class="map-svg" xmlns="http://www.w3.org/2000/svg" aria-label="現在地マップ">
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
            <span class="map-venue-label">${escapeHtml(m.venueName)}</span>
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
          <div class="map-sheet-title">${escapeHtml(m.hotelName)}</div>
          <div class="map-sheet-sub">${escapeHtml(m.area)}</div>
        </div>
      </div>
    `;
  }

  /* ===== Search ===== */
  function renderSearchApp() {
    const items = Array.isArray(records.search) ? records.search : [];
    const html = items.map((s) => `
      <div class="bubble" style="max-width:100%;">
        <div style="font-size:13px;">${escapeHtml(typeof s === "string" ? s : s.query || "")}</div>
        ${s && s.time ? `<div style="font-size:11px;color:var(--text-sub);margin-top:2px;">${escapeHtml(s.time)}</div>` : ""}
      </div>
    `).join("");

    return `
      <div class="screen">
        ${renderAppHeader("Search", "go-home")}
        <div class="scroll-area">${html || `<div style="color:var(--text-sub);font-size:13px;">検索履歴はありません</div>`}</div>
      </div>
    `;
  }

  /* ===== Photos ===== */
  function renderPhotosApp(state) {
    const unlockBlock = state.hiddenUnlocked
      ? `<div class="bubble" style="max-width:100%;">非表示アルバム：解錠済み</div>`
      : `
        <div class="bubble" style="max-width:100%;display:flex;flex-direction:column;gap:8px;">
          <div style="font-weight:700;font-size:14px;">非表示アルバム（ロック中）</div>
          <input id="photo-pass-input" type="password" inputmode="numeric" placeholder="パスコード4桁"
            style="padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:#0f172a;color:#fff;" />
          <button class="btn" data-action="unlock-photo">解錠する</button>
        </div>
      `;

    return `
      <div class="screen">
        ${renderAppHeader("Photos", "go-home")}
        <div class="scroll-area">${unlockBlock}</div>
      </div>
    `;
  }

  /* ===== Memo ===== */
  function renderMemoApp(state) {
    const memos = Array.isArray(records.memos) ? records.memos : [];
    const listHtml = memos.map((m) => `
      <div class="bubble" style="max-width:100%;margin-bottom:10px;">
        <div style="font-weight:700;font-size:14px;">${escapeHtml(m.title || "メモ")}</div>
        <div style="font-size:13px;line-height:1.5;margin-top:4px;">${escapeHtml(m.body || "")}</div>
      </div>
    `).join("");

    const specialLock = `
      <div class="bubble" style="max-width:100%;display:flex;flex-direction:column;gap:8px;">
        <div style="font-weight:700;font-size:14px;">ロックされたメモ</div>
        <input id="special-pass-input" type="password" inputmode="numeric" placeholder="パスコード4桁"
          style="padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:#0f172a;color:#fff;" />
        <button class="btn" data-action="unlock-special">開く</button>
      </div>
    `;

    return `
      <div class="screen">
        ${renderAppHeader("Memo", "go-home")}
        <div class="scroll-area">
          ${listHtml}
          ${specialLock}
        </div>
      </div>
    `;
  }

  /* ===== メイン振り分け ===== */
  function renderAppScreen(state) {
    const app = state.activeApp || "talk";
    const threadId = state.activeThread || "";

    if (state.screen === "thread" && threadId) {
      if (app === "talk") return renderTalkThread(state, threadId);
      return renderGenericThread(state, threadId, app);
    }

    if (app === "talk") return renderTalkList(state);
    if (app === "chat") return renderChatList(state);
    if (app === "sms") return renderSmsList(state);
    if (app === "mail") return renderMailApp(state);
    if (app === "gram") return renderGramApp(state);
    if (app === "map") return renderMapApp(state);
    if (app === "search") return renderSearchApp(state);
    if (app === "photos") return renderPhotosApp(state);
    if (app === "memo") return renderMemoApp(state);

    return `
      <div class="screen">
        ${renderAppHeader(app, "go-home")}
        <div class="scroll-area" style="color:var(--text-sub);font-size:13px;">このアプリは準備中です</div>
      </div>
    `;
  }

  window.RENDER_APPS = {
    renderAppScreen
  };
})();
