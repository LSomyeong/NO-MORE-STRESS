/* =============================================================
   NO MORE STRESS — 메인 페이지 스크립트 (index.html 전용)
   -------------------------------------------------------------
   1. 캐릭터 목록      ← 이미지 교체는 여기서
   2. 타이틀 (NO MORE / STRESS)
   3. 캐릭터 선택 (좌우 화살표)
   4. 캐릭터 꼬집기 + 마우스 따라보기
   5. START / CUSTOM 버튼
   ============================================================= */


/* -------------------------------------------------------------
   1. 캐릭터 목록
   - image : 이미지 경로. images 폴더에 같은 이름으로 넣으면 바로 바뀝니다.
   - 이미지가 없으면 같은 크기의 임시 캐릭터가 대신 보입니다.
   - 캐릭터를 늘리려면 { ... } 한 덩어리를 복사해서 추가하세요.
   ------------------------------------------------------------- */
var CHARACTERS = [
  { name: 'CHARACTER 01', image: 'images/character-01.png', shape: 'round' },
  { name: 'CHARACTER 02', image: 'images/character-02.png', shape: 'tall' },
  { name: 'CHARACTER 03', image: 'images/character-03.png', shape: 'wide' }
];

var START_INDEX = 1;          // 처음 가운데에 올 캐릭터 (0부터 셈)
var START_LINK = 'analyze.html'; // START 버튼을 누르면 이동할 페이지


/* -------------------------------------------------------------
   2. 타이틀 — 글자마다 각도를 조금씩 다르게
   [기울기(도), 위아래 위치, 세로 늘림]
   ------------------------------------------------------------- */
var TITLE_LINES = [
  { id: 'titleTop',    text: 'NO MORE', tweaks: [[-4, .02, 1], [3, -.03, 1.04], [0, 0, 1], [-3, .03, 1.02], [2, -.02, .98], [-2, .02, 1.05], [4, 0, 1]] },
  { id: 'titleBottom', text: 'STRESS',  tweaks: [[-7, .03, 1.02], [2, -.04, 1.06], [-1, .02, .98], [4, -.02, 1.04], [-4, .03, 1], [6, .01, 1.03]] }
];

TITLE_LINES.forEach(function (line) {
  var html = '';
  for (var i = 0; i < line.text.length; i++) {
    var ch = line.text[i];
    if (ch === ' ') { html += '<span class="display-title__space"></span>'; continue; }
    var t = line.tweaks[i] || [0, 0, 1];
    html += '<span class="display-title__char" style="--r:' + t[0] + 'deg;--y:' + t[1] + 'em;--sy:' + t[2] + ';--i:' + i + '">' + ch + '</span>';
  }
  document.getElementById(line.id).innerHTML = html;
});


/* -------------------------------------------------------------
   3. 캐릭터 선택
   ------------------------------------------------------------- */
var stage = document.getElementById('stage');
var active = START_INDEX;

/* 이미지가 없을 때 보여줄 임시 캐릭터 (SVG 그림) */
function placeholderSVG(shape) {
  var s = { round: [108, 128, 250], tall: [96, 150, 240], wide: [128, 118, 262] }[shape] || [108, 128, 250];
  var rx = s[0], ry = s[1], cy = s[2];
  var eyeY = cy - ry * 0.32, eyeX = rx * 0.34;
  var eye = function (side) {
    return '<g transform="translate(' + (150 + side * eyeX) + ' ' + eyeY + ')">' +
      '<ellipse rx="15" ry="17" class="ph-eye"/><circle r="8" class="ph-pupil"/></g>';
  };
  return '<svg viewBox="0 0 300 400" aria-hidden="true">' +
    '<ellipse cx="' + (150 - rx * .62) + '" cy="' + (cy - ry * .86) + '" rx="30" ry="34" class="ph-body"/>' +
    '<ellipse cx="' + (150 + rx * .62) + '" cy="' + (cy - ry * .86) + '" rx="30" ry="34" class="ph-body"/>' +
    '<ellipse cx="150" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" class="ph-body"/>' +
    '<ellipse cx="150" cy="' + (cy + ry * .3) + '" rx="' + (rx * .55) + '" ry="' + (ry * .45) + '" class="ph-belly"/>' +
    '<ellipse cx="' + (150 - rx * .42) + '" cy="' + (cy + ry - 6) + '" rx="24" ry="12" class="ph-body"/>' +
    '<ellipse cx="' + (150 + rx * .42) + '" cy="' + (cy + ry - 6) + '" rx="24" ry="12" class="ph-body"/>' +
    eye(-1) + eye(1) +
    '<path d="M140 ' + (eyeY + 34) + ' q10 9 20 0" class="ph-mouth"/></svg>';
}

