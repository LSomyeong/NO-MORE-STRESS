import { useEffect, useRef } from 'react';

/**
 * 젤리(Squash & Stretch) + 마우스 추적 물리 훅
 * ---------------------------------------------------------
 * React 리렌더 없이 requestAnimationFrame 으로 transform 을 직접 갱신합니다.
 *
 *  bodyRef : 꼬집기 변형이 적용될 요소 (pointer 이벤트 대상)
 *  lookRef : 마우스 방향으로 살짝 기우는 래퍼
 *  rootRef : --look-x / --look-y CSS 변수를 받는 루트 (눈동자 추적용)
 */

// 스프링 상수: 낮은 감쇠 → 말랑하게 출렁이며 복귀
const STIFFNESS = 0.16;
const DAMPING = 0.76;
const MAX_PULL = 150; // 드래그 최대 당김(px) — 고무줄처럼 점점 덜 늘어남
const MAX_STRETCH = 0.3; // 최대 늘어남 비율 (+30%)
const PRESS_SQUASH = -0.12; // 누를 때 세로 -12%

const createSpring = (value = 0) => ({ value, target: value, velocity: 0 });

function stepSpring(s, k = STIFFNESS, d = DAMPING) {
  s.velocity += (s.target - s.value) * k;
  s.velocity *= d;
  s.value += s.velocity;
}

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function useJellyPhysics({ enabled, rootRef, lookRef, bodyRef }) {
  const springs = useRef({
    dx: createSpring(),
    dy: createSpring(),
    squash: createSpring(),
    jump: createSpring(),
  });
  const look = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const pointer = useRef({ down: false, id: null, sx: 0, sy: 0, moved: false });

  useEffect(() => {
    const body = bodyRef.current;
    const lookEl = lookRef.current;
    const root = rootRef.current;
    if (!enabled || !body || !lookEl || !root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = springs.current;
    let raf = 0;

    /* ---------------- pointer: 꼬집기 ---------------- */
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      body.setPointerCapture?.(e.pointerId);
      pointer.current = { down: true, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
      S.squash.target = PRESS_SQUASH;
      root.classList.add('is-pressed');
    };

    const onMove = (e) => {
      const p = pointer.current;
      if (!p.down || e.pointerId !== p.id) return;
      const rx = e.clientX - p.sx;
      const ry = e.clientY - p.sy;
      const dist = Math.hypot(rx, ry);
      if (dist > 6) p.moved = true;
      // 고무줄 감쇠: 멀리 당길수록 덜 늘어남
      const eased = MAX_PULL * (1 - Math.exp(-dist / MAX_PULL));
      const k = dist > 0 ? eased / dist : 0;
      S.dx.target = rx * k;
      S.dy.target = ry * k;
      // 늘리는 동안엔 눌림을 풀어줌
      S.squash.target = PRESS_SQUASH * (1 - eased / MAX_PULL);
    };

    const onUp = (e) => {
      const p = pointer.current;
      if (!p.down || (e.pointerId !== undefined && e.pointerId !== p.id)) return;
      p.down = false;
      root.classList.remove('is-pressed');
      S.dx.target = 0;
      S.dy.target = 0;
      S.squash.target = 0;
      if (!p.moved) {
        // 클릭만 했을 때: 통! 튀어오르는 반동
        S.jump.velocity -= 9;
        S.squash.velocity += 0.07;
      }
    };

    /* ---------------- 마우스 추적 ---------------- */
    const onWindowMove = (e) => {
      if (reduceMotion) return;
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.4;
      look.current.tx = clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1);
      look.current.ty = clamp((e.clientY - cy) / (window.innerHeight / 2), -1, 1);
    };
    const onLeave = () => {
      look.current.tx = 0;
      look.current.ty = 0;
    };

    /* ---------------- 렌더 루프 ---------------- */
    const tick = () => {
      stepSpring(S.dx);
      stepSpring(S.dy);
      stepSpring(S.squash, 0.2, 0.72);
      stepSpring(S.jump, 0.12, 0.8);

      const dx = S.dx.value;
      const dy = S.dy.value;
      const len = Math.hypot(dx, dy);

      // 방향성 스트레치 행렬: 당긴 방향으로 s배, 수직 방향으로 1/√s 배 (부피 보존 느낌)
      let a = 1;
      let b = 0;
      let d = 1;
      if (len > 0.01) {
        const ux = dx / len;
        const uy = dy / len;
        const s = 1 + (Math.min(len, MAX_PULL) / MAX_PULL) * MAX_STRETCH;
        const q = 1 / Math.sqrt(s);
        a = s * ux * ux + q * uy * uy;
        b = (s - q) * ux * uy;
        d = s * uy * uy + q * ux * ux;
      }

      const sq = S.squash.value;
      const sx = 1 - sq * 0.75;
      const sy = 1 + sq;
      const lean = clamp(dx * 0.05, -8, 8);
      const tx = dx * 0.16;
      const ty = dy * 0.16 + S.jump.value;

      body.style.transform =
        `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${lean.toFixed(2)}deg) ` +
        `matrix(${a.toFixed(4)}, ${b.toFixed(4)}, ${b.toFixed(4)}, ${d.toFixed(4)}, 0, 0) ` +
        `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

      // 마우스 따라 살짝 기울기 (최대 ±3deg, ±6px)
      const L = look.current;
      L.x += (L.tx - L.x) * 0.08;
      L.y += (L.ty - L.y) * 0.08;
      lookEl.style.transform = `translate3d(${(L.x * 6).toFixed(2)}px, ${(L.y * 4).toFixed(2)}px, 0) rotate(${(L.x * 3).toFixed(2)}deg)`;
      root.style.setProperty('--look-x', L.x.toFixed(3));
      root.style.setProperty('--look-y', L.y.toFixed(3));

      raf = requestAnimationFrame(tick);
    };

    body.addEventListener('pointerdown', onDown);
    body.addEventListener('pointermove', onMove);
    body.addEventListener('pointerup', onUp);
    body.addEventListener('pointercancel', onUp);
    body.addEventListener('lostpointercapture', onUp);
    window.addEventListener('pointermove', onWindowMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      body.removeEventListener('pointerdown', onDown);
      body.removeEventListener('pointermove', onMove);
      body.removeEventListener('pointerup', onUp);
      body.removeEventListener('pointercancel', onUp);
      body.removeEventListener('lostpointercapture', onUp);
      window.removeEventListener('pointermove', onWindowMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      root.classList.remove('is-pressed');

      // 비활성화 시 원래 상태로 (CSS transition 으로 부드럽게 복귀)
      Object.values(S).forEach((s) => {
        s.value = 0;
        s.target = 0;
        s.velocity = 0;
      });
      Object.assign(look.current, { x: 0, y: 0, tx: 0, ty: 0 });
      pointer.current.down = false;
      body.style.transform = '';
      lookEl.style.transform = '';
      root.style.setProperty('--look-x', '0');
      root.style.setProperty('--look-y', '0');
    };
  }, [enabled, rootRef, lookRef, bodyRef]);
}
