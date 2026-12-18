# FUNENGLISH Kids English News — 모바일 웹앱

로렌 영어공부방의 초등 맞춤형 영어 뉴스레터 **FUNENGLISH Kids English News**를 스마트폰(카카오톡 인앱 브라우저 포함)에서 바로 읽고 들을 수 있는 정적 웹앱입니다.

**배포 주소**: <https://funenglish-news-family-bookplay.vercel.app/>

- **호수 선택**: 상단 드롭다운에서 최신 호와 지난 호를 오갈 수 있습니다. (최신 호가 기본으로 열립니다)
- **Level 1 · Level 2 · Level 3 탭**: 네이비(Level 1) · 틸(Level 2) · 버건디(Level 3) 브랜드 컬러
  - 지문 카드를 탭하면 해당 레벨의 원어민 음원(MP3)이 재생/일시정지되고, 진행 바와 속도(0.85x · 1.0x · 1.15x)를 조절할 수 있습니다.
  - 오늘의 핵심 단어 5개 카드(단어 · 발음기호 · 뜻 · 예문)
  - **Check Reading**: 보기를 누르면 즉시 정답(초록)/오답(빨강) 표시, 해설, 점수(`3/3점!`) 피드백
  - **📖 우리말 해석 보기** 접기/펼치기
- **Guide 탭**: Teacher & Study Guide — 원리 도해, 동지 한눈에, 레벨별 난이도 비교, 수업 활용 팁

## 폴더 구성

```
index.html            화면 뼈대 (헤더 · 삽화 · 탭 · 본문 · 푸터)
data/issues.js        ★ 호별 콘텐츠 데이터 (지문 · 단어 · 퀴즈 · 우리말 뜻 · 가이드)
assets/app.css        스타일 (모바일 우선, 최대 폭 560px)
assets/app.js         탭 · 음원 플레이어 · 퀴즈 채점 · 호수 전환 로직
assets/audio/         레벨별 원어민 음원 MP3
assets/issue01-main-* 1면 삽화 (480/960 WebP · JPEG)
assets/fonts/         Poppins 서브셋 WOFF2 (영문 제목·본문용, 각 5KB 내외)
manifest.json         홈 화면 추가용 웹앱 매니페스트
```

## 새 호(제2호 · 제3호 …) 추가하는 방법

1. 새 음원 MP3와 1면 삽화를 `assets/` (음원은 `assets/audio/`)에 넣습니다.
2. `data/issues.js`의 `window.FUNENGLISH_ISSUES` 배열 **맨 끝**에 제1호와 같은 모양의 객체를 하나 더 추가합니다.
   - `id`(고유값), `no`(호수), `label`(드롭다운에 보일 이름), `heroSub`, `cover`, `levels[3]`, `guide`를 채웁니다.
   - `levels[].quiz[].type`은 `"choice"`(선택형) · `"blank"`(빈칸 보기형) · `"ox"`(O/X) 중 하나이고,
     `answer`는 `options` 배열의 순서(0부터)입니다. 본문 빈칸은 ` [[ ]] `로 표시합니다.
3. GitHub `laurenKIM1221/funenglish-news`의 `main`에 push하면 Vercel이 자동으로 다시 배포합니다.

## 로컬 미리보기

```bash
cd site
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080
```

## 배포

- GitHub: <https://github.com/laurenKIM1221/funenglish-news>
- Vercel 팀 `family-bookplay` · 프로젝트 `funenglish-news` (정적 사이트, 빌드 명령 없음)
- 프로덕션 주소: <https://funenglish-news-family-bookplay.vercel.app/> (Vercel Authentication 꺼 둠 — 링크를 받은 누구나 로그인 없이 열람)
- GitHub `main`에 push하면 자동으로 프로덕션 재배포됩니다.
