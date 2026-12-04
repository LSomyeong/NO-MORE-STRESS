# NO MORE STRESS — Main Website

설치나 빌드 없이 `index.html` 을 더블클릭하면 바로 열립니다.
GitHub Pages 에 그대로 올려도 동작합니다.

## 파일 구성

```
index.html      메인 페이지
analyze.html    ANALYZE  (빈 페이지 — 내용은 <main> 안에)
solution.html   SOLUTION (빈 페이지)
game.html       GAME     (빈 페이지)
chart.html      CHART    (빈 페이지)

css/style.css   모든 디자인 (맨 위 목차 참고)
js/common.js    모든 페이지 공통: 헤더, 햄버거 메뉴, 로그인 팝업
js/home.js      메인 전용: 타이틀, 캐릭터 선택, 꼬집기
images/         캐릭터 이미지 (character-01.png ~ 03.png)
fonts/          폰트 파일
```

## 자주 고치는 곳

| 하고 싶은 것 | 고칠 곳 |
|---|---|
| 색 바꾸기 | `css/style.css` → 1. 기본 설정의 `--c-...` |
| 메뉴 추가·이름 변경 | `js/common.js` → 1. 메뉴 목록 |
| 캐릭터 이미지 교체 | `images/` 에 같은 이름으로 넣기, 또는 `js/home.js` → 1. 캐릭터 목록 |
| START 이동 페이지 | `js/home.js` → `START_LINK` |
| 꼬집기 느낌 조절 | `js/home.js` → `JELLY` 숫자 |
| 로그인 서버 연결 | `js/common.js` → `requestLogin()` |

## 새 페이지 만들기

1. `analyze.html` 을 복사해서 이름을 바꾸고 `<main>` 안에 내용을 넣습니다.
2. `js/common.js` 의 메뉴 목록에 한 줄 추가합니다.
3. 그 페이지 전용 스크립트가 필요하면 `js/게임이름.js` 를 만들어 해당 html 에서만 불러옵니다.
