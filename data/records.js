window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.records = {
  mapTimeline: [
    { time: "20:00 - 23:30", place: "欧州アワード会場", note: "授賞式・レセプション" },
    { time: "23:45 - 01:15", place: "不明なラウンジ / バー", note: "滞在履歴あり（詳細不明）" },
    { time: "01:30 - 現在", place: "ホテル（フロア不明）", note: "チェックアウト 10:00" }
  ],
  searchHistory: [
    "ふつかよい すぐさます",
    "ホテル なくしもの どこに聞く",
    "頭痛薬 海外",
  ],
  mail: {
    inbox: [
      { id: "m1", label: "VIP", star: true, from: "Award Secretariat", subject: "Post-Ceremony Concierge", time: "06:40", body: "Thank you for attending last night. Late checkout requests must be submitted before 09:45." },
      { id: "m2", label: "クラブ", star: false, from: "Club Operations", subject: "Recovery Schedule", time: "08:05", body: "Please confirm your return flight and medical check status." }
    ],
    drafts: [
      { id: "d1", label: "仕事", star: false, to: "絵心 甚八", subject: "Re: 昨夜の件", time: "05:12", body: "昨夜の件ですが、あのとき……" }
    ],
    spam: [
      { id: "s1", label: "仕事", star: true, from: "Hotel Billing", subject: "Detailed Receipt (#0342)", time: "03:42", body: "Room upgrade & minibar charge recorded. Total settled." }
    ]
  },
  photos: [
    { id: "p1", label: "壁紙（スパイク）", time: "昨日 18:10", src: "assets/wallpaper.jpg", hidden: false },
    { id: "p2", label: "非表示：03:42", time: "03:42", src: "assets/img_01.jpg", hidden: true }
  ],
  memos: [
    { id: "memo1", title: "チェックアウト前", locked: false, body: "時計どこ？ 鍵も確認。" },
    { id: "memo2", title: "（鍵）昨夜の控え", locked: true, body: "03:42 / 複数の気配あり" }
  ]
};
