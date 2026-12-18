/* =====================================================================
   FUNENGLISH Kids English News — 호별 콘텐츠 데이터
   ---------------------------------------------------------------------
   ▶ 새 호(제2호, 제3호 …)를 추가하는 방법
     1) 음원 MP3와 1면 삽화를 assets/ 폴더에 넣습니다.
     2) 아래 FUNENGLISH_ISSUES 배열 맨 끝에 같은 모양의 객체를 하나 더 추가합니다.
     3) GitHub에 올리면(push) Vercel이 자동으로 다시 배포합니다.
   ▶ 배열은 오래된 호 → 최신 호 순서로 둡니다. 마지막(최신) 호가 기본으로 열리고,
     상단 ‘호수 선택’에서 지난 호를 고를 수 있습니다.
   ===================================================================== */
window.FUNENGLISH_ISSUES = [
  {
    id: "no01-2026-12-18",
    no: 1,
    label: "제1호 · 2026.12.18 동지 특집",
    dateLong: "2026년 12월 18일 금요일",
    heroSub: "2026년 12월 18일 금요일 · 동지(Winter Solstice) 특집",
    heroTagline: "LEVEL 1 · 2 · 3 세 가지 수준으로 읽는 오늘의 뉴스",
    footer: "제1호 · 2026.12.18",
    cover: {
      webpSmall: "assets/issue01-main-480.webp",
      webp: "assets/issue01-main-960.webp",
      jpgSmall: "assets/issue01-main-480.jpg",
      jpg: "assets/issue01-main-960.jpg",
      alt: "낮은 겨울 해를 올려다보는 아이들과 눈 덮인 한옥 마을, 하늘에 떠 있는 지구",
      caption: "낮은 해를 올려다보는 아이들 · AI 일러스트"
    },

    /* ------------------------------------------------------------ LEVELS */
    levels: [
      {
        id: "level1",
        theme: "navy",
        tab: "Level 1",
        tabSub: "Phonics",
        badge: "LEVEL 1 · Phonics Grad",
        badgeSub: "MAIN STORY · LEVEL 1",
        audience: "초등 1~2학년 · 파닉스 단계 막 끝난 학습자",
        title: "The Day the Sun Is Low!",
        titleKr: "해가 낮게 뜨는 날, 동지",
        audio: "assets/audio/funenglish-level1-soft.mp3",
        durationLabel: "0:14",
        paragraphs: [
          "Dec. 22 is a short day.",
          "The sun gets up late.",
          "It goes down fast.",
          "Earth has a tilt.",
          "The sun stays low in the sky.",
          "Soon the days get long."
        ],
        vocab: [
          { word: "short", ipa: "/ʃɔːrt/", meaning: "짧은", example: "Dec. 22 is a short day.", exampleKr: "12월 22일은 짧은 날이에요." },
          { word: "sun", ipa: "/sʌn/", meaning: "태양, 해", example: "The sun gets up late.", exampleKr: "해가 늦게 떠요." },
          { word: "tilt", ipa: "/tɪlt/", meaning: "기울기, 기울다", example: "Earth has a tilt.", exampleKr: "지구는 기울기를 가지고 있어요." },
          { word: "low", ipa: "/loʊ/", meaning: "낮은, 낮게", example: "The sun stays low in the sky.", exampleKr: "해가 하늘에 낮게 머물러요." },
          { word: "long", ipa: "/lɔːŋ/", meaning: "긴", example: "Soon the days get long.", exampleKr: "곧 낮이 길어져요." }
        ],
        quiz: [
          {
            type: "choice",
            prompt: "When is a short day in the story?",
            options: ["Dec. 22", "June 22", "May 1"],
            answer: 0,
            explain: "본문 첫 문장 ‘Dec. 22 is a short day.’에서 알 수 있어요."
          },
          {
            type: "blank",
            prompt: "Where does the sun stay?",
            stem: "The sun stays [[ ]] in the sky.",
            options: ["low", "high"],
            answer: 0,
            explain: "‘The sun stays low in the sky.’ — 해가 하늘에 낮게 머물러요."
          },
          {
            type: "ox",
            prompt: "Soon the days get long.",
            options: ["O", "X"],
            answer: 0,
            explain: "‘Soon the days get long.’이라고 했어요. 동지가 지나면 곧 낮이 길어져요."
          }
        ],
        translation: "12월 22일은 짧은 날이에요. 해가 늦게 떠요. 빨리 져요. 지구는 기울기가 있어요. 해가 하늘에 낮게 머물러요. 곧 낮이 길어져요."
      },

      {
        id: "level2",
        theme: "teal",
        tab: "Level 2",
        tabSub: "AR 2.0–2.5",
        badge: "LEVEL 2 · AR 2.0 ~ 2.5",
        badgeSub: "MAIN STORY · AR ~2.2",
        audience: "초등 3~4학년 · AR 지수 2~2.5 수준",
        title: "Why Is December 22 So Short?",
        titleKr: "왜 12월 22일은 이렇게 짧을까?",
        audio: "assets/audio/funenglish-level2-soft.mp3",
        durationLabel: "0:54",
        paragraphs: [
          "December 22 is the winter solstice in Korea. It has the shortest daytime of the year. In Seoul, the sun rises at 7:43 a.m. and sets at 5:17 p.m. That gives us only nine hours and thirty-five minutes of sunlight.",
          "Why does this happen? Earth is tilted about 23.5 degrees as it goes around the sun. In winter, our part of Earth leans away from the sun. Sunlight comes in at a slant, and the sun stays low in the sky. On the same day, the sun does not set all day in Antarctica.",
          "Long ago, people called the winter solstice a \"small New Year\" because days begin to grow longer after this day. Many families eat hot red bean porridge, called patjuk, to wish for good luck. After December 22, afternoons slowly get longer every week."
        ],
        vocab: [
          { word: "solstice", ipa: "/ˈsɒlstɪs/ · /ˈsɑːl-/", meaning: "동지, 지점", example: "December 22 is the winter solstice in Korea." },
          { word: "daytime", ipa: "/ˈdeɪtaɪm/", meaning: "낮 시간, 낮 동안", example: "It has the shortest daytime of the year." },
          { word: "tilted", ipa: "/ˈtɪltɪd/", meaning: "기울어진", example: "Earth is tilted about 23.5 degrees." },
          { word: "porridge", ipa: "/ˈpɒrɪdʒ/ · /ˈpɔːr-/", meaning: "죽", example: "Many families eat hot red bean porridge." },
          { word: "longer", ipa: "/ˈlɔːŋɡər/", meaning: "더 긴, 더 길게", example: "Days begin to grow longer after this day." }
        ],
        quiz: [
          {
            type: "choice",
            prompt: "How much sunlight does Seoul get on December 22?",
            options: ["About 14 hours", "9 hours and 35 minutes", "24 hours"],
            answer: 1,
            explain: "‘In Seoul, the sun rises at 7:43 a.m. and sets at 5:17 p.m. That gives us only nine hours and thirty-five minutes of sunlight.’"
          },
          {
            type: "choice",
            prompt: "Why do people call the winter solstice a \"small New Year\"?",
            options: ["Because days begin to grow longer after this day", "Because school starts on Dec. 22"],
            answer: 0,
            explain: "‘…because days begin to grow longer after this day.’ 이날이 지나면 낮이 길어지기 때문이에요."
          },
          {
            type: "blank",
            prompt: "In winter, our part of Earth leans [[ ]] the sun.",
            options: ["toward", "away from"],
            answer: 1,
            explain: "‘In winter, our part of Earth leans away from the sun.’ 겨울에는 태양에서 멀어지는 쪽으로 기울어요."
          }
        ],
        translation: "12월 22일은 한국의 동지예요. 일 년 중 낮 시간이 가장 짧죠. 서울은 오전 7시 43분에 해가 뜨고 오후 5시 17분에 져요. 햇빛이 9시간 35분밖에 없어요. 지구가 태양을 돌며 약 23.5도 기울어져 있기 때문이에요. 겨울에는 우리 쪽 지구가 태양에서 멀어지게 기울어 햇빛이 비스듬히 들어오고 해가 낮게 떠요. 같은 날 남극에서는 하루 종일 해가 지지 않아요. 옛사람들은 이날 뒤로 낮이 길어지기 때문에 동지를 '작은 설'이라 불렀고, 행운을 바라며 팥죽을 먹었어요. 12월 22일 이후 매주 오후가 조금씩 길어져요."
      },

      {
        id: "level3",
        theme: "burgundy",
        tab: "Level 3",
        tabSub: "AR 3.0–5.0",
        badge: "LEVEL 3 · AR 3.0 ~ 5.0",
        badgeSub: "MAIN STORY · AR ~4.2",
        audience: "초등 고학년 · AR 지수 3~5 수준",
        title: "The Winter Solstice: When the Sun Seems to Stand Still",
        titleKr: "태양이 멈춰 서는 것처럼 보일 때",
        audio: "assets/audio/funenglish-level3-soft.mp3",
        durationLabel: "1:13",
        paragraphs: [
          "At 5:50 a.m. Korea time on December 22, the sun reaches its farthest southern point in the sky, marking the winter solstice. Because Earth's axis is tilted at roughly 23.5 degrees, the Northern Hemisphere leans farthest away from the sun in midwinter. As a result, sunlight strikes at a low angle, giving Seoul only nine hours and thirty-five minutes of daylight—from sunrise at 7:43 a.m. to sunset at 5:17 p.m.—while the sun climbs barely twenty-nine degrees above the horizon at noon.",
          "The word solstice comes from Latin roots meaning \"sun\" and \"to stand still,\" since the sun appears to pause its southward shift before reversing course. Meanwhile, the Southern Hemisphere experiences its summer solstice, and Antarctica enjoys twenty-four hours of continuous daylight. Traditionally, Koreans have celebrated the solstice as a \"small New Year,\" sharing hot red bean porridge with rice cake balls, patjuk, to drive away bad luck. Although the coldest weather often arrives later as land and ocean release stored heat slowly, daylight gradually gains minutes each week from this turning point onward."
        ],
        vocab: [
          { word: "axis", ipa: "/ˈæksɪs/", meaning: "자전축, 중심축", example: "Earth's axis is tilted at roughly 23.5 degrees." },
          { word: "horizon", ipa: "/həˈraɪzən/", meaning: "지평선, 수평선", example: "The sun climbs barely twenty-nine degrees above the horizon." },
          { word: "reverse", ipa: "/rɪˈvɜːrs/", meaning: "뒤집다, 방향을 바꾸다", example: "The sun appears to pause before reversing course." },
          { word: "traditionally", ipa: "/trəˈdɪʃənəli/", meaning: "전통적으로", example: "Traditionally, Koreans have celebrated the solstice." },
          { word: "gradually", ipa: "/ˈɡrædʒuəli/", meaning: "점차, 서서히", example: "Daylight gradually gains minutes each week." }
        ],
        quiz: [
          {
            type: "choice",
            prompt: "What does the Latin root of \"solstice\" mean?",
            options: ["Cold wind", "Sun and \"to stand still\"", "Long winter night"],
            answer: 1,
            explain: "‘solstice’는 라틴어 ‘sol(태양)’과 ‘sistere(멈춰 서다)’에서 왔어요."
          },
          {
            type: "choice",
            prompt: "Why does the coldest weather often arrive later than the winter solstice?",
            options: ["Because land and ocean release stored heat slowly", "Because the sun stops shining"],
            answer: 0,
            explain: "‘…the coldest weather often arrives later as land and ocean release stored heat slowly.’ 땅과 바다가 열기를 천천히 내보내기 때문이에요."
          },
          {
            type: "blank",
            prompt: "At noon in Seoul on December 22, the sun climbs barely [[ ]] degrees above the horizon.",
            options: ["twenty-nine", "ninety"],
            answer: 0,
            explain: "‘…the sun climbs barely twenty-nine degrees above the horizon at noon.’ 정오에도 약 29도까지만 올라와요."
          }
        ],
        translation: "12월 22일 한국 시각 오전 5시 50분, 태양은 하늘에서 가장 남쪽 지점에 이르며 동지를 알립니다. 지구의 자전축이 약 23.5도 기울어져 있어 한겨울 북반구는 태양에서 가장 멀리 기울어집니다. 그 결과 햇빛이 낮은 각도로 들어와 서울은 오전 7시 43분 일출부터 오후 5시 17분 일몰까지 9시간 35분만 낮이 이어지고, 정오에도 지평선 위 약 29도까지만 올라옵니다. 'solstice'는 라틴어 '태양'과 '멈춰 서다'에서 유래했습니다. 한편 남반구는 하지이고 남극은 24시간 낮이 이어집니다. 전통적으로 한국인은 악운을 쫓기 위해 새알심을 넣은 붉은 팥죽을 나누어 먹어 왔으며, 동지 이후 매주 낮이 조금씩 길어집니다."
      }
    ],

    /* ------------------------------------------------------------- GUIDE */
    guide: {
      badge: "Teacher & Study Guide",
      badgeSub: "GUIDE",
      title: "Level 1 · 2 · 3 비교 및 수업 활용 가이드",
      subtitle: "동일 주제(동지) · 단계별 난이도 설계",
      principle: {
        title: "원리 도해",
        sub: "동지(12월 22일) 지구 기울기와 낮 길이",
        caption: "겨울에는 우리 쪽 지구가 태양에서 멀어지도록 기울어 햇빛이 비스듬히 들어오고, 해가 낮게 떠요.",
        factTitle: "Dec 22 · Winter Solstice",
        factSub: "동지 한눈에",
        facts: [
          "Shortest day in Korea: 9h 35m",
          "Sunrise 07:43 / Sunset 17:17 (Seoul)",
          "North leans away → low, slant light",
          "After Dec 22: Days grow longer!"
        ]
      },
      compare: {
        title: "레벨별 난이도 및 학습 초점 비교",
        sub: "Level 1 / 2 / 3",
        items: [
          {
            name: "LEVEL 1",
            sub: "(초1~2 · 파닉스 뗀 단계)",
            theme: "navy",
            structure: ["짧은 단문 위주 (6문장, 34단어)", "파닉스 규칙·기본 시각단어 중심"],
            words: "short, sun, tilt, low, long",
            check: "파닉스·기본 문장 따라쓰기 + 기초 사실 확인(객관식·단답·O/X)"
          },
          {
            name: "LEVEL 2",
            sub: "(초3~4 · AR 2.0~2.5)",
            theme: "teal",
            structure: ["복문·연결어 포함 (9문장, ~110단어)", "시제·전치사·비교급(longer) 활용"],
            words: "solstice, daytime, tilted, porridge, longer",
            check: "핵심 사실·이유 문장 따라쓰기 + 인과관계·빈칸 확인"
          },
          {
            name: "LEVEL 3",
            sub: "(초고학년 · AR 3.0~5.0)",
            theme: "burgundy",
            structure: ["복합문·분사·관계절 포함 (2단락, ~175단어)", "정보 설명문·어원(Latin) 이해"],
            words: "axis, horizon, reverse, traditionally, gradually",
            check: "과학·문화 핵심 문장 따라쓰기 + 어원·원인 추론 확인"
          }
        ]
      },
      tips: {
        title: "수업 활용 팁",
        sub: "FUNENGLISH 맞춤",
        items: [
          {
            n: 1,
            theme: "navy",
            title: "레벨별 동시 읽기 · 소리 내어 읽기 (Read Aloud)",
            body: "같은 '동지' 주제이므로 형제·자매나 같은 반 학생이라도 수준에 맞춰 1~3쪽 중 한 장을 골라 읽고, 핵심 단어 5개를 소리 내어 3번씩 읽은 뒤 서로 \"오늘 알게 된 동지 이야기\"를 한국어나 영어로 공유해 보세요."
          },
          {
            n: 2,
            theme: "teal",
            title: "따라쓰기(Trace & Write) → 말하기 연결",
            body: "점선 문장을 따라 쓴 뒤, 마지막 빈칸 문장은 보지 않고 말로 한 번 읽어 본 후 써 보게 하면 철자 정확도와 문장 감각을 함께 기를 수 있습니다."
          },
          {
            n: 3,
            theme: "burgundy",
            title: "Check Reading 오답 피드백",
            body: "틀린 문항은 본문에서 해당 정보가 나온 문장을 직접 손으로 짚어 찾게 한 뒤, 정답을 다시 말하게 해 주세요."
          }
        ]
      }
    }
  }
];

/* TEMP TEST (will be removed right after verification): a second issue to verify multi-issue switching */
window.FUNENGLISH_ISSUES.push(Object.assign({}, window.FUNENGLISH_ISSUES[0], {
  id: "no02-temp-test", no: 2,
  label: "제2호 · 2026.12.25 테스트 호 (임시)",
  heroSub: "2026년 12월 25일 금요일 · 제2호 테스트(임시)",
  footer: "제2호(임시) · 2026.12.25"
}));
