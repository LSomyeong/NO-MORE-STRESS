# NO MORE STRESS — Main Website

React 19 + Vite + React Router 기반의 메인 페이지 / 공통 네비게이션 구현입니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성
```

## 폴더 구조

```
src/
├─ main.jsx                       # BrowserRouter, 폰트, 전역 스타일
├─ App.jsx                        # ROUTES → <Route> 자동 생성 (공통 레이아웃 아래)
├─ routes/routes.js               # ★ 라우트 & 메뉴 단일 설정
├─ layouts/MainLayout.jsx         # 고정 헤더 + 메뉴 + 로그인 모달 (페이지 전환에도 유지)
├─ pages/
│  ├─ home/HomePage.jsx           # 메인 페이지
│  ├─ analyze/AnalyzePage.jsx     # 빈 화면 (개발 예정)
│  ├─ solution/SolutionPage.jsx   # 빈 화면
│  ├─ game/GamePage.jsx           # 빈 화면
│  ├─ chart/ChartPage.jsx         # 빈 화면
│  └─ _blank/BlankPage.jsx
├─ components/
│  ├─ Header/                     # 햄버거(→X) · 로고 · LOGIN
│  ├─ SideNav/                    # 기본 왼쪽 세로 메뉴 (데스크톱)
│  ├─ MenuDrawer/                 # 햄버거 확장 메뉴 (순차 등장)
│  ├─ HoverText/                  # 글자 단위 호버 마이크로 인터랙션
│  ├─ DisplayTitle/               # NO MORE / STRESS 타이틀
│  ├─ CharacterCarousel/          # 캐릭터 선택 (슬라이드·바운스·키보드 ←→)
│  ├─ Character/
│  │  ├─ JellyCharacter.jsx       # 캐릭터 1개 (이미지 / 대체 이미지)
│  │  ├─ useJellyPhysics.js       # 꼬집기 Squash&Stretch + 마우스 추적 (스프링 물리)
│  │  └─ CharacterPlaceholder.jsx # 이미지가 없을 때 같은 비율의 대체 캐릭터
│  ├─ Modal/                      # 공통 모달 (ESC·바깥 클릭·스크롤 잠금)
│  ├─ LoginModal/                 # 로그인 UI + 입력 검증
│  └─ CustomPanel/                # CUSTOM 패널 (커스터마이징 연결 지점)
├─ data/characters.js             # ★ 캐릭터 이미지 경로 / 비율 / 변형 기준점
├─ services/authService.js        # ★ 인증 연결 지점 (현재는 "미연결" 에러만 반환)
├─ utils/validateLogin.js
└─ styles/global.css              # 컬러 토큰 (#F2F0E8 / #3A3345 / #ACA0CC / #BDF162)
```

## 자주 바꿀 곳

**캐릭터 이미지 교체** — `public/images/character-01.png` ~ `03.png` 에 파일을 넣으면 바로 적용됩니다.
경로·이름·비율은 `src/data/characters.js` 에서 수정하세요. `aspect` 는 이미지 원본 가로/세로 비율,
`pivot` 은 꼬집을 때 변형 기준점(몸통 중심)입니다. 파일이 없으면 같은 비율의 대체 캐릭터가 표시됩니다.
투명 배경 PNG를 권장합니다.

**새 페이지 개발** — `src/pages/<name>/<Name>Page.jsx` 의 `return <BlankPage />` 만 실제 컴포넌트로 바꾸면 됩니다.
메뉴 추가/순서 변경은 `src/routes/routes.js` 의 `ROUTES` 배열에서 합니다.
`showSideNav: true` 인 페이지에만 왼쪽 세로 메뉴가 보이고, 헤더와 햄버거 메뉴는 모든 페이지에서 유지됩니다.

**로그인 연결** — `src/services/authService.js` 의 `login()` 안을 실제 API 호출로 교체하세요.
현재는 입력값 검증 후 "인증 서버가 아직 연결되지 않았습니다." 안내만 표시하며, 로그인 성공 처리는 하지 않습니다.

## 배포 시 참고

BrowserRouter 를 쓰므로 `/analyze` 등으로 직접 접속하거나 새로고침할 때
서버가 `index.html` 을 돌려주도록 SPA fallback 설정이 필요합니다.
(Netlify `_redirects`: `/* /index.html 200`, Vercel `rewrites` 등)

## 사용 라이브러리

- `react-router-dom` — 라우팅
- `@fontsource/dela-gothic-one`, `@fontsource/inter` — 폰트를 로컬 번들 (외부 CDN 의존 제거)

애니메이션은 별도 라이브러리 없이 CSS Transition/Keyframes 와 `requestAnimationFrame` 스프링으로 구현했습니다.
