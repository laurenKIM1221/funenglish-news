/* =====================================================================
   FUNENGLISH Kids English News — app logic
   - data/issues.js 의 FUNENGLISH_ISSUES 배열을 읽어 화면을 그립니다.
   - 탭: Level 1 · Level 2 · Level 3 · Guide
   - 지문 카드 탭(또는 ▶ 버튼) → 해당 레벨 MP3 재생/일시정지
   - 진행 바 + 속도(0.85x · 1.0x · 1.15x) + Check Reading 즉시 채점
   ===================================================================== */
(function () {
  'use strict';

  var ISSUES = Array.isArray(window.FUNENGLISH_ISSUES) ? window.FUNENGLISH_ISSUES.slice() : [];
  var SPEEDS = [0.85, 1, 1.15];
  var SPEED_KEY = 'funenglish-speed-v1';

  var ICON = {
    play: '<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .5.5.8.9.5l10.4-6.8c.4-.2.4-.8 0-1L8.9 4.7c-.4-.3-.9 0-.9.5z" fill="currentColor"/></svg>',
    pause: '<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.2" y="4.8" width="4.2" height="14.4" rx="1.3" fill="currentColor"/><rect x="13.6" y="4.8" width="4.2" height="14.4" rx="1.3" fill="currentColor"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.4h3.4L11.5 5v14l-4.6-4.4H3.5z" fill="currentColor"/><path d="M15 8.6a5.2 5.2 0 0 1 0 6.8M17.6 6a8.8 8.8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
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
      '<circle cx="430" cy="146" r="88" fill="#E4EFF9" stroke="#16324F" stroke-width="3.5"/>' +
      '<line x1="349.3" y1="110.9" x2="510.7" y2="181.1" stroke="#6E98BF" stroke-width="1.6" stroke-dasharray="2 5"/>' +
      '<line x1="476" y1="40" x2="384" y2="252" stroke="#2B4C6F" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>' +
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
    audios: {}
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
    issue.levels.forEach(function (lv) {
      html += '<button type="button" class="tab" data-tab="' + esc(lv.id) + '" data-accent="' + esc(lv.theme) + '" aria-pressed="false">' +
                '<span class="tab-name">' + esc(lv.tab) + '</span>' +
                '<span class="tab-sub">' + esc(lv.tabSub) + '</span>' +
              '</button>';
    });
    if (issue.guide) {
      html += '<button type="button" class="tab" data-tab="guide" data-accent="navy" aria-pressed="false">' +
                '<span class="tab-name">Guide</span>' +
                '<span class="tab-sub">Teacher</span>' +
              '</button>';
    }
    els.tabsInner.innerHTML = html;
  }

  function levelPanelHtml(level) {
    var isLines = level.paragraphs.length >= 4 && level.paragraphs.every(function (p) { return p.length < 80; });
    var paragraphs = level.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    var vocabCards = level.vocab.map(function (v) {
      return '<li class="vocab-card">' +
        '<div class="vocab-top">' +
          '<span class="vocab-word">' + esc(v.word) + '</span>' +
          '<span class="vocab-ipa">' + esc(v.ipa) + '</span>' +
          '<span class="vocab-mean">' + esc(v.meaning) + '</span>' +
        '</div>' +
        '<p class="vocab-ex">' + esc(v.example) + '</p>' +
        (v.exampleKr ? '<p class="vocab-ex-kr">' + esc(v.exampleKr) + '</p>' : '') +
      '</li>';
    }).join('');

    var quizItems = level.quiz.map(function (q, qi) {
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

      '<section class="block vocab-block">' +
        '<header class="block-head">' +
          '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>오늘의 핵심 단어</h3>' +
          '<p class="block-sub">Main Story Vocabulary · 소리 내어 3번 읽기</p>' +
        '</header>' +
        '<ul class="vocab-list">' + vocabCards + '</ul>' +
      '</section>' +

      '<section class="block quiz-block">' +
        '<header class="block-head">' +
          '<h3 class="block-title"><span class="bar" aria-hidden="true"></span>Check Reading</h3>' +
          '<p class="block-sub">내용 확인 퀴즈 · 보기를 누르면 바로 채점돼요</p>' +
          '<span class="score-chip" data-role="score" aria-live="polite">0/' + level.quiz.length + '점</span>' +
        '</header>' +
        '<ol class="quiz-list">' + quizItems + '</ol>' +
        '<div class="quiz-result" data-role="result" hidden>' +
          '<p class="result-score" data-role="resultScore"></p>' +
          '<p class="result-msg" data-role="resultMsg"></p>' +
          '<button type="button" class="retry-btn" data-role="retry">다시 풀기</button>' +
        '</div>' +
      '</section>' +

      '<section class="translation">' +
        '<button type="button" class="trans-toggle" aria-expanded="false" aria-controls="trans-' + esc(level.id) + '">' +
          '<span class="trans-emoji" aria-hidden="true">📖</span>' +
          '<span class="trans-label">우리말 해석 보기</span>' +
          ICON.chevron +
        '</button>' +
        '<div class="trans-body" id="trans-' + esc(level.id) + '" hidden>' +
          '<p class="trans-kicker">우리말 뜻</p>' +
          '<p class="trans-text">' + esc(level.translation) + '</p>' +
        '</div>' +
      '</section>' +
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

    return '<section class="panel guide" id="panel-guide" data-panel="guide" data-accent="navy" aria-label="Teacher and Study Guide" hidden>' +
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
      : '<span class="fb-icon" aria-hidden="true">✗</span><span><strong>아쉬워요!</strong> 정답은 <strong>' + esc(q.options[q.answer]) + '</strong>예요. ' + esc(q.explain) + '</span>';
    fb.hidden = false;

    updateScore(panel);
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

    var opt = t.closest('.opt');
    if (opt) { answerQuestion(opt); return; }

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
    if (!input || !input.classList || !input.classList.contains('progress')) return;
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
      els.coverImg.setAttribute('sizes', '(max-width: 600px) calc(100vw - 40px), 520px');
      els.coverImg.src = c.jpg;
      els.coverImg.alt = c.alt || '';
      els.coverCaption.textContent = c.caption || '';
      els.coverCaption.hidden = !c.caption;
    } else {
      els.cover.hidden = true;
    }

    fillIssueSelect(issue.id);
    buildTabs(issue);
    els.panels.innerHTML = issue.levels.map(levelPanelHtml).join('') + guidePanelHtml(issue.guide);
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