/* 캐릭터 요소 만들기
   구조: item(좌우 이동) > bounce(통통 튀기) > look(마우스 따라 기울기) > body(꼬집기 변형) */
var items = CHARACTERS.map(function (c, i) {
  var item = document.createElement('div');
  item.className = 'carousel__item';
  item.innerHTML =
    '<div class="jelly">' +
    '  <div class="jelly__shadow"></div>' +
    '  <div class="jelly__bounce"><div class="jelly__look"><div class="jelly__body">' +
    '    <img src="' + c.image + '" alt="' + c.name + '" draggable="false">' +
    '  </div></div></div>' +
    '</div>';

  // 이미지 파일이 없으면 임시 캐릭터로 바꿔치기
  var img = item.querySelector('img');
  img.addEventListener('error', function () {
    img.outerHTML = placeholderSVG(c.shape);
  });

  // 양옆 캐릭터를 클릭하면 그 캐릭터 선택
  item.addEventListener('click', function () {
    if (item.classList.contains('is-side')) select(i);
  });

  stage.insertBefore(item, stage.firstChild);
  return item;
});

/* i번째 캐릭터의 자리: 0 = 가운데, -1 = 왼쪽, 1 = 오른쪽 */
function slotOf(i, center) {
  var n = CHARACTERS.length;
  var s = ((i - center) % n + n) % n;
  if (s > n / 2) s -= n;
  return s;
}

function layout(prev) {
  items.forEach(function (item, i) {
    var slot = slotOf(i, active);
    item.style.setProperty('--slot', slot);
    item.classList.toggle('is-center', slot === 0);
    item.classList.toggle('is-side', Math.abs(slot) === 1);
    item.classList.toggle('is-hidden', Math.abs(slot) > 1);
    // 반대쪽 끝으로 넘어가는 캐릭터는 가운데를 가로지르지 않고 제자리에서 나타나기
    var wrapping = prev !== undefined && Math.abs(slot - slotOf(i, prev)) > 1;
    item.classList.toggle('is-wrapping', wrapping);
  });
  jelly.attach(items[active]);
}

function select(next) {
  var prev = active;
  var n = CHARACTERS.length;
  active = ((next % n) + n) % n;
  layout(prev);
  bounce(items[active]);
}

/* 새로 선택된 캐릭터가 통통 튀어 오르기 */
function bounce(item) {
  var el = item.querySelector('.jelly__bounce');
  if (!el.animate) return;
  el.animate([
    { transform: 'translateY(0) scale(1, 1)' },
    { transform: 'translateY(0) scale(1.08, .9)', offset: .18 },
    { transform: 'translateY(-34px) scale(.94, 1.08)', offset: .45 },
    { transform: 'translateY(0) scale(1.06, .93)', offset: .7 },
    { transform: 'translateY(-6px) scale(.99, 1.02)', offset: .85 },
    { transform: 'translateY(0) scale(1, 1)' }
  ], { duration: 720, delay: 160, easing: 'cubic-bezier(.33, 1, .68, 1)' });
}

document.getElementById('prevBtn').addEventListener('click', function () { select(active - 1); });
document.getElementById('nextBtn').addEventListener('click', function () { select(active + 1); });

// 키보드 ← → 로도 변경 (팝업이 열려 있거나 입력 중일 때는 무시)
document.addEventListener('keydown', function (e) {
  if (document.body.classList.contains('is-scroll-locked')) return;
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowLeft') select(active - 1);
  if (e.key === 'ArrowRight') select(active + 1);
});


/* -------------------------------------------------------------
   4. 캐릭터 꼬집기 + 마우스 따라보기
   - 누르면 찌그러지고, 끌면 그 방향으로 늘어나고,
     놓으면 출렁이며 돌아옵니다. 클릭만 해도 통! 튀어요.
   - 숫자를 바꾸면 느낌이 달라져요.
   ------------------------------------------------------------- */
var JELLY = {
  stiffness: 0.16,   // 클수록 빨리 돌아옴
  damping: 0.76,     // 작을수록 더 오래 출렁임
  maxPull: 150,      // 최대로 당길 수 있는 거리(px)
  maxStretch: 0.3,   // 최대로 늘어나는 비율 (0.3 = 30%)
  pressSquash: -0.12 // 누를 때 찌그러지는 정도
};

