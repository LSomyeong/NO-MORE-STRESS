/* =============================================================
   NO MORE STRESS — 공통 스크립트 (모든 페이지에서 사용)
   -------------------------------------------------------------
   1. 메뉴 목록        ← 메뉴 추가/이름 변경은 여기서
   2. 헤더 + 메뉴 그리기
   3. 햄버거 메뉴 열기/닫기
   4. 팝업(모달) 열기/닫기
   5. 로그인 팝업       ← 실제 로그인 서버 연결은 여기서
   ============================================================= */


/* -------------------------------------------------------------
   1. 메뉴 목록
   ------------------------------------------------------------- */
var MENU = [
  { label: 'HOME',     href: 'index.html' },
  { label: 'ANALYZE',  href: 'analyze.html' },
  { label: 'SOLUTION', href: 'solution.html' },
  { label: 'GAME',     href: 'game.html' },
  { label: 'CHART',    href: 'chart.html' }
];


/* 글자 하나하나를 <span>으로 감싸서 호버 시 흔들리게 만드는 함수 */
function hoverText(text) {
  var html = '<span class="hover-text" aria-label="' + text + '">';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i] === ' ' ? '&nbsp;' : text[i];
    var dir = i % 2 === 0 ? 1 : -1;
    html += '<span class="hover-text__char" aria-hidden="true" style="--i:' + i + ';--dir:' + dir + '">' + ch + '</span>';
  }
  return html + '</span>';
}

/* 지금 보고 있는 페이지 파일 이름 (예: 'game.html') */
function currentPage() {
  var file = location.pathname.split('/').pop();
  return file === '' ? 'index.html' : file;
}


/* -------------------------------------------------------------
   2. 헤더 + 메뉴 그리기
   ------------------------------------------------------------- */
function renderHeader() {
  var page = currentPage();

  var headerHTML =
    '<header class="header">' +
    '  <button type="button" class="header__burger" id="burger" aria-label="메뉴 열기" aria-expanded="false">' +
    '    <span></span><span></span><span></span>' +
    '  </button>' +
    '  <a href="index.html" class="header__logo">SUNPLEWE</a>' +
    '  <button type="button" class="header__login hover-target" id="loginOpen">' +
    '    <svg class="header__person" viewBox="0 0 24 24" aria-hidden="true">' +
    '      <circle cx="12" cy="7.2" r="4.6"/><path d="M3 21.5c0-4.6 4-7.6 9-7.6s9 3 9 7.6v.5H3z"/>' +
    '    </svg>' +
    '    <span class="header__login-text">' + hoverText('LOGIN') + '</span>' +
    '  </button>' +
    '</header>';

  // 햄버거로 펼쳐지는 큰 메뉴
  var drawerItems = '';
  MENU.forEach(function (item, i) {
    var active = item.href === page ? ' is-active' : '';
    var num = (i + 1 < 10 ? '0' : '') + (i + 1);
    drawerItems +=
      '<li style="--i:' + i + '"><a href="' + item.href + '" class="menu-drawer__link hover-target' + active + '">' +
      '<span class="menu-drawer__num">' + num + '</span>' +
      '<span class="menu-drawer__mask"><span class="menu-drawer__label">' + hoverText(item.label) + '</span></span>' +
      '</a></li>';
  });
  var drawerHTML =
    '<div class="menu-drawer" id="menuDrawer">' +
    '  <div class="menu-drawer__backdrop" id="menuBackdrop"></div>' +
    '  <nav class="menu-drawer__panel"><ul>' + drawerItems + '</ul></nav>' +
    '</div>';

  // 왼쪽 세로 메뉴: <body data-sidenav="true"> 인 페이지(메인)에서만 표시
  var sideHTML = '';
  if (document.body.dataset.sidenav === 'true') {
    var sideItems = '';
    MENU.forEach(function (item, i) {
      var active = item.href === page ? ' is-active' : '';
      sideItems += '<li style="--i:' + i + '"><a href="' + item.href + '" class="side-nav__link hover-target' + active + '">' + hoverText(item.label) + '</a></li>';
    });
    sideHTML = '<nav class="side-nav" id="sideNav"><ul>' + sideItems + '</ul></nav>';
  }

  // 로그인 팝업
  var loginHTML =
    '<div class="modal" id="loginModal">' +
    '  <div class="modal__panel modal__panel--md" role="dialog" aria-modal="true" aria-labelledby="loginTitle">' +
    '    <button type="button" class="modal__close" data-close aria-label="닫기"><span></span><span></span></button>' +
    '    <h2 class="modal__title" id="loginTitle">LOGIN</h2>' +
    '    <form class="login-form" id="loginForm" novalidate>' +
    '      <label class="login-field" id="idField">' +
    '        <span class="login-field__label">ID / EMAIL</span>' +
    '        <input name="id" type="text" autocomplete="username">' +
    '        <span class="login-field__error"></span>' +
    '      </label>' +
    '      <label class="login-field" id="pwField">' +
    '        <span class="login-field__label">PASSWORD</span>' +
    '        <span class="login-field__row">' +
    '          <input name="password" type="password" autocomplete="current-password">' +
    '          <button type="button" class="login-field__toggle" id="pwToggle" aria-label="비밀번호 보기">' +
    '            <svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="eye-off" d="M4 4l16 16"/></svg>' +
    '          </button>' +
    '        </span>' +
    '        <span class="login-field__error"></span>' +
    '      </label>' +
    '      <p class="login-form__notice" id="loginNotice"></p>' +
    '      <button type="submit" class="login-form__submit hover-target">' + hoverText('LOGIN') + '</button>' +
    '    </form>' +
    '  </div>' +
    '</div>';

  document.body.insertAdjacentHTML('afterbegin', headerHTML + drawerHTML + sideHTML);
  document.body.insertAdjacentHTML('beforeend', loginHTML);
}


