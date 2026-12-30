(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const accounts = GAME_DATA.accounts || {};
  const messages = GAME_DATA.messages || {};
  const records = GAME_DATA.records || {};
  const scenarios = GAME_DATA.scenarios || {};
  const routes = scenarios.routes || {};

  function renderAppHeader(title, backAction, rightHtml = "") {
    return `
      <div class="app-header">
        <button class="btn tap-press" data-action="${backAction}">戻る</button>
        <div style="font-weight:700;font-size:15px;">${title}</div>
        <div>${rightHtml}</div>
      </div>
    `;
  }

  function renderThreadList(state, appKey, title) {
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
    const items = (records.mapTimeline || []).map((t) => `
      <div class="thread-row">
        <div>
          <div style="font-size:12px;color:var(--text-sub);">${t.time}</div>
          <div style="font-weight:700;font-size:14px;">${t.place}</div>
          <div style="font-size:12px;color:var(--text-sub);">${t.note}</div>
        </div>
      </div>
    `).join("");
    return `<div class="screen">${renderAppHeader("Map", "go-home")}<div class="scroll-area">${items}</div></div>`;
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
