import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

const EXIT_MS = 240;

/**
 * 공통 모달
 * - 반투명 배경 + 부드러운 등장/퇴장
 * - ESC / 바깥 영역 클릭으로 닫힘
 * - 열려 있는 동안 스크롤 잠금, 닫히면 이전 포커스로 복귀
 */
export default function Modal({ open, onClose, labelledBy, size = 'md', children }) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);

  // 마운트/언마운트 타이밍 (퇴장 애니메이션을 위해 지연 언마운트)
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  // onClose가 렌더마다 새 함수여도 effect가 재실행되지 않도록 ref로 보관
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.body.classList.add('is-scroll-locked');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-scroll-locked');
      window.removeEventListener('keydown', onKey);
      lastFocus.current?.focus?.();
    };
  }, [open]);

  // 첫 입력 요소에 포커스
  useEffect(() => {
    if (visible) {
      const el = panelRef.current?.querySelector('input, button:not(.modal__close)');
      el?.focus();
    }
  }, [visible]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`modal ${visible ? 'is-visible' : ''}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={`modal__panel modal__panel--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="닫기">
          <span />
          <span />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