/* -------------------------------------------------------------
   3. 햄버거 메뉴 열기/닫기
   ------------------------------------------------------------- */
function setupMenu() {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('menuDrawer');
  var sideNav = document.getElementById('sideNav');

  function setMenu(open) {
    burger.classList.toggle('is-open', open);
    drawer.classList.toggle('is-open', open);
    if (sideNav) sideNav.classList.toggle('is-hidden', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  burger.addEventListener('click', function () {
    setMenu(!drawer.classList.contains('is-open'));
  });
  document.getElementById('menuBackdrop').addEventListener('click', function () {
    setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
}


/* -------------------------------------------------------------
   4. 팝업(모달) 열기/닫기 — 로그인, CUSTOM 팝업이 같이 사용
      - 바깥(어두운 배경) 클릭, ESC, X 버튼으로 닫힘
   ------------------------------------------------------------- */
function openModal(modal) {
  modal.classList.add('is-visible');
  document.body.classList.add('is-scroll-locked');
  var first = modal.querySelector('input, .modal__panel > button:not(.modal__close)');
  if (first) setTimeout(function () { first.focus(); }, 50);
}

function closeModal(modal) {
  modal.classList.remove('is-visible');
  if (!document.querySelector('.modal.is-visible')) {
    document.body.classList.remove('is-scroll-locked');
  }
}

function setupModals() {
  document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('mousedown', function (e) {
      if (e.target === modal) closeModal(modal);           // 바깥 클릭
    });
    modal.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(modal); });
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal.is-visible').forEach(closeModal);
  });
}


/* -------------------------------------------------------------
   5. 로그인 팝업
   ------------------------------------------------------------- */

/* ★ 실제 로그인 서버 연결 지점
   아직 서버가 없으므로 로그인 성공 처리를 하지 않고 안내만 돌려줍니다.
   나중에 이 함수 안을 서버 요청(fetch 등)으로 바꾸면 됩니다. */
function requestLogin(id, password, done) {
  done({ ok: false, message: '인증 서버가 아직 연결되지 않았습니다.' });
}

function setupLogin() {
  var modal = document.getElementById('loginModal');
  var form = document.getElementById('loginForm');
  var idField = document.getElementById('idField');
  var pwField = document.getElementById('pwField');
  var notice = document.getElementById('loginNotice');
  var idInput = form.elements['id'];
  var pwInput = form.elements['password'];
  var toggle = document.getElementById('pwToggle');

  function showError(field, message) {
    field.classList.toggle('has-error', !!message);
    field.querySelector('.login-field__error').textContent = message || '';
  }

  function reset() {
    form.reset();
    showError(idField, '');
    showError(pwField, '');
    notice.textContent = '';
    pwInput.type = 'password';
    toggle.classList.remove('is-on');
  }

  document.getElementById('loginOpen').addEventListener('click', function () {
    reset();
    openModal(modal);
  });

  // 비밀번호 보기/숨기기
  toggle.addEventListener('click', function () {
    var show = pwInput.type === 'password';
    pwInput.type = show ? 'text' : 'password';
    toggle.classList.toggle('is-on', show);
    toggle.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
  });

  // 입력하면 에러 표시 지우기
  form.addEventListener('input', function (e) {
    showError(e.target === idInput ? idField : pwField, '');
    notice.textContent = '';
  });

  // 로그인 버튼: 입력 여부 검사
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var id = idInput.value.trim();
    var pw = pwInput.value;
    showError(idField, id ? '' : 'ID 또는 이메일을 입력해 주세요.');
    showError(pwField, pw ? '' : '비밀번호를 입력해 주세요.');
    if (!id || !pw) return;

    requestLogin(id, pw, function (result) {
      notice.textContent = result.message;
    });
  });
}


/* -------------------------------------------------------------
   실행
   ------------------------------------------------------------- */
renderHeader();
setupMenu();
setupModals();
setupLogin();
