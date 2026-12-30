window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.accounts = {
  // Talk（LINE風・単色／文字なしアイコン）
  family:   { app: "talk", name: "潔家",                    iconColor: "#6d8c73", pinned: true,  timeCost: 0 },
  rin:      { app: "talk", name: "糸師 凛",                 iconColor: "#1d5b68", pinned: false, timeCost: 1 },
  nagi:     { app: "talk", name: "凪",                      iconColor: "#6b7280", pinned: false, timeCost: 1 },
  sae:      { app: "talk", name: "S.I",                     iconColor: "#8c2f39", pinned: false, timeCost: 1 },
  reo:      { app: "talk", name: "Reo",                     iconColor: "#5b4a8a", pinned: false, timeCost: 1 },
  chigiri:  { app: "talk", name: "豹馬",                    iconColor: "#b84a62", pinned: false, timeCost: 1 },
  bachira:  { app: "talk", name: "ばちら めぐる",            iconColor: "#c89b2d", pinned: false, timeCost: 0 },
  ichinan:  { app: "talk", name: "一難高校サッカー部XX期",    iconColor: "#4a647c", muted: true,   timeCost: 0 },
  abidas:   { app: "talk", name: "ABIDAS",                  iconColor: "#111827", official: true, timeCost: 0 },

  // Chat（WhatsApp風）
  kaiser:   { app: "chat", name: "Michael.K",               iconColor: "#254e7a", timeCost: 1 },
  ness:     { app: "chat", name: "ネス",                    iconColor: "#5c6f82", timeCost: 0 },
  gesner:   { app: "chat", name: "ゲスナー",                iconColor: "#6e6a63", timeCost: 0 },
  bm_club:  { app: "chat", name: "Bastard München",         iconColor: "#1f2937", readOnly: true, timeCost: 0 },

  // メッセージ（SMS/iMessage風）
  ego:      { app: "sms",  name: "絵心さん",                iconColor: "#27272a", timeCost: 1 },

  // Gram（Instagram風）
  hugo:     { app: "gram", name: "Vivienne Hugo",           handle: "vivienne.hugo.official", iconColor: "#3f3f46", timeCost: 1 },
  aiku:     { app: "gram", name: "愛空",                    handle: "aiku_official",          iconColor: "#4b5563", timeCost: 0 }
};