var jelly = (function () {
  var body = null, look = null, root = null;
  var spring = { dx: mk(), dy: mk(), squash: mk(), jump: mk() };
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  var press = { down: false, sx: 0, sy: 0, moved: false };

  function mk() { return { v: 0, t: 0, vel: 0 }; }
  function step(s, k, d) { s.vel = (s.vel + (s.t - s.v) * k) * d; s.v += s.vel; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // 가운데 캐릭터가 바뀌면 이전 캐릭터는 원래 모양으로 돌려놓고 새 캐릭터에 연결
  function attach(item) {
    if (root) {
      root.classList.remove('is-active', 'is-pressed');
      body.style.transform = '';
      look.style.transform = '';
      root.style.setProperty('--look-x', 0);
      root.style.setProperty('--look-y', 0);
    }
    root = item.querySelector('.jelly');
    body = item.querySelector('.jelly__body');
    look = item.querySelector('.jelly__look');
    root.classList.add('is-active');
    Object.keys(spring).forEach(function (k) { spring[k] = mk(); });
    mouse.x = mouse.y = 0;
    press.down = false;
  }

  // 누르기
  stage.addEventListener('pointerdown', function (e) {
    if (!body || !body.contains(e.target) && e.target !== body) return;
    e.preventDefault();
    body.setPointerCapture(e.pointerId);
    press = { down: true, sx: e.clientX, sy: e.clientY, moved: false };
    spring.squash.t = JELLY.pressSquash;
    root.classList.add('is-pressed');
  });

  // 끌기 + 마우스 따라보기
  window.addEventListener('pointermove', function (e) {
    if (root) {
      var r = root.getBoundingClientRect();
      mouse.tx = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth / 2), -1, 1);
      mouse.ty = clamp((e.clientY - (r.top + r.height * .4)) / (innerHeight / 2), -1, 1);
    }
    if (!press.down) return;
    var rx = e.clientX - press.sx, ry = e.clientY - press.sy;
    var dist = Math.hypot(rx, ry);
    if (dist > 6) press.moved = true;
    var eased = JELLY.maxPull * (1 - Math.exp(-dist / JELLY.maxPull)); // 멀리 당길수록 덜 늘어남
    var k = dist ? eased / dist : 0;
    spring.dx.t = rx * k;
    spring.dy.t = ry * k;
    spring.squash.t = JELLY.pressSquash * (1 - eased / JELLY.maxPull);
  });

  // 놓기
  function release() {
    if (!press.down) return;
    press.down = false;
    root.classList.remove('is-pressed');
    spring.dx.t = spring.dy.t = spring.squash.t = 0;
    if (!press.moved) {          // 클릭만 했을 때 통! 튀기
      spring.jump.vel -= 9;
      spring.squash.vel += 0.07;
    }
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  // 매 프레임 모양 계산
  function tick() {
    if (body) {
      step(spring.dx, JELLY.stiffness, JELLY.damping);
      step(spring.dy, JELLY.stiffness, JELLY.damping);
      step(spring.squash, 0.2, 0.72);
      step(spring.jump, 0.12, 0.8);

      var dx = spring.dx.v, dy = spring.dy.v, len = Math.hypot(dx, dy);
      var a = 1, b = 0, d = 1;
      if (len > 0.01) {        // 당긴 방향으로 늘이고, 옆으로는 살짝 홀쭉하게
        var ux = dx / len, uy = dy / len;
        var s = 1 + Math.min(len, JELLY.maxPull) / JELLY.maxPull * JELLY.maxStretch;
        var q = 1 / Math.sqrt(s);
        a = s * ux * ux + q * uy * uy;
        b = (s - q) * ux * uy;
        d = s * uy * uy + q * ux * ux;
      }
      var sq = spring.squash.v;
      body.style.transform =
        'translate(' + dx * .16 + 'px,' + (dy * .16 + spring.jump.v) + 'px) ' +
        'rotate(' + clamp(dx * .05, -8, 8) + 'deg) ' +
        'matrix(' + a + ',' + b + ',' + b + ',' + d + ',0,0) ' +
        'scale(' + (1 - sq * .75) + ',' + (1 + sq) + ')';

      // 마우스 쪽으로 살짝 기울기 (최대 3도)
      mouse.x += (mouse.tx - mouse.x) * .08;
      mouse.y += (mouse.ty - mouse.y) * .08;
      look.style.transform = 'translate(' + mouse.x * 6 + 'px,' + mouse.y * 4 + 'px) rotate(' + mouse.x * 3 + 'deg)';
      root.style.setProperty('--look-x', mouse.x.toFixed(3)); // 임시 캐릭터 눈동자용
      root.style.setProperty('--look-y', mouse.y.toFixed(3));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  return { attach: attach };
})();

layout();


/* -------------------------------------------------------------
   5. START / CUSTOM 버튼
   ------------------------------------------------------------- */
// 버튼 글자에 호버 효과 입히기
['startBtn', 'customBtn'].forEach(function (id) {
  var el = document.getElementById(id);
  el.innerHTML = hoverText(el.textContent);
});

document.getElementById('startBtn').addEventListener('click', function () {
  location.href = START_LINK;
});

document.getElementById('customBtn').addEventListener('click', function () {
  document.getElementById('customName').textContent = CHARACTERS[active].name;
  openModal(document.getElementById('customModal'));
});
