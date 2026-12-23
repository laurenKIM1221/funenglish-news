# FUNENGLISH Kids English News — 모바일 웹앱

로렌 영어공부방의 초등 맞춤형 영어 뉴스레터 **FUNENGLISH Kids English News**를 스마트폰(카카오톡 인앱 브라우저 포함)에서 바로 읽고 들을 수 있는 정적 웹앱입니다.

**배포 주소**: <https://funenglish-news-family-bookplay.vercel.app/>

## 제2호 (2026-12-23 수요일 · Small Christmas) 구성

- **호수 선택**: 상단 드롭다운에서 제2호(기본)와 제1호(2026-12-18 동지 특집)를 오갈 수 있습니다.
- **탭 4개 (제2호)**: `Level 1` · `Level 2` · `Level 3` · `Proverb` — Teacher & Study Guide / Sources 탭은 제2호에 넣지 않았습니다(검수 후 별도 결정).
  - **Level 1**: 지문 11문장 + 플랫 일러스트 + 탭 재생 음원(0.85x · 1.0x · 1.15x) + 우리말 해석 토글 + 핵심 단어 표(POS 품사 칼럼 · Example Sentences 관련 예문 · 단어 옆 🔊 발음 듣기) + **Read & Write**(따라 쓰기 2문장 + 직접 쓰기 1문장) + **Reading Comprehension**(선택형 1 · 단답형 2, 즉시 채점). Think & Write 없음.
  - **단어 발음**: 핵심 단어 15개 각각에 개별 MP3(`assets/audio/issue02/vocab/*.mp3`, Sulafat 목소리)가 연결되어 단어 옆 🔊 버튼을 누르면 재생됩니다. 다른 단어·지문 음원을 누르면 재생 중이던 음원은 먼저 멈춥니다.
  - **Level 2 · 3**: 지문 문단 + 일러스트 + 음원 + 우리말 해석 + 핵심 단어 표(POS: `adj` `noun` `verb` `phr. v`) + **Reading Comprehension** + **Think & Write**(3줄 쓰기 상자). 따라 쓰기(Read & Write) 없음.
  - **Proverb (Lauren's Proverb Corner)**: "A penny saved is a penny earned." + 일러스트 + Meaning + Example Sentence + Did you know? + 100-Day Savings Challenge!
- **본문·음원**: v5 최종 교정본 기준(제2호 지문 3개 레벨 MP3는 v5 Sulafat 음원, 33.0초 · 51.9초 · 80.8초)
- **브랜드 팔레트(v4)**: 순백색 바탕 · 스카이블루 `#1D6FE2` · 머스터드 `#F5B82E` · 라운드 카드
- **학생용 배지**: `LEVEL 1 · Target AR 2.0` / `LEVEL 2 · Target AR 3.0` / `LEVEL 3 · Target AR 4.0` (ATOS 미검증 표기는 뺐습니다)

## 폴더 구성

```
index.html            화면 뼈대 (헤더 · 커버 · 탭 · 본문 · 푸터)
data/issues.js        ★ 호별 콘텐츠 데이터 (제1호 · 제2호)
assets/app.css        스타일 (모바일 우선, 최대 폭 560px)
assets/app.js         탭 · 음원 플레이어 · 퀴즈 채점 · 따라 쓰기 · 호수 전환 로직
assets/audio/         레벨별 원어민 음원 MP3 (제1호 · 제2호)
assets/audio/issue02/vocab/  제2호 핵심 단어 15개 개별 발음 MP3 (Sulafat 목소리, 단어 옆 🔊 버튼)
assets/issue02-*      제2호 커버(issue02-main) · 레벨 일러스트(l1/l2/l3) · 속담(proverb) (480/960 WebP · JPEG)
assets/issue01-main-* 제1호 1면 삽화
assets/fonts/         Poppins 서브셋 WOFF2 (영문 제목·본문용)
manifest.json         홈 화면 추가용 웹앱 매니페스트
```

## 새 호(제3호 …) 추가하는 방법

1. 새 음원 MP3와 삽화를 `assets/` (음원은 `assets/audio/`)에 넣습니다.
2. `data/issues.js`의 `window.FUNENGLISH_ISSUES` 배열 **맨 끝**에 새 호 객체를 추가합니다.
   - 공통: `id`, `no`, `label`, `heroSub`, `footer`, `cover`, `levels[3]` (+ 선택 `proverb`, `guide`).
   - `levels[]`: `id`(`level1`/`level2`/`level3`), `theme`(`sky`/`gold`/`deep`), `tab`, `tabSub`, `badge`, `badgeSub`, `title`, `titleKr`, `audience`, `audio`, `illustration`, `paragraphs`, `vocab`, `quiz`, `translation`.
   - `vocab[]`: `{ word, ipa, pos, meaning, example, exampleKr }` — `pos`가 있으면 POS 칼럼이 있는 단어 표로 그려집니다.
   - `quiz[]`: `type`은 `"choice"`(보기 `options` + 정답 index `answer`), `"short"`(단답 `accept` 배열 + 표시용 `answer`), 또는 제1호 방식의 `"blank"`/`"ox"`.
   - 선택 필드: `trace`(따라 쓰기 문장 배열) + `free`(직접 쓰기 문장) → Read & Write 카드, `think: { en, kr }` → Think & Write 3줄 상자, `proverb` → Proverb 탭.
3. GitHub `laurenKIM1221/funenglish-news`의 `main`에 push하면 Vercel이 자동으로 다시 배포합니다.

## 로컬 미리보기

```bash
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080
# 특정 호 지정: http://localhost:8080/?issue=no02-2026-12-23  ·  ?issue=no01-2026-12-18
```

## 배포

- GitHub: <https://github.com/laurenKIM1221/funenglish-news>
- Vercel 팀 `family-bookplay` · 프로젝트 `funenglish-news` (정적 사이트, 빌드 명령 없음)
- 프로덕션 주소: <https://funenglish-news-family-bookplay.vercel.app/> (Vercel Authentication 꺼 둠 — 링크를 받은 누구나 로그인 없이 열람)
- GitHub `main`에 push하면 자동으로 프로덕션 재배포됩니다.
- 제2호 미리보기는 `issue-02-preview` 브랜치에서 작업합니다(검수 후 `main` 병합).
