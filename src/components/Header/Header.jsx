import { Link } from 'react-router-dom';
import HoverText from '../HoverText/HoverText.jsx';
import './Header.css';

function PersonIcon() {
  return (
    <svg className="header__person" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.2" r="4.6" />
      <path d="M3 21.5c0-4.6 4-7.6 9-7.6s9 3 9 7.6v.5H3z" />
    </svg>
  );
}

/**
 * 공통 고정 헤더 — MainLayout에서 한 번만 렌더링되어 페이지 전환에도 유지됩니다.
 */
export default function Header({ menuOpen, onToggleMenu, onOpenLogin }) {
  return (
    <header className="header">
      <button
        type="button"
        className={`header__burger ${menuOpen ? 'is-open' : ''}`}
        onClick={onToggleMenu}
        aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={menuOpen}
        aria-controls="menu-drawer"
      >
        <span />
        <span />
        <span />
      </button>

      <Link to="/" className="header__logo" aria-label="SUNPLEWE 홈으로">
        SUNPLEWE
      </Link>

      <button type="button" className="header__login hover-target" onClick={onOpenLogin}>
        <PersonIcon />
        <HoverText text="LOGIN" className="hover-text--right header__login-text" />
      </button>
    </header>
  );
}
