/* =====================================================================
   FUNENGLISH Kids English News — app logic
   - data/issues.js 의 FUNENGLISH_ISSUES 배열을 읽어 화면을 그립니다.
   - 탭: Level 1 · Level 2 · Level 3 · (이슈에 있으면) Proverb / Guide
   - 지문 카드 탭(또는 ▶ 버튼) → 해당 레벨 MP3 재생/일시정지
   - 진행 바 + 속도(0.85x · 1.0x · 1.15x)
   - 핵심 단어 표(POS 품사 칼럼 · Example Sentences)
   - Read & Write(따라 쓰기) · Think & Write(3줄 쓰기)
   - Reading Comprehension 즉시 채점(선택형 · 단답형)
   - Lauren's Proverb Corner
   ===================================================================== */
(function () {
  'use strict';

  var ISSUES = Array.isArray(window.FUNENGLISH_ISSUES) ? window.FUNENGLISH_ISSUES.slice() : [];
  var SPEEDS = [0.85, 1, 1.15];
  var SPEED_KEY = 'funenglish-speed-v1';

  var ICON = {
    play: '<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .5.5.8.9.5l10.4-6.8c.4-.2.4-.8 0-1L8.9 4.7c-.4-.3-.9 0-.9.5z" fill="currentColor"/></svg>',
    pause: '<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.2" y="4.8" width="4.2" height="14.4" rx="1.3" fill="currentColor"/><rect x="13.6" y="4.8" width="4.2" height="14.4" rx="1.3" fill="currentColor"/></svg>',
    speaker: '<svg class="icon-speak" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.4h3.4L11.5 5v14l-4.6-4.4H3.5z" fill="currentColor"/><path d="M15 8.6a5.2 5.2 0 0 1 0 6.8M17.6 6a8.8 8.8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    chevron: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var DIAGRAM_SVG = '' +
    '<svg class="diagram-svg" viewBox="0 0 620 300" role="img" aria-label="동지 원리 도해: 태양에서 비스듬히 들어오는 햇빛과 23.5도 기울어진 지구">' +
      '<circle cx="120" cy="146" r="62" fill="#F9D79B"/>' +
      '<circle cx="120" cy="146" r="44" fill="#F2A93B"/>' +
      '<text x="120" y="242" text-anchor="middle" class="svg-sun">SUN</text>' +
      '<text x="120" y="262" text-anchor="middle" class="svg-kr">(태양)</text>' +
      '<g fill="none" stroke="#E39A2E" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round">' +
        '<path d="M182 138 L345 125"/>' +
        '<path d="M183 146 L341 146"/>' +
        '<path d="M182 154 L345 167"/>' +
      '</g>' +
      '<circle cx="430" cy="146" r="88" fill="#EFF6FF" stroke="#1D6FE2" stroke-width="3.5"/>' +
      '<line x1="349.3" y1="110.9" x2="510.7" y2="181.1" stroke="#9DBFE6" stroke-width="1.6" stroke-dasharray="2 5"/>' +
      '<line x1="476" y1="40" x2="384" y2="252" stroke="#1557B0" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>' +
      '<text x="490" y="54" class="svg-deg">23.5°</text>' +
      '<text x="452" y="102" text-anchor="middle" class="svg-ns">North</text>' +
      '<text x="407" y="200" text-anchor="middle" class="svg-ns">South</text>' +
    '</svg>';

  var els = {
    heroSub: document.getElementById('heroSub'),
    heroTagline: document.getElementById('heroTagline'),
    issueSelect: document.getElementById('issueSelect'),
    cover: document.getElementById('cover'),
    coverSourceWebp: document.getElementById('coverSourceWebp'),
    coverSourceJpg: document.getElementById('coverSourceJpg'),
    coverImg: document.getElementById('coverImg'),
    coverCaption: document.getElementById('coverCaption'),
    tabbar: document.getElementById('tabbar'),
    tabsInner: document.getElementById('tabsInner'),
    panels: document.getElementById('panels'),
    footerLeft: document.getElementById('footerLeft'),
    footerRight: document.getElementById('footerRight')
  };

  var state = {
    issues: [],
    issue: null,
    activeTab: null,
    speed: loadSpeed(),
    audios: {},
    wordEl: null,
    wordBtn: null
  };

  /* ----------------------------------------------------------- helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;';
    });
  }

  function richText(s) {
    return esc(s).replace(/\[\[\s*\]\]/g, '<span class="blank" role="img" aria-label="빈칸"></span>');
  }

  /* Answers are compared without case, spaces or punctuation:
     "9,900 won" == "9900won", "109.4 percent" == "109.4%" == "1094". */
  function normText(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[^a-z0-9가-힣]+/g, '');
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function loadSpeed() {
    try {
      var v = parseFloat(window.localStorage.getItem(SPEED_KEY));
      if (SPEEDS.indexOf(v) !== -1) return v;
    } catch (err) {}
    return 1;
  }

  function saveSpeed(v) {
    try { window.localStorage.setItem(SPEED_KEY, String(v)); } catch (err) {}
  }

  function findLevel(levelId) {
    if (!state.issue) return null;
    for (var i = 0; i < state.issue.levels.length; i++) {
      if (state.issue.levels[i].id === levelId) return state.issue.levels[i];
    }
    return null;
  }

  /* ------------------------------------------------------------ markup */
  function buildTabs(issue) {
    var html = '';
    var count = 0;
    issue.levels.forEach(function (lv) {
      count++;
      html += '<button type="button" class="tab" data-tab="' + esc(lv.id) + '" data-accent="' + esc(lv.theme) + '" aria-pressed="false">' +
                '<span class="tab-name">' + esc(lv.tab) + '</span>' +
                '<span class="tab-sub">' + esc(lv.tabSub || '') + '</span>' +
              '</button>';
    });
    if (issue.proverb) {
      count++;
      html += '<button type="button" class="tab" data-tab="proverb" data-accent="gold" aria-pressed="false">' +
                '<span class="tab-name">Proverb</span>' +
                '<span class="tab-sub">Lauren\'s Corner</span>' +
              '</button>';
    }
    if (issue.guide) {
      count++;
      html += '<button type="button" class="tab" data-tab="guide" data-accent="sky" aria-pressed="false">' +
                '<span class="tab-name">Guide</span>' +
                '<span class="tab-sub">Teacher</span>' +
              '</button>';
    }
    els.tabsInner.innerHTML = html;
    els.tabsInner.style.gridTemplateColumns = 'repeat(' + Math.max(1, count) + ', 1fr)';
  }

  function illustrationHtml(ill, cls) {
    if (!ill) return '';
    var sizes = '(max-width: 600px) calc(100vw - 72px), 460px';
    return '<figure class="illust ' + (cls || '') + '">' +
      '<picture>' +
        '<source srcset="' + esc(ill.webpSmall) + ' 480w, ' + esc(ill.webp) + ' 960w" type="image/webp" sizes="' + sizes + '">' +
        '<source srcset="' + esc(ill.jpgSmall) + ' 480w, ' + esc(ill.jpg) + ' 960w" type="image/jpeg" sizes="' + sizes + '">' +
        '<img src="' + esc(ill.jpg) + '" loading="lazy" decoding="async" alt="' + esc(ill.alt || '') + '">' +
      '</picture>' +
      (ill.caption ? '<figcaption>' + esc(ill.caption) + '</figcaption>' : '') +
    '</figure>';
  }

  function vocabCardsHtml(level) {
    return '<ul class="vocab-list">' + level.vocab.map(function (v) {
      return '<li class="vocab-card">' +
        '<div class="vocab-top">' +
          '<span class="vocab-word">' + esc(v.word) + '</span>' +
          '<span class="vocab-ipa">' + esc(v.ipa) + '</span>' +
          '<span class="vocab-mean">' + esc(v.meaning) + '</span>' +
        '</div>' +
        '<p class="vocab-ex">' + esc(v.example) + '</p>' +
        (v.exampleKr ? '<p class="vocab-ex-kr">' + esc(v.exampleKr) + '</p>' : '') +
      '</li>';
    }).join('') + '</ul>';
  }

  function vocabTableHtml(level) {
    var rows = level.vocab.map(function (v) {
      return '<tbody class="vocab-group">' +
        '<tr class="vg-main">' +
          '<td class="v-word">' +
            '<span class="v-word-row">' +
              '<span class="v-word-text">' + esc(v.word) + '</span>' +
              (v.audio
                ? '<button type="button" class="word-audio" data-role="wordAudio" data-src="' + esc(v.audio) + '" data-word="' + esc(v.word) + '" aria-label="' + esc(v.word) + ' 발음 듣기" aria-pressed="false">' + ICON.speaker + ICON.pause + '</button>'
                : '') +
            '</span>' +
          '</td>' +
          '<td class="v-ipa">' + esc(v.ipa) + '</td>' +
          '<td class="v-pos">' + (v.pos ? '<span class="pos-chip">' + esc(v.pos) + '</span>' : '') + '</td>' +
          '<td class="v-mean">' + esc(v.meaning) + '</td>' +
        '</tr>' +
        '<tr class="vg-ex">' +
          '<td colspan="4">' +
            '<span class="v-ex-label">Example Sentences 관련 예문</span>' +
            '<p class="v-ex">' + esc(v.example) + '</p>' +
            (v.exampleKr ? '<p class="v-ex-kr">' + esc(v.exampleKr) + '</p>' : '') +
          '</td>' +
        '</tr>' +
      '</tbody>';
    }).join('');

    return '<div class="vocab-table-wrap">' +
      '<table class="vocab-table">' +
        '<thead><tr>' +
          '<th scope="col" class="th-word">Word</th>' +
          '<th scope="col" class="th-ipa">Pronunciation</th>' +
          '<th scope="col" class="th-pos">POS</th>' +
          '<th scope="col" class="th-mean">Meaning</th>' +
        '</tr></thead>' +
        rows +
      '</table>' +
    '</div>';
  }

  function quizItemsHtml(level) {
    return level.quiz.map(function (q, qi) {
      if (q.type === 'short') {
        return '<li class="quiz-item is-short" data-qi="' + qi + '">' +
          '<div class="quiz-q">' +
            '<span class="q-badge" aria-hidden="true">Q' + (qi + 1) + '</span>' +
            '<div class="q-text"><p class="q-prompt">' + richText(q.prompt) + '</p></div>' +
          '</div>' +
          '<div class="short-row">' +
            '<input class="short-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="답을 써 보세요" aria-label="Q' + (qi + 1) + ' 답">' +
            '<button type="button" class="short-check" data-role="checkShort">확인</button>' +
          '</div>' +
          '<div class="feedback" role="status" aria-live="polite" hidden></div>' +
        '</li>';
      }
      var optionsClass = q.type === 'choice' ? 'options' : (q.type === 'ox' ? 'options is-ox' : 'options is-two');
      var opts = q.options.map(function (label, oi) {
        var mark = q.type === 'choice' ? '<span class="opt-mark" aria-hidden="true">' + (oi + 1) + '</span>' : '';
        return '<button type="button" class="opt" data-opt="' + oi + '">' +
          mark +
          '<span class="opt-label">' + esc(label) + '</span>' +
          '<span class="opt-flag" aria-hidden="true"></span>' +
        '</button>';
      }).join('');
      return '<li class="quiz-item" data-qi="' + qi + '">' +
        '<div class="quiz-q">' +
          '<span class="q-badge" aria-hidden="true">Q' + (qi + 1) + '</span>' +
          '<div class="q-text">' +
            '<p class="q-prompt">' + richText(q.prompt) + '</p>' +
            (q.stem ? '<p class="q-stem">' + richText(q.stem) + '</p>' : '') +
          '</div>' +
        '</div>' +
        '<div class="' + optionsClass + '" role="group" aria-label="Q' + (qi + 1) + ' 보기">' + opts + '</div>' +
        '<div class="feedback" role="status" aria-live="polite" hidden></div>' +
      '</li>';
    }).join('');
  }

  function writeBlockHtml(level) {
    if (!level.trace || !level.trace.length) return '';
    var items = level.trace.map(function (s, i) {
      return '<li class="trace-item" data-ti="' + i + '" data-answer="' + esc(s) + '">' +
        '<p class="trace-sentence">' + esc(s) + '</p>' +
        '<div class="write-row">' +
          '<input class="write-input" type="text" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="점선 문장을 따라 써 보세요" aria-label="따라 쓰기 ' + (i + 1) + '">' +
          '<button type="button" class="write-check" data-role="checkWrite">확인</button>' +
        '</div>' +
        '<div class="feedback" role="status" aria-live="polite" hidden></div>' +
      '</li>';
    }).join('');
    var free = '';
    if (level.free) {
      free = '<div class="free-write">' +
        '<p class="free-sentence"><span class="free-tag">직접 써 보세요</span>' + esc(level.free) + '</p>' +
        '<textarea class="ruled-box ruled-2" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="직접 써 보기" placeholder="직접 써 보세요"></textarea>' +
      '</div>';
    }
    return '<section class="block write-block">' +
      '<div class="card-block">' +
        '<div class="card-bar is-gold">' +
          '<h3 class="bar-title">따라 쓰기</h3>' +
          '<span class="bar-en">Read &amp; Write</span>' +
        '</div>' +
        '<div class="card-body is-plain">' +
          '<ol class="trace-list">' + items + '</ol>' + free +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function thinkBlockHtml(level) {
    if (!level.think) return '';
    return '<section class="block think-block">' +
      '<div class="card-block">' +
        '<div class="card-bar is-gold">' +
          '<h3 class="bar-title">생각해 보기 · 영작</h3>' +
          '<span class="bar-en">Think &amp; Write</span>' +
        '</div>' +
        '<div class="card-body is-tint">' +
          '<p class="think-en">' + esc(level.think.en) + '</p>' +
          '<p class="think-kr">' + esc(level.think.kr) + '</p>' +
          '<textarea class="ruled-box ruled-3" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="Think and Write 답 쓰기" placeholder="Write your answer here"></textarea>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function levelPanelHtml(level) {
    var isLines = level.paragraphs.length >= 4 && level.paragraphs.every(function (p) { return p.length < 80; });
    var paragraphs = level.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var hasPos = level.vocab.some(function (v) { return !!v.pos; });
    var vocabHtml = hasPos ? vocabTableHtml(level) : vocabCardsHtml(level);

    return '<section class="panel" id="panel-' + esc(level.id) + '" data-panel="' + esc(level.id) + '" data-accent="' + esc(level.theme) + '" aria-label="' + esc(level.badge) + '" hidden>' +
      '<div class="level-head">' +
        '<div class="level-badges">' +
          '<span class="badge">' + esc(level.badge) + '</span>' +
          '<span class="badge-sub">' + esc(level.badgeSub) + '</span>' +
        '</div>' +
        '<h2 class="level-title">' + esc(level.title) + '</h2>' +
        '<p class="level-title-kr">' + esc(level.titleKr) + '</p>' +
        '<p class="level-audience">' + esc(level.audience) + '</p>' +
      '</div>' +

      '<section class="story-card" data-level="' + esc(level.id) + '" aria-label="오늘의 이야기. 카드를 누르면 음원이 재생되거나 일시정지됩니다.">' +
        '<div class="story-top">' +
          '<span class="story-label">Today\'s Story <em>카드를 탭해 들으세요</em></span>' +
          '<span class="listen-chip" aria-hidden="true">' + ICON.speaker + '<span class="chip-text">듣기</span><span class="eq"><i></i><i></i><i></i></span></span>' +
        '</div>' +
        illustrationHtml(level.illustration, 'story-illust') +
        '<div class="story-body' + (isLines ? ' is-lines' : '') + '">' + paragraphs + '</div>' +
        '<div class="player">' +
          '<button type="button" class="play-btn" data-role="playBtn" aria-label="음원 재생">' + ICON.play + ICON.pause + '</button>' +
          '<div class="progress-wrap">' +
            '<input class="progress" data-role="progress" type="range" min="0" max="100" step="0.1" value="0" aria-label="재생 진행 바">' +
            '<div class="time-row"><span class="time-now" data-role="now">0:00</span><span class="time-total" data-role="total">' + esc(level.durationLabel || '--:--') + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="speed-row" role="group" aria-label="재생 속도">' +
          '<span class="speed-label">속도</span>' +
          '<button type="button" class="speed-chip" data-speed="0.85" aria-pressed="false">0.85x</button>' +
          '<button type="button" class="speed-chip" data-speed="1" aria-pressed="false">1.0x</button>' +
          '<button type="button" class="speed-chip" data-speed="1.15" aria-pressed="false">1.15x</button>' +
        '</div>' +
      '</section>' +
      '<audio data-audio="' + esc(level.id) + '" preload="metadata" src="' + esc(level.audio) + '"></audio>' +

      '<section class="translation">' +
        '<button type="button" class="trans-toggle" aria-expanded="false" aria-controls="trans-' + esc(level.id) + '">' +
          '<span class="trans-emoji" aria-hidden="true">📖</span>' +
          '<span class="trans-label">우리말 해석 보기</span>' +
          ICON.chevron +
        '</button>' +
        '<div class="trans-body" id="trans-' + esc(level.id) + '" hidden>' +
          '<p class="trans-kicker">우리말 뜻</p>' +
          '<p class="trans-text">' + esc(level.translation || '') + '</p>' +
        '</div>' +
      '</section>' +

      '<section class="block vocab-block">' +
        (hasPos
          ? '<div class="card-block">' +
              '<div class="card-bar is-sky">' +
                '<h3 class="bar-title">오늘의 핵심 단어</h3>' +
                '<span class="bar-en">Key Vocabulary · 🔊 단어를 눌러 발음을 들어 보세요</span>' +
              '</div>' +
              '<div class="card-body is-table">' + vocabHtml + '</div>' +
            '</div>'
          : '<header class="block-head">' +
              '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>오늘의 핵심 단어</h3>' +
              '<p class="block-sub">Main Story Vocabulary · 소리 내어 3번 읽기</p>' +
            '</header>' + vocabHtml) +
      '</section>' +

      writeBlockHtml(level) +

      '<section class="block quiz-block">' +
        (hasPos
          ? '<div class="card-block">' +
              '<div class="card-bar is-sky">' +
                '<h3 class="bar-title">내용 확인 퀴즈</h3>' +
                '<span class="bar-en">Reading Comprehension</span>' +
                '<span class="score-chip" data-role="score" aria-live="polite">0/' + level.quiz.length + '점</span>' +
              '</div>' +
              '<div class="card-body">' +
                '<ol class="quiz-list">' + quizItemsHtml(level) + '</ol>' +
                '<div class="quiz-result" data-role="result" hidden>' +
                  '<p class="result-score" data-role="resultScore"></p>' +
                  '<p class="result-msg" data-role="resultMsg"></p>' +
                  '<button type="button" class="retry-btn" data-role="retry">다시 풀기</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          : '<header class="block-head">' +
              '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>Check Reading</h3>' +
              '<p class="block-sub">내용 확인 퀴즈 · 보기를 누르면 바로 채점돼요</p>' +
              '<span class="score-chip" data-role="score" aria-live="polite">0/' + level.quiz.length + '점</span>' +
            '</header>' +
            '<ol class="quiz-list">' + quizItemsHtml(level) + '</ol>' +
            '<div class="quiz-result" data-role="result" hidden>' +
              '<p class="result-score" data-role="resultScore"></p>' +
              '<p class="result-msg" data-role="resultMsg"></p>' +
              '<button type="button" class="retry-btn" data-role="retry">다시 풀기</button>' +
            '</div>') +
      '</section>' +

      thinkBlockHtml(level) +
    '</section>';
  }

  function proverbPanelHtml(P) {
    if (!P) return '';
    return '<section class="panel proverb" id="panel-proverb" data-panel="proverb" data-accent="gold" aria-label="Lauren&#39;s Proverb Corner" hidden>' +
      '<div class="proverb-card">' +
        '<div class="proverb-head">' +
          '<p class="proverb-title">' + esc(P.title) + '</p>' +
          '<p class="proverb-sub">' + esc(P.sub) + '</p>' +
        '</div>' +
        '<div class="proverb-body">' +
          '<p class="proverb-quote">“' + esc(P.proverb) + '”</p>' +
          '<p class="proverb-kr">' + esc(P.proverbKr) + '</p>' +
          '<div class="proverb-rule" aria-hidden="true"></div>' +
          illustrationHtml(P.illustration, 'proverb-illust') +
          '<div class="proverb-meaning">' +
            '<p class="proverb-label">Meaning</p>' +
            '<p class="proverb-meaning-en">' + esc(P.meaningEn) + '</p>' +
            '<p class="proverb-src">' + esc(P.meaningSrc) + '</p>' +
            '<p class="proverb-explain">' + esc(P.explainKr) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<section class="block proverb-example-card">' +
        '<p class="ex-label">Example Sentence</p>' +
        '<p class="ex-en">' + esc(P.example) + '</p>' +
        '<p class="ex-kr">' + esc(P.exampleKr) + '</p>' +
      '</section>' +

      '<div class="proverb-two">' +
        '<section class="mini-card is-sky">' +
          '<p class="mini-title"><span class="mini-dot" aria-hidden="true"></span>Did you know?</p>' +
          '<p class="mini-body">' + esc(P.didYouKnow) + '</p>' +
        '</section>' +
        '<section class="mini-card is-gold">' +
          '<p class="mini-title"><span class="mini-dot" aria-hidden="true"></span>100-Day Savings Challenge!</p>' +
          '<p class="mini-body">' + esc(P.challenge) + '</p>' +
        '</section>' +
      '</div>' +

      (P.source ? '<p class="proverb-source">' + esc(P.source) + '</p>' : '') +
    '</section>';
  }

  function guidePanelHtml(g) {
    if (!g) return '';
    var p = g.principle || {};
    var facts = (p.facts || []).map(function (f, i, arr) {
      return '<li' + (i === arr.length - 1 ? ' class="is-gold"' : '') + '>' + esc(f) + '</li>';
    }).join('');
    var compare = ((g.compare && g.compare.items) || []).map(function (it) {
      return '<div class="compare-card" data-accent="' + esc(it.theme) + '">' +
        '<p class="compare-name">' + esc(it.name) + ' <small>' + esc(it.sub) + '</small></p>' +
        '<div class="compare-row"><p class="compare-label">문장 구조</p><p class="compare-val">' + it.structure.map(esc).join('<br>') + '</p></div>' +
        '<div class="compare-row"><p class="compare-label">핵심 단어</p><p class="compare-val en">' + esc(it.words) + '</p></div>' +
        '<div class="compare-row"><p class="compare-label">따라쓰기 &amp; Check</p><p class="compare-val">' + esc(it.check) + '</p></div>' +
      '</div>';
    }).join('');
    var tips = ((g.tips && g.tips.items) || []).map(function (t) {
      return '<li class="tip" data-accent="' + esc(t.theme) + '">' +
        '<span class="tip-num" aria-hidden="true">' + esc(t.n) + '</span>' +
        '<div class="tip-main">' +
          '<p class="tip-title">' + esc(t.title) + '</p>' +
          '<p class="tip-body">' + esc(t.body) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    return '<section class="panel guide" id="panel-guide" data-panel="guide" data-accent="sky" aria-label="Teacher and Study Guide" hidden>' +
      '<div class="level-head">' +
        '<div class="level-badges">' +
          '<span class="badge">' + esc(g.badge) + '</span>' +
          '<span class="badge-sub">' + esc(g.badgeSub) + '</span>' +
        '</div>' +
        '<h2 class="level-title">' + esc(g.title) + '</h2>' +
        '<p class="level-title-kr">' + esc(g.subtitle) + '</p>' +
      '</div>' +

      '<section class="block">' +
        '<header class="block-head">' +
          '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>' + esc(p.title) + '</h3>' +
          '<p class="block-sub">' + esc(p.sub) + '</p>' +
        '</header>' +
        '<div class="guide-diagram">' + DIAGRAM_SVG + '<p class="diagram-caption">' + esc(p.caption) + '</p></div>' +
        '<div class="fact-card">' +
          '<p class="fact-title">' + esc(p.factTitle) + '</p>' +
          '<p class="fact-sub">' + esc(p.factSub) + '</p>' +
          '<ul class="fact-list">' + facts + '</ul>' +
        '</div>' +
      '</section>' +

      '<section class="block">' +
        '<header class="block-head">' +
          '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>' + esc(g.compare.title) + '</h3>' +
          '<p class="block-sub">' + esc(g.compare.sub) + '</p>' +
        '</header>' +
        '<div class="compare-list">' + compare + '</div>' +
      '</section>' +

      '<section class="block">' +
        '<header class="block-head">' +
          '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>' + esc(g.tips.title) + '</h3>' +
          '<p class="block-sub">' + esc(g.tips.sub) + '</p>' +
        '</header>' +
        '<ol class="tips-list">' + tips + '</ol>' +
      '</section>' +
    '</section>';
  }

  /* ------------------------------------------------------------- audio */
  function setupAudio(level) {
    var panel = els.panels.querySelector('.panel[data-panel="' + level.id + '"]');
    if (!panel) return;
    var card = panel.querySelector('.story-card');
    var el = panel.querySelector('audio[data-audio="' + level.id + '"]');
    if (!card || !el) return;

    var refs = {
      el: el,
      card: card,
      playBtn: card.querySelector('[data-role="playBtn"]'),
      chipText: card.querySelector('.chip-text'),
      prog: card.querySelector('[data-role="progress"]'),
      now: card.querySelector('[data-role="now"]'),
      total: card.querySelector('[data-role="total"]')
    };
    state.audios[level.id] = refs;

    try { el.playbackRate = state.speed; } catch (err) {}

    el.addEventListener('loadedmetadata', function () {
      if (isFinite(el.duration) && el.duration > 0) refs.total.textContent = fmtTime(el.duration);
    });
    el.addEventListener('durationchange', function () {
      if (isFinite(el.duration) && el.duration > 0) refs.total.textContent = fmtTime(el.duration);
    });
    el.addEventListener('timeupdate', function () {
      var d = el.duration;
      if (!isFinite(d) || d <= 0) return;
      var pct = Math.max(0, Math.min(100, (el.currentTime / d) * 100));
      refs.prog.value = pct;
      refs.prog.style.setProperty('--p', pct + '%');
      refs.now.textContent = fmtTime(el.currentTime);
    });
    el.addEventListener('play', function () {
      card.classList.add('is-playing');
      refs.playBtn.setAttribute('aria-label', '음원 일시정지');
      refs.chipText.textContent = '듣는 중';
    });
    el.addEventListener('pause', function () {
      setPausedUI(refs);
    });
    el.addEventListener('ended', function () {
      setPausedUI(refs);
      refs.prog.value = 100;
      refs.prog.style.setProperty('--p', '100%');
      if (isFinite(el.duration) && el.duration > 0) refs.now.textContent = fmtTime(el.duration);
    });
    el.addEventListener('error', function () {
      setPausedUI(refs);
      refs.chipText.textContent = '음원 오류';
    });
  }

  function setPausedUI(refs) {
    refs.card.classList.remove('is-playing');
    refs.playBtn.setAttribute('aria-label', '음원 재생');
    if (refs.chipText.textContent !== '음원 오류') refs.chipText.textContent = '듣기';
  }

  function pauseAllAudio() {
    Object.keys(state.audios).forEach(function (id) {
      try { state.audios[id].el.pause(); } catch (err) {}
    });
  }

  /* ------------------------------------------------------------ word audio */
  /* One shared <audio> element plays the tapped vocabulary word; starting a word
     pauses the story narration and any other word, and starting a story pauses the word. */
  function ensureWordAudio() {
    if (state.wordEl) return state.wordEl;
    var el = new Audio();
    el.preload = 'none';
    el.addEventListener('ended', function () { clearWordUI(); });
    el.addEventListener('error', function () { clearWordUI(); });
    state.wordEl = el;
    return el;
  }

  function clearWordUI() {
    if (state.wordBtn) {
      state.wordBtn.classList.remove('is-playing');
      state.wordBtn.setAttribute('aria-pressed', 'false');
    }
    state.wordBtn = null;
  }

  function stopWordAudio() {
    if (state.wordEl && !state.wordEl.paused) {
      try { state.wordEl.pause(); } catch (err) {}
    }
    clearWordUI();
  }

  function toggleWordAudio(btn) {
    var src = btn.getAttribute('data-src');
    if (!src) return;
    var el = ensureWordAudio();
    if (state.wordBtn === btn && !el.paused) {
      stopWordAudio();
      return;
    }
    stopWordAudio();
    pauseAllAudio();
    try { el.currentTime = 0; } catch (err) {}
    el.src = src;
    state.wordBtn = btn;
    btn.classList.add('is-playing');
    btn.setAttribute('aria-pressed', 'true');
    var pr = el.play();
    if (pr && typeof pr.catch === 'function') {
      pr.catch(function () { clearWordUI(); });
    }
  }

  function togglePlay(levelId) {
    var a = state.audios[levelId];
    if (!a) return;
    var el = a.el;
    if (el.paused) {
      if (el.ended || (isFinite(el.duration) && el.duration > 0 && el.currentTime >= el.duration - 0.05)) {
        try { el.currentTime = 0; } catch (err) {}
        a.prog.value = 0;
        a.prog.style.setProperty('--p', '0%');
        a.now.textContent = '0:00';
      }
      Object.keys(state.audios).forEach(function (id) {
        if (id !== levelId) {
          try { state.audios[id].el.pause(); } catch (err) {}
        }
      });
      stopWordAudio();
      try { el.playbackRate = state.speed; } catch (err) {}
      var promise = el.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(function () { setPausedUI(a); });
      }
    } else {
      el.pause();
    }
  }

  function setSpeed(v) {
    if (SPEEDS.indexOf(v) === -1) v = 1;
    state.speed = v;
    saveSpeed(v);
    Object.keys(state.audios).forEach(function (id) {
      try { state.audios[id].el.playbackRate = v; } catch (err) {}
    });
    applySpeedUI();
  }

  function applySpeedUI() {
    var chips = els.panels.querySelectorAll('.speed-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = parseFloat(chips[i].getAttribute('data-speed')) === state.speed;
      chips[i].classList.toggle('is-active', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  /* --------------------------------------------------------------- quiz */
  function answerQuestion(optBtn) {
    if (optBtn.disabled) return;
    var item = optBtn.closest('.quiz-item');
    if (!item || item.getAttribute('data-answered') === '1') return;
    var panel = item.closest('.panel');
    var level = findLevel(panel.getAttribute('data-panel'));
    if (!level) return;
    var qi = parseInt(item.getAttribute('data-qi'), 10);
    var q = level.quiz[qi];
    var picked = parseInt(optBtn.getAttribute('data-opt'), 10);
    var correct = picked === q.answer;

    item.setAttribute('data-answered', '1');
    item.setAttribute('data-correct', correct ? '1' : '0');

    var opts = item.querySelectorAll('.opt');
    for (var i = 0; i < opts.length; i++) {
      var b = opts[i];
      var oi = parseInt(b.getAttribute('data-opt'), 10);
      b.disabled = true;
      var flag = b.querySelector('.opt-flag');
      if (oi === picked) {
        b.classList.add(correct ? 'is-correct' : 'is-wrong');
        if (flag) flag.textContent = correct ? '✓' : '✗';
      } else if (!correct && oi === q.answer) {
        b.classList.add('is-answer');
        if (flag) flag.textContent = '✓';
      } else {
        b.classList.add('is-dim');
      }
    }

    var fb = item.querySelector('.feedback');
    fb.className = 'feedback ' + (correct ? 'is-ok' : 'is-no');
    fb.innerHTML = correct
      ? '<span class="fb-icon" aria-hidden="true">✓</span><span><strong>정답이에요!</strong> ' + esc(q.explain) + '</span>'
      : '<span class="fb-icon" aria-hidden="true">✗</span><span><strong>아쉬워요!</strong> 정답은 <strong>' + esc(q.options[q.answer]) + '</strong> · ' + esc(q.explain) + '</span>';
    fb.hidden = false;

    updateScore(panel);
  }

  function answerShort(item) {
    if (!item || item.getAttribute('data-answered') === '1') return;
    var panel = item.closest('.panel');
    var level = findLevel(panel.getAttribute('data-panel'));
    if (!level) return;
    var qi = parseInt(item.getAttribute('data-qi'), 10);
    var q = level.quiz[qi];
    var input = item.querySelector('.short-input');
    var btn = item.querySelector('[data-role="checkShort"]');
    var val = input.value.trim();
    if (!val) { input.focus(); return; }

    var accepted = (q.accept && q.accept.length ? q.accept : [q.answer]).map(normText);
    var correct = accepted.indexOf(normText(val)) !== -1;

    item.setAttribute('data-answered', '1');
    item.setAttribute('data-correct', correct ? '1' : '0');
    input.disabled = true;
    input.classList.add(correct ? 'is-correct' : 'is-wrong');
    if (btn) btn.disabled = true;

    var fb = item.querySelector('.feedback');
    fb.className = 'feedback ' + (correct ? 'is-ok' : 'is-no');
    fb.innerHTML = correct
      ? '<span class="fb-icon" aria-hidden="true">✓</span><span><strong>정답이에요!</strong> ' + esc(q.explain) + '</span>'
      : '<span class="fb-icon" aria-hidden="true">✗</span><span><strong>아쉬워요!</strong> 정답은 <strong>' + esc(q.answer) + '</strong> · ' + esc(q.explain) + '</span>';
    fb.hidden = false;

    updateScore(panel);
  }

  function checkWrite(item) {
    if (!item) return;
    var input = item.querySelector('.write-input');
    if (!input) return;
    var val = input.value.trim();
    if (!val) { input.focus(); return; }
    var ok = normText(val) === normText(item.getAttribute('data-answer'));
    var fb = item.querySelector('.feedback');
    input.classList.toggle('is-correct', ok);
    input.classList.toggle('is-wrong', !ok);
    fb.className = 'feedback ' + (ok ? 'is-ok' : 'is-no');
    fb.innerHTML = ok
      ? '<span class="fb-icon" aria-hidden="true">✓</span><span><strong>정확해요!</strong> 문장을 잘 썼어요.</span>'
      : '<span class="fb-icon" aria-hidden="true">✗</span><span><strong>아직이에요.</strong> 점선 문장을 다시 보면서 써 보세요.</span>';
    fb.hidden = false;
  }

  function resultMessage(score, total) {
    if (total > 0 && score === total) return '모든 문제를 맞혔어요! 완벽해요.';
    if (score === 0) return '본문을 다시 읽고 도전해 봐요.';
    if (score * 2 >= total) return '잘했어요! 틀린 문제는 해설을 다시 확인해 봐요.';
    return '본문을 다시 읽고 틀린 문제를 확인해 봐요.';
  }

  function updateScore(panel) {
    var items = panel.querySelectorAll('.quiz-item');
    var total = items.length;
    var answered = 0;
    var score = 0;
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute('data-answered') === '1') {
        answered++;
        if (items[i].getAttribute('data-correct') === '1') score++;
      }
    }
    var chip = panel.querySelector('[data-role="score"]');
    if (chip) chip.textContent = score + '/' + total + '점';
    var res = panel.querySelector('[data-role="result"]');
    if (!res) return;
    if (total > 0 && answered === total) {
      res.hidden = false;
      var scoreEl = res.querySelector('[data-role="resultScore"]');
      var msgEl = res.querySelector('[data-role="resultMsg"]');
      scoreEl.textContent = score + '/' + total + '점!' + (score === total ? ' 🎉' : '');
      msgEl.textContent = resultMessage(score, total);
    } else {
      res.hidden = true;
    }
  }

  function resetQuiz(panel) {
    var items = panel.querySelectorAll('.quiz-item');
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it.removeAttribute('data-answered');
      it.removeAttribute('data-correct');
      var opts = it.querySelectorAll('.opt');
      for (var j = 0; j < opts.length; j++) {
        var b = opts[j];
        b.disabled = false;
        b.classList.remove('is-correct', 'is-wrong', 'is-answer', 'is-dim');
        var flag = b.querySelector('.opt-flag');
        if (flag) flag.textContent = '';
      }
      var shortInput = it.querySelector('.short-input');
      if (shortInput) {
        shortInput.disabled = false;
        shortInput.value = '';
        shortInput.classList.remove('is-correct', 'is-wrong');
        var shortBtn = it.querySelector('[data-role="checkShort"]');
        if (shortBtn) shortBtn.disabled = false;
      }
      var fb = it.querySelector('.feedback');
      fb.hidden = true;
      fb.innerHTML = '';
      fb.className = 'feedback';
    }
    updateScore(panel);
    var quizBlock = panel.querySelector('.quiz-block');
    if (quizBlock) {
      var top = quizBlock.getBoundingClientRect().top + (window.pageYOffset || 0) - els.tabbar.offsetHeight - 10;
      window.scrollTo(0, Math.max(0, top));
    }
  }

  /* -------------------------------------------------------- translation */
  function toggleTranslation(btn) {
    var body = document.getElementById(btn.getAttribute('aria-controls'));
    if (!body) return;
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    body.hidden = open;
    var label = btn.querySelector('.trans-label');
    if (label) label.textContent = open ? '우리말 해석 보기' : '우리말 해석 접기';
  }

  /* -------------------------------------------------------------- events */
  function onPanelClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var chip = t.closest('.speed-chip');
    if (chip) { setSpeed(parseFloat(chip.getAttribute('data-speed'))); return; }

    var playBtn = t.closest('[data-role="playBtn"]');
    if (playBtn) {
      var card = playBtn.closest('.story-card');
      if (card) togglePlay(card.getAttribute('data-level'));
      return;
    }

    var wordBtn = t.closest('[data-role="wordAudio"]');
    if (wordBtn) { toggleWordAudio(wordBtn); return; }

    var opt = t.closest('.opt');
    if (opt) { answerQuestion(opt); return; }

    var shortBtn = t.closest('[data-role="checkShort"]');
    if (shortBtn) { answerShort(shortBtn.closest('.quiz-item')); return; }

    var writeBtn = t.closest('[data-role="checkWrite"]');
    if (writeBtn) { checkWrite(writeBtn.closest('.trace-item')); return; }

    var retry = t.closest('[data-role="retry"]');
    if (retry) {
      var panel = retry.closest('.panel');
      if (panel) resetQuiz(panel);
      return;
    }

    var trans = t.closest('.trans-toggle');
    if (trans) { toggleTranslation(trans); return; }

    var story = t.closest('.story-card');
    if (story) {
      if (t.closest('.player') || t.closest('.speed-row')) return;
      togglePlay(story.getAttribute('data-level'));
    }
  }

  function onPanelInput(e) {
    var input = e.target;
    if (!input || !input.classList) return;
    if (input.classList.contains('progress')) {
      var card = input.closest('.story-card');
      if (!card) return;
      var a = state.audios[card.getAttribute('data-level')];
      if (!a) return;
      var d = a.el.duration;
      if (isFinite(d) && d > 0) {
        var pct = parseFloat(input.value);
        a.el.currentTime = (pct / 100) * d;
        input.style.setProperty('--p', pct + '%');
        a.now.textContent = fmtTime(a.el.currentTime);
      }
      return;
    }
    if (input.classList.contains('write-input')) {
      var item = input.closest('.trace-item');
      if (!item) return;
      input.classList.remove('is-correct', 'is-wrong');
      var fb = item.querySelector('.feedback');
      if (fb) { fb.hidden = true; fb.className = 'feedback'; fb.innerHTML = ''; }
    }
  }

  function onPanelKeydown(e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (!t || !t.classList) return;
    if (t.classList.contains('short-input')) {
      e.preventDefault();
      answerShort(t.closest('.quiz-item'));
    } else if (t.classList.contains('write-input')) {
      e.preventDefault();
      checkWrite(t.closest('.trace-item'));
    }
  }

  function activateTab(tabId, opts) {
    var tabs = els.tabsInner.querySelectorAll('.tab');
    var found = false;
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === tabId;
      tabs[i].classList.toggle('is-active', on);
      tabs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) found = true;
    }
    if (!found) return;
    state.activeTab = tabId;

    var panels = els.panels.querySelectorAll('.panel');
    for (var j = 0; j < panels.length; j++) {
      panels[j].hidden = panels[j].getAttribute('data-panel') !== tabId;
    }

    Object.keys(state.audios).forEach(function (id) {
      if (id !== tabId) {
        try { state.audios[id].el.pause(); } catch (err) {}
      }
    });
    stopWordAudio();

    if (!opts || !opts.noScroll) {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      var top = els.panels.getBoundingClientRect().top + scrollY - els.tabbar.offsetHeight - 8;
      if (scrollY > top) window.scrollTo(0, Math.max(0, top));
    }
  }

  /* -------------------------------------------------------------- render */
  function fillIssueSelect(currentId) {
    var sortedDesc = state.issues.slice().sort(function (a, b) { return (b.no || 0) - (a.no || 0); });
    var html = '';
    sortedDesc.forEach(function (iss) {
      html += '<option value="' + esc(iss.id) + '"' + (iss.id === currentId ? ' selected' : '') + '>' + esc(iss.label) + '</option>';
    });
    els.issueSelect.innerHTML = html;
    els.issueSelect.value = currentId;
  }

  function updateUrl(issue) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('issue', issue.id);
      window.history.replaceState(null, '', url.toString());
    } catch (err) {}
  }

  function renderIssue(issue) {
    pauseAllAudio();
    stopWordAudio();
    state.issue = issue;
    state.audios = {};
    state.activeTab = null;

    document.title = 'FUNENGLISH Kids English News · ' + issue.label;
    els.heroSub.textContent = issue.heroSub || issue.dateLong || '';
    els.heroTagline.textContent = issue.heroTagline || '';
    els.heroTagline.hidden = !issue.heroTagline;

    if (issue.cover) {
      var c = issue.cover;
      els.cover.hidden = false;
      els.coverSourceWebp.setAttribute('srcset', (c.webpSmall ? c.webpSmall + ' 480w, ' : '') + c.webp + ' 960w');
      els.coverSourceJpg.setAttribute('srcset', (c.jpgSmall ? c.jpgSmall + ' 480w, ' : '') + c.jpg + ' 960w');
      els.coverImg.setAttribute('sizes', '(max-width: 600px) calc(100vw - 32px), 528px');
      els.coverImg.src = c.jpg;
      els.coverImg.alt = c.alt || '';
      els.coverCaption.textContent = c.caption || '';
      els.coverCaption.hidden = !c.caption;
    } else {
      els.cover.hidden = true;
    }

    fillIssueSelect(issue.id);
    buildTabs(issue);
    els.panels.innerHTML = issue.levels.map(function (lv) { return levelPanelHtml(lv); }).join('') +
      proverbPanelHtml(issue.proverb) +
      guidePanelHtml(issue.guide);
    issue.levels.forEach(setupAudio);
    applySpeedUI();

    els.footerRight.textContent = issue.footer || issue.label;

    activateTab(issue.levels[0].id, { noScroll: true });
    updateUrl(issue);
    window.scrollTo(0, 0);
  }

  /* ----------------------------------------------------------------- init */
  function init() {
    if (!ISSUES.length) {
      els.cover.hidden = true;
      els.tabbar.hidden = true;
      els.panels.innerHTML = '<p class="empty">아직 등록된 호수가 없어요.</p>';
      return;
    }
    state.issues = ISSUES.slice().sort(function (a, b) { return (a.no || 0) - (b.no || 0); });

    els.tabsInner.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.tab') : null;
      if (btn) activateTab(btn.getAttribute('data-tab'));
    });
    els.panels.addEventListener('click', onPanelClick);
    els.panels.addEventListener('input', onPanelInput);
    els.panels.addEventListener('keydown', onPanelKeydown);
    els.issueSelect.addEventListener('change', function () {
      var id = els.issueSelect.value;
      var iss = null;
      for (var i = 0; i < state.issues.length; i++) {
        if (state.issues[i].id === id) { iss = state.issues[i]; break; }
      }
      if (iss) renderIssue(iss);
    });

    var paramIssue = null;
    try { paramIssue = new URLSearchParams(window.location.search).get('issue'); } catch (err) {}
    var initial = null;
    if (paramIssue) {
      for (var k = 0; k < state.issues.length; k++) {
        if (state.issues[k].id === paramIssue || String(state.issues[k].no) === paramIssue) {
          initial = state.issues[k];
          break;
        }
      }
    }
    if (!initial) initial = state.issues[state.issues.length - 1];
    renderIssue(initial);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
