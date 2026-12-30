window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.scenarios = {
  routes: {
    hugo: {
      title: "ユーゴー ルート",
      trigger: "bachira -> hugo notify",
      replyText: "昨夜のこと、少し思い出した。",
      followUp: "Gramのリクエストから続報が届く。外へ出る前の気配が消えない。",
      endingId: "END_HUGO"
    },
    rin: {
      title: "凛 ルート",
      trigger: "bachira -> rin option",
      replyText: "……今どこにいる。",
      followUp: "送信取消の跡が残るトークに、短い着信の余韻が重なる。",
      endingId: "END_RIN"
    },
    kaiser: {
      title: "カイザー ルート",
      trigger: "chat -> ness -> kaiser notify",
      replyText: "Wo ist meine Uhr?",
      followUp: "ネスの目撃談と時計の記憶が繋がり、挑発の続きが届く。",
      endingId: "END_KAISER"
    },
    nagi: {
      title: "凪 ルート",
      trigger: "reo -> message -> call -> bath sound",
      replyText: "……お前、まだ風呂場か？",
      followUp: "玲王の連絡のあと、通話越しの水音と寝息が聞こえてくる。",
      endingId: "END_NAGI"
    },
    sae: {
      title: "冴 ルート",
      trigger: "aiku -> sae -> wrong room",
      replyText: "ここ、俺の部屋じゃないよな。",
      followUp: "カードキーとルームナンバーのズレに気づいた瞬間、返信が落ちる。",
      endingId: "END_SAE"
    },
    special: {
      title: "特殊ルート（5人複数攻め・絵心さん除外）",
      trigger: "gram requests + passcode 0342",
      replyText: "0342……全部つながった。",
      followUp: "非表示アルバムの記録が開き、絵心さんを除く5人の痕跡が重なる[span_1](start_span)[span_1](end_span)。",
      endingId: "END_SPECIAL"
    },
    ego: {
      title: "時間切れ回収エンド",
      trigger: "checkout 10:00 without route lock",
      replyText: "……え、絵心さん？",
      followUp: "ドアを開けるとマネージャーではなく絵心さんが立っている。車中で違和感を否定され、他の連絡も遮断される[span_2](start_span)[span_2](end_span)。",
      endingId: "END_EGO"
    }
  },
  hints: {
    bachira: "昨夜の打ち上げ後、凛と一緒だったような……同時に通知も鳴ってた気がする。",
    ness: "カイザー、妙に上機嫌で戻ってきたよ。手首のあたり、気にしてなかった？",
    aiku: "上の階の部屋に案内されてるの、ちらっと見えたけど……自分の部屋だった？"
  }
};
