(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const cfg = GAME_DATA.config || {};
  const scenarios = (GAME_DATA.scenarios && GAME_DATA.scenarios.routes) || {};

  let currentState = null;
  let eventsBound = false;

  function saveSafe(state) {
    if (window.GAME_STATE && typeof window.GAME_STATE.saveState === "function") {
      window.GAME_STATE.saveState(state);
    }
  }

  function advanceTime(state, minutesDelta = 1, batteryDelta = 0) {
    if (minutesDelta > 0) {
      state.minutes += minutesDelta;
    }
    const minBattery = cfg.batteryMin ?? 12;
    if (batteryDelta !== 0) {
      state.battery = Math.max(minBattery, state.battery - Math.abs(batteryDelta));
    } else if (minutesDelta > 0) {
      state.battery = Math.max(minBattery, state.battery - 1);
    }

    checkEgoCalls(state);
    checkCheckout(state);
  }

  function checkEgoCalls(state) {
    const calls = cfg.egoCalls || [];
    if (!window.GAME_STATE || typeof window.GAME_STATE.formatMinutes !== "function") {
      return;
    }
    const current = window.GAME_STATE.formatMinutes(state.minutes);
    calls.forEach((hhmm) => {
      if (current >= hhmm && !state.triggeredEgoCalls[hhmm]) {
        state.triggeredEgoCalls[hhmm] = true;
        state.toast = `着信：絵心さん（${hhmm}）`;
      }
    });
  }

  function checkCheckout(state) {
    if (state.endingId) return;
    if (state.minutes >= state.checkoutMinutes) {
      if (!state.lockedRoute) {
        triggerEnding(state, "ego");
      }
    }
  }

  function markThreadRead(state, threadId, timeCost = 0) {
    state.readThreads[threadId] = true;
    if (threadId === "bachira" && !state.bachiraDone) {
      state.bachiraDone = true;
      state.hugoNotifyActive = true;
      state.rinPromptActive = true;
      state.toast = "新着通知：Vivienne Hugo / 糸師 凛の選択肢が開きました";
    }
    if (timeCost > 0) {
      advanceTime(state, timeCost);
    }
  }

  function lockRoute(state, routeKey) {
    if (state.lockedRoute) return state.lockedRoute;
    const route = scenarios[routeKey];
    if (!route) return null;
    state.lockedRoute = routeKey;
    state.repliedThreads[routeKey] = true;
    advanceTime(state, 2);
    triggerEnding(state, routeKey);
    return routeKey;
  }

  function triggerEnding(state, routeKey) {
    const route = scenarios[routeKey] || scenarios.ego;
    state.endingId = route ? route.endingId : "END_EGO";
    state.screen = "ending";

    if (routeKey && routeKey !== "ego") {
      if (!state.meta.clearedRoutes.includes(routeKey)) {
        state.meta.clearedRoutes.push(routeKey);
      }
      if (routeKey === "special") {
        state.meta.unlockedSpecial = true;
      }
    }
    saveSafe(state);
  }

  function tryUnlockHidden(state, code) {
    const expected = cfg.passcode || "0342";
    if (String(code).trim() === expected) {
      state.hiddenUnlocked = true;
      state.toast = "非表示アルバムが解錠されました";
      return true;
    }
    state.passcodeAttempts += 1;
    const limit = cfg.maxPasscodeAttemptsBeforeHint ?? 3;
    if (state.passcodeAttempts >= limit) {
      state.toast = "ヒント：迷惑メールの領収書番号（0342）を確認";
    } else {
      state.toast = "パスコードが一致しません";
    }
    return false;
  }

  function startNextLoop(state) {
    const prevMeta = {
      loopCount: (state.meta.loopCount || 1) + 1,
      clearedRoutes: state.meta.clearedRoutes.slice(),
      unlockedSpecial: Boolean(state.meta.unlockedSpecial)
    };
    const next = window.GAME_STATE.createInitialState(prevMeta);
    next.screen = "home";
    next.toast = `${next.meta.loopCount}周目を開始しました`;
    return next;
  }

  function getAppEl() {
    return document.getElementById("app");
  }

  function showError(message) {
    const app = getAppEl();
    if (!app) return;
    const pre = document.createElement("pre");
    pre.style.cssText = "color:#fff;background:#700;padding:16px;margin:16px;border-radius:8px;white-space:pre-wrap;font-size:12px;";
    pre.textContent = String(message);
    app.innerHTML = "";
    app.appendChild(pre);
  }

  function render(state) {
    const app = getAppEl();
    if (!app) return;
    if (!window.RENDER_OS) {
      showError("RENDER_OS が読み込まれていません");
      return;
    }

    try {
      const status = typeof window.RENDER_OS.renderStatusBar === "function"
        ? window.RENDER_OS.renderStatusBar(state)
        : "";

      let bodyHtml = "";
      if (state.screen === "ending" && typeof window.RENDER_OS.renderEndingScreen === "function") {
        bodyHtml = window.RENDER_OS.renderEndingScreen(state);
      } else if (state.screen === "app" && window.RENDER_APPS && typeof window.RENDER_APPS.renderApp === "function") {
        bodyHtml = window.RENDER_APPS.renderApp(state);
      } else if ((state.screen === "home" || state.screen === "app") && typeof window.RENDER_OS.renderHomeScreen === "function") {
        bodyHtml = window.RENDER_OS.renderHomeScreen(state);
      } else if (typeof window.RENDER_OS.renderLockScreen === "function") {
        bodyHtml = window.RENDER_OS.renderLockScreen(state);
      } else {
        showError(`描画関数が見つかりません（screen: ${state.screen}）`);
        return;
      }

      app.innerHTML = `${status}${bodyHtml}`;
    } catch (err) {
      showError(`RENDER ERROR:\n${err && err.stack ? err.stack : err}`);
    }
  }

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target || !currentState) return;

      const action = target.dataset.action;

      if (action === "unlock") {
        currentState.screen = "home";
        saveSafe(currentState);
        render(currentState);
      } else if (action === "lock") {
        currentState.screen = "lock";
        saveSafe(currentState);
        render(currentState);
      } else if (action === "go-home") {
        currentState.screen = "home";
        currentState.activeApp = "";
        saveSafe(currentState);
        render(currentState);
      } else if (action === "dismiss-toast") {
        currentState.toast = "";
        render(currentState);
      } else if (action === "next-loop") {
        currentState = startNextLoop(currentState);
        saveSafe(currentState);
        render(currentState);
      } else if (action === "open-app") {
        const appId = target.dataset.app || "talk";
        if (window.RENDER_APPS && typeof window.RENDER_APPS.renderApp === "function") {
          currentState.screen = "app";
          currentState.activeApp = appId;
          currentState.toast = "";
        } else {
          currentState.screen = "home";
          currentState.toast = `${appId} を開きました`;
        }
        saveSafe(currentState);
        render(currentState);
      }
    });
  }

  function init() {
    try {
      if (!window.GAME_STATE) {
        showError("GAME_STATE が読み込まれていません");
        return;
      }

      const meta = typeof window.GAME_STATE.loadMeta === "function"
        ? window.GAME_STATE.loadMeta()
        : { loopCount: 1, clearedRoutes: [], unlockedSpecial: false };

      let state = typeof window.GAME_STATE.loadState === "function"
        ? window.GAME_STATE.loadState()
        : null;

      if (!state || !state.screen || !state.meta || !Array.isArray(state.meta.clearedRoutes)) {
        if (typeof window.GAME_STATE.createInitialState !== "function") {
          showError("GAME_STATE.createInitialState が見つかりません");
          return;
        }
        state = window.GAME_STATE.createInitialState(meta);
      }

      currentState = state;
      bindEvents();
      render(currentState);
    } catch (err) {
      showError(`INIT ERROR:\n${err && err.stack ? err.stack : err}`);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.GAME_ENGINE = {
    advanceTime,
    markThreadRead,
    lockRoute,
    triggerEnding,
    tryUnlockHidden,
    startNextLoop,
    render
  };
})();
