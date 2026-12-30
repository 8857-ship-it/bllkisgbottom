(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const cfg = GAME_DATA.config || {};

  function parseMinutes(hhmm) {
    const [h, m] = (hhmm || "09:30").split(":").map(Number);
    return h * 60 + m;
  }

  function formatMinutes(total) {
    const clamped = Math.max(0, total);
    const h = String(Math.floor(clamped / 60) % 24).padStart(2, "0");
    const m = String(clamped % 60).padStart(2, "0");
    return `${h}:${m}`;
  }

  function createInitialState(prevMeta) {
    return {
      screen: "lock",          // lock | home | app | thread | ending
      activeApp: null,
      activeThread: null,
      gramTab: "main",         // main | requests
      mailFolder: "inbox",     // inbox | drafts | spam
      minutes: parseMinutes(cfg.startTime || "09:30"),
      checkoutMinutes: parseMinutes(cfg.checkoutTime || "10:00"),
      battery: cfg.batteryStart ?? 41,
      readThreads: {},
      repliedThreads: {},
      checkedSpots: {},
      bachiraDone: false,
      hugoNotifyActive: false,
      rinPromptActive: false,
      lockedRoute: null,       // 最初に完走した側で固定（競合防止）
      endingId: null,
      triggeredEgoCalls: {},
      toast: null,
      passcodeAttempts: 0,
      hiddenUnlocked: false,
      meta: prevMeta || {
        loopCount: 1,
        clearedRoutes: [],
        unlockedSpecial: false
      }
    };
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(cfg.storageKey || "isagi_0930_save_v1");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed.meta || null;
    } catch (_) {
      return null;
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(
        cfg.storageKey || "isagi_0930_save_v1",
        JSON.stringify({ meta: state.meta })
      );
    } catch (_) {}
  }

  window.GAME_STATE = {
    formatMinutes,
    createInitialState,
    loadMeta,
    saveState
  };
})();
