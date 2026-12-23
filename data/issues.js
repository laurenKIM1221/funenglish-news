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
  },
  /* ============================ ISSUE 2 ============================ */
  {
    "id": "no02-2026-12-23",
    "no": 2,
    "label": "제2호 · 2026.12.23(수) · Small Christmas",
    "dateLong": "2026년 12월 23일 수요일",
    "heroSub": "2026년 12월 23일 수요일 · Small Christmas 특집",
    "heroTagline": "LEVEL 1 · 2 · 3 세 가지 수준으로 읽는 오늘의 뉴스 · Lauren's Proverb Corner",
    "footer": "제2호 · 2026.12.23(수)",
    "cover": {
      "webpSmall": "assets/issue02-main-480.webp",
      "webp": "assets/issue02-main-960.webp",
      "jpgSmall": "assets/issue02-main-480.jpg",
      "jpg": "assets/issue02-main-960.jpg",
      "alt": "작은 크리스마스 트리와 24칸 어드벤트 캘린더, 저금통 옆에서 환하게 웃는 아이",
      "caption": "작은 트리와 24칸 어드벤트 캘린더 · AI 일러스트"
    },
    "levels": [
      {
        "id": "level1",
        "theme": "sky",
        "tab": "Level 1",
        "tabSub": "Target AR 2.0",
        "badge": "LEVEL 1 · Target AR 2.0",
        "badgeSub": "MAIN STORY · LEVEL 1",
        "audience": "초등 1~2학년 · 파닉스 단계 막 끝난 학습자",
        "title": "A Happy Christmas for 10,000 Won",
        "titleKr": "만 원으로 즐기는 행복한 크리스마스",
        "audio": "assets/audio/issue02-level1.mp3",
        "illustration": {
          "webp": "assets/issue02-l1-960.webp",
          "webpSmall": "assets/issue02-l1-480.webp",
          "jpg": "assets/issue02-l1-960.jpg",
          "jpgSmall": "assets/issue02-l1-480.jpg",
          "alt": "작은 크리스마스 트리와 24칸 어드벤트 캘린더, 저금통 옆에서 웃고 있는 아이",
          "caption": "작은 트리와 24칸 어드벤트 캘린더 · AI 일러스트"
        },
        "mode": "sentences",
        "paragraphs": [
          "Christmas is on December 25.",
          "People want a happy Christmas at home.",
          "But big trees and big toys cost a lot.",
          "This year, small things are popular.",
          "A small tree is 9,900 won.",
          "An empty advent calendar costs 3,000 won.",
          "It has 24 small doors.",
          "You open one door every day.",
          "That is 125 won a day for the calendar alone.",
          "You can put candy and small gifts behind the doors.",
          "You don't need a lot of money to enjoy Christmas."
        ],
        "vocab": [
          {
            "word": "popular",
            "ipa": "/ˈpɑːpjəlɚ/",
            "pos": "adj",
            "meaning": "인기 있는",
            "example": "Small things are popular.",
            "exampleKr": "작은 물건들이 인기가 많아요.",
            "audio": "assets/audio/issue02/vocab/popular.mp3"
          },
          {
            "word": "cost",
            "ipa": "/kɑːst/",
            "pos": "verb",
            "meaning": "값이 들다, 비용이 들다",
            "example": "Big toys cost a lot.",
            "exampleKr": "큰 장난감은 값이 많이 들어요.",
            "audio": "assets/audio/issue02/vocab/cost.mp3"
          },
          {
            "word": "advent calendar",
            "ipa": "/ˈædvent ˌkæləndɚ/",
            "pos": "noun",
            "meaning": "어드벤트 캘린더 (24칸 달력)",
            "example": "An empty advent calendar costs 3,000 won.",
            "exampleKr": "빈 어드벤트 캘린더는 3,000원이에요.",
            "audio": "assets/audio/issue02/vocab/advent-calendar.mp3"
          },
          {
            "word": "door",
            "ipa": "/dɔːr/",
            "pos": "noun",
            "meaning": "문",
            "example": "It has 24 small doors.",
            "exampleKr": "그것에는 작은 문이 24개 있어요.",
            "audio": "assets/audio/issue02/vocab/door.mp3"
          },
          {
            "word": "gift",
            "ipa": "/ɡɪft/",
            "pos": "noun",
            "meaning": "선물",
            "example": "You can put small gifts behind the doors.",
            "exampleKr": "문 뒤에 작은 선물을 넣을 수 있어요.",
            "audio": "assets/audio/issue02/vocab/gift.mp3"
          }
        ],
        "quiz": [
          {
            "type": "choice",
            "prompt": "When is Christmas?",
            "options": [
              "December 1",
              "December 25",
              "January 1"
            ],
            "answer": 1,
            "explain": "본문 첫 문장 ‘Christmas is on December 25.’에서 알 수 있어요."
          },
          {
            "type": "short",
            "prompt": "How much is a small tree?",
            "answer": "9,900 won",
            "accept": [
              "9,900 won",
              "9900 won",
              "9,900",
              "9900"
            ],
            "explain": "‘A small tree is 9,900 won.’이라고 했어요."
          },
          {
            "type": "short",
            "prompt": "An advent calendar has [[ ]] small doors.",
            "answer": "24",
            "accept": [
              "24",
              "twenty-four",
              "twenty four"
            ],
            "explain": "‘It has 24 small doors.’라고 했어요."
          }
        ],
        "translation": "크리스마스는 12월 25일이에요. 사람들은 집에서 행복한 크리스마스를 보내고 싶어 해요. 하지만 큰 트리와 큰 장난감은 돈이 많이 들어요. 올해는 작은 물건들이 인기가 많아요. 작은 트리는 9,900원이에요. 빈 어드벤트 캘린더는 3,000원이에요. 그것에는 작은 문이 24개 있어요. 여러분은 매일 문 하나를 열어요. 달력 값만 해도 하루에 125원이에요. 문 뒤에 사탕과 작은 선물을 넣을 수 있어요. 크리스마스를 즐기는 데 돈이 많이 필요하지는 않아요.",
        "trace": [
          "Christmas is on December 25.",
          "An empty advent calendar costs 3,000 won."
        ],
        "free": "You don't need a lot of money to enjoy Christmas."
      },
      {
        "id": "level2",
        "theme": "gold",
        "tab": "Level 2",
        "tabSub": "Target AR 3.0",
        "badge": "LEVEL 2 · Target AR 3.0",
        "badgeSub": "MAIN STORY · LEVEL 2",
        "audience": "초등 3~4학년 · 문장과 문단을 읽는 단계",
        "title": "A Small Christmas with Less Money",
        "titleKr": "적은 돈으로 즐기는 작은 크리스마스",
        "audio": "assets/audio/issue02-level2.mp3",
        "illustration": {
          "webp": "assets/issue02-l2-960.webp",
          "webpSmall": "assets/issue02-l2-480.webp",
          "jpg": "assets/issue02-l2-960.jpg",
          "jpgSmall": "assets/issue02-l2-480.jpg",
          "alt": "24칸 어드벤트 캘린더의 문을 열고 안을 들여다보는 아이",
          "caption": "24칸 어드벤트 캘린더 문을 여는 아이 · AI 일러스트"
        },
        "mode": "paragraph",
        "paragraphs": [
          "Christmas is just around the corner. Many families want to make their home feel special, but big trees and expensive toys can be a burden. This year, small, affordable items are selling well in Korea. For example, a 120-centimeter tree at a convenience store costs 9,900 won, and a Christmas sticker costs 3,000 won.",
          "Advent calendars are also very popular. They usually have 24 doors, from December 1 to Christmas Eve. You open one door every day and find a small gift inside. At Daiso, an empty 24-door calendar costs 3,000 won. That is only 125 won a day for the calendar alone. You can put candy or a small note behind each door.",
          "This way, people can enjoy the holiday without spending too much money."
        ],
        "vocab": [
          {
            "word": "expensive",
            "ipa": "/ɪkˈspensɪv/",
            "pos": "adj",
            "meaning": "값비싼",
            "example": "Expensive toys can be a burden.",
            "exampleKr": "비싼 장난감은 부담이 될 수 있어요.",
            "audio": "assets/audio/issue02/vocab/expensive.mp3"
          },
          {
            "word": "burden",
            "ipa": "/ˈbɝːdən/",
            "pos": "noun",
            "meaning": "부담, 짐",
            "example": "Big trees and expensive toys can be a burden.",
            "exampleKr": "큰 트리와 비싼 장난감은 부담이 될 수 있어요.",
            "audio": "assets/audio/issue02/vocab/burden.mp3"
          },
          {
            "word": "calendar",
            "ipa": "/ˈkæləndɚ/",
            "pos": "noun",
            "meaning": "달력",
            "example": "Advent calendars usually have 24 doors.",
            "exampleKr": "어드벤트 캘린더에는 보통 문이 24개 있어요.",
            "audio": "assets/audio/issue02/vocab/calendar.mp3"
          },
          {
            "word": "empty",
            "ipa": "/ˈempti/",
            "pos": "adj",
            "meaning": "비어 있는, 빈",
            "example": "An empty 24-door calendar costs 3,000 won.",
            "exampleKr": "빈 24칸 달력은 3,000원이에요.",
            "audio": "assets/audio/issue02/vocab/empty.mp3"
          },
          {
            "word": "spend",
            "ipa": "/spend/",
            "pos": "verb",
            "meaning": "(돈·시간을) 쓰다, 지출하다",
            "example": "This way, people can enjoy the holiday without spending too much money.",
            "exampleKr": "이렇게 하면 사람들은 돈을 너무 많이 쓰지 않고 크리스마스를 즐길 수 있어요.",
            "audio": "assets/audio/issue02/vocab/spend.mp3"
          }
        ],
        "quiz": [
          {
            "type": "choice",
            "prompt": "What can be a burden for many families?",
            "options": [
              "Small, affordable items",
              "Big trees and expensive toys",
              "Christmas cards"
            ],
            "answer": 1,
            "explain": "‘…big trees and expensive toys can be a burden.’이라고 했어요."
          },
          {
            "type": "short",
            "prompt": "How much does Daiso's 24-door advent calendar cost?",
            "answer": "3,000 won",
            "accept": [
              "3,000 won",
              "3000 won",
              "3,000",
              "3000"
            ],
            "explain": "‘At Daiso, an empty 24-door calendar costs 3,000 won.’이라고 했어요."
          },
          {
            "type": "short",
            "prompt": "What can you put behind each door?",
            "answer": "candy or a small note",
            "accept": [
              "candy or a small note",
              "candy or small note",
              "candy and a small note",
              "candy, a small note",
              "candy / a small note"
            ],
            "explain": "‘You can put candy or a small note behind each door.’라고 했어요."
          }
        ],
        "translation": "크리스마스가 코앞으로 다가왔어요. 많은 가정이 집을 특별하게 꾸미고 싶어 하지만, 큰 트리와 비싼 장난감은 부담이 될 수 있어요. 올해 한국에서는 작고 가격이 알맞은 물건들이 잘 팔리고 있어요. 예를 들어 편의점의 120센티미터 트리는 9,900원이고, 크리스마스 스티커는 3,000원이에요. 어드벤트 캘린더도 아주 인기가 많아요. 어드벤트 캘린더에는 보통 12월 1일부터 크리스마스 이브까지 문이 24개 있어요. 매일 문 하나를 열면 안에 작은 선물이 들어 있어요. 다이소에서는 빈 24칸 달력이 3,000원이에요. 달력 값만 해도 하루에 125원꼴이지요. 각 문 뒤에 사탕이나 작은 쪽지를 넣을 수 있어요. 이렇게 하면 너무 많은 돈을 쓰지 않고도 휴일을 즐길 수 있어요.",
        "think": {
          "en": "Do you think a gift is better when it is expensive? Why or why not? Write two sentences.",
          "kr": "선물은 비쌀 때 더 좋다고 생각하나요? 왜 그런지 이유를 들어 두 문장으로 써 보세요."
        }
      },
      {
        "id": "level3",
        "theme": "deep",
        "tab": "Level 3",
        "tabSub": "Target AR 4.0",
        "badge": "LEVEL 3 · Target AR 4.0",
        "badgeSub": "MAIN STORY · LEVEL 3",
        "audience": "초등 고학년 · 긴 문단과 인과·비교 읽기",
        "title": "The Rise of a “Small Christmas”: A Lesson in Smart Spending",
        "titleKr": "작은 크리스마스의 등장, 똑똑한 소비 이야기",
        "audio": "assets/audio/issue02-level3.mp3",
        "illustration": {
          "webp": "assets/issue02-l3-960.webp",
          "webpSmall": "assets/issue02-l3-480.webp",
          "jpg": "assets/issue02-l3-960.jpg",
          "jpgSmall": "assets/issue02-l3-480.jpg",
          "alt": "작은 크리스마스 용품 바구니를 들고 환하게 웃는 아이",
          "caption": "작은 크리스마스 용품 바구니를 든 아이 · AI 일러스트"
        },
        "mode": "paragraph",
        "paragraphs": [
          "With Christmas just days away, many Korean shoppers are changing the way they celebrate. Instead of buying large, expensive decorations, they are choosing small items that cost less but make their homes feel warm and festive. According to a report by Edaily on December 21, Daiso’s Christmas sales from November 12 to December 16 rose about 5 percent from the previous year, and some of its Christmas block sets even sold out.",
          "Christmas sales are also rising at convenience stores. GS25’s Christmas-related sales jumped 109.4 percent during the first sixteen days of December compared with the same period last year. Advent calendars are especially popular at CU: its Christmas sales grew 25.9 percent, and three of its top five holiday items were advent calendars.",
          "This tradition, which began in Europe, counts down to Christmas with 24 small doors and a daily surprise. Daiso even sells an empty 24-door calendar for 3,000 won, which works out to just 125 won per day, so customers can fill it with their own candy, notes, or homemade coupons. Retailers say shoppers now care not only about price but also about usefulness and fun. The report suggests that in a time of high prices, one small product can bring many days of joy."
        ],
        "vocab": [
          {
            "word": "decoration",
            "ipa": "/ˌdekəˈreɪʃən/",
            "pos": "noun",
            "meaning": "장식, 장식품",
            "example": "They choose small items instead of big decorations.",
            "exampleKr": "큰 장식품 대신 작은 물건을 골라요.",
            "audio": "assets/audio/issue02/vocab/decoration.mp3"
          },
          {
            "word": "rise",
            "ipa": "/raɪz/",
            "pos": "verb",
            "meaning": "오르다, 증가하다",
            "example": "Daiso’s Christmas sales rose about 5 percent.",
            "exampleKr": "다이소의 크리스마스 매출이 약 5% 올랐어요.",
            "audio": "assets/audio/issue02/vocab/rise.mp3"
          },
          {
            "word": "sell out",
            "ipa": "/sel aʊt/",
            "pos": "phr. v",
            "meaning": "매진되다, 다 팔리다",
            "example": "Some Christmas block sets even sold out.",
            "exampleKr": "일부 크리스마스 블록 세트는 아예 매진되기도 했어요.",
            "audio": "assets/audio/issue02/vocab/sell-out.mp3"
          },
          {
            "word": "tradition",
            "ipa": "/trəˈdɪʃən/",
            "pos": "noun",
            "meaning": "전통",
            "example": "This tradition began in Europe.",
            "exampleKr": "이 전통은 유럽에서 시작됐어요.",
            "audio": "assets/audio/issue02/vocab/tradition.mp3"
          },
          {
            "word": "work out",
            "ipa": "/wɝːk aʊt/",
            "pos": "phr. v",
            "meaning": "(계산해 보니) ~이 되다",
            "example": "It works out to just 125 won per day.",
            "exampleKr": "계산해 보면 하루에 딱 125원이 돼요.",
            "audio": "assets/audio/issue02/vocab/work-out.mp3"
          }
        ],
        "quiz": [
          {
            "type": "choice",
            "prompt": "How much did Daiso’s Christmas sales rise?",
            "options": [
              "about 5 percent",
              "about 25.9 percent",
              "about 109.4 percent"
            ],
            "answer": 0,
            "explain": "‘…Daiso’s Christmas sales … rose about 5 percent…’라고 했어요."
          },
          {
            "type": "short",
            "prompt": "By what percentage did GS25's Christmas-related sales increase?",
            "answer": "109.4 percent",
            "accept": [
              "109.4 percent",
              "109.4%",
              "109.4",
              "109.4 %"
            ],
            "explain": "‘GS25’s Christmas-related sales jumped 109.4 percent…’라고 했어요."
          },
          {
            "type": "short",
            "prompt": "According to retailers, what do shoppers care about now?",
            "answer": "price, usefulness, and fun",
            "accept": [
              "price, usefulness, and fun",
              "price, usefulness, fun",
              "price usefulness and fun",
              "price usefulness fun"
            ],
            "explain": "‘Retailers say shoppers now care not only about price but also about usefulness and fun.’라고 했어요."
          }
        ],
        "translation": "크리스마스가 며칠 앞으로 다가오면서, 많은 한국 소비자가 크리스마스를 즐기는 방식을 바꾸고 있어요. 크고 비싼 장식품을 사는 대신, 값은 덜 들지만 집을 따뜻하고 축제 분위기로 만들어 주는 작은 물건들을 고르고 있어요. 12월 21일 이데일리 보도에 따르면, 다이소의 11월 12일부터 12월 16일까지 크리스마스 매출은 지난해보다 약 5퍼센트 올랐고, 일부 크리스마스 블록 세트는 아예 매진되기도 했어요. 편의점에서도 크리스마스 매출이 오르고 있어요. GS25의 크리스마스 관련 매출은 12월 첫 16일 동안 지난해 같은 기간보다 109.4퍼센트 급증했어요. CU에서는 어드벤트 캘린더가 특히 인기가 많아요. 크리스마스 매출이 25.9퍼센트 늘었고, 인기 휴일 상품 상위 5개 중 3개가 어드벤트 캘린더였어요. 유럽에서 시작된 이 전통은 작은 문 24개와 매일의 깜짝 선물로 크리스마스를 카운트다운해요. 다이소는 빈 24칸 달력까지 3,000원에 팔고 있어요. 하루에 딱 125원꼴이지요. 그래서 손님들은 자기만의 사탕, 쪽지, 직접 만든 쿠폰으로 채울 수 있어요. 소매업체들은 소비자가 이제 가격뿐 아니라 쓸모와 재미도 따진다고 말해요. 이 보도는 물가가 높은 시기에도 작은 물건 하나가 여러 날의 기쁨을 가져올 수 있다고 전해요.",
        "think": {
          "en": "In a time of high prices, which is the most important when you buy a gift: price, usefulness, or fun? Give an example. Write three sentences.",
          "kr": "물가가 높을 때 선물을 살 때 가장 중요한 것은 가격, 쓸모, 재미 중 무엇인가요? 예를 들어 세 문장으로 써 보세요."
        }
      }
    ],
    "proverb": {
      "title": "Lauren's Proverb Corner",
      "sub": "이번 주의 영어 속담 · Lauren 선생님이 고른 한 마디",
      "proverb": "A penny saved is a penny earned.",
      "proverbKr": "한 푼 아끼는 것은 한 푼 버는 것과 같다.",
      "meaningEn": "something you say that means it is wise to save money",
      "meaningSrc": "Cambridge Advanced Learner’s Dictionary & Thesaurus (Cambridge University Press)",
      "explainKr": "‘penny’는 미국·영국의 아주 작은 동전이에요. 돈을 아끼는 것은 새로 버는 것만큼 소중하다는 뜻이지요. 크리스마스에 작은 소품과 3,000원짜리 어드벤트 캘린더로 기분을 내는 기사와도 잘 어울려요.",
      "example": "I put 100 won in my piggy bank every day. My dad says, “A penny saved is a penny earned.”",
      "exampleKr": "나는 매일 저금통에 100원을 넣어요. 아빠는 ‘한 푼 아끼는 건 한 푼 버는 것과 같단다’라고 말씀하세요.",
      "didYouKnow": "미국에서 ‘penny’는 1달러의 1/100인 동전이에요. 작아도 하나씩 모으면 커져요. 이 속담은 17세기 조지 허버트의 속담집에 조금 다른 모습(‘A penny spar’d is twice got’)으로 실리기도 했대요.",
      "challenge": "100일 도전! 100원짜리 동전을 하루에 하나씩 100일 동안 모으면? 100 won × 100 days = 10,000 won!",
      "source": "출처 · Cambridge Dictionary ‘a penny saved is a penny earned’ · Merriam-Webster ‘a penny saved (is a penny earned)’ · Dictionary.com · Phrases.org.uk",
      "illustration": {
        "webp": "assets/issue02-proverb-960.webp",
        "webpSmall": "assets/issue02-proverb-480.webp",
        "jpg": "assets/issue02-proverb-960.jpg",
        "jpgSmall": "assets/issue02-proverb-480.jpg",
        "alt": "동전 하나를 저금통에 넣고 있는 아이와 동전 더미",
        "caption": "동전 하나를 저금통에 넣는 아이 · AI 일러스트"
      }
    }
  }
];
