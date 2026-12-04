import Modal from '../Modal/Modal.jsx';
import './CustomPanel.css';

/**
 * CUSTOM 버튼 패널 — 캐릭터 커스터마이징 기능의 연결 지점.
 * 실제 커스터마이징 UI는 추후 이 컴포넌트 안에 구현합니다.
 */
export default function CustomPanel({ open, onClose, character }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="custom-title" size="sm">
      <h2 id="custom-title" className="modal__title">
        CUSTOM
      </h2>
      <p className="custom-panel__target">{character?.name}</p>
      <p className="custom-panel__desc">커스터마이징 기능은 준비 중입니다.</p>
      <button type="button" className="custom-panel__ok" onClick={onClose}>
        OK
      </button>
    </Modal>
  );
}
