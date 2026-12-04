import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import HoverText from '../HoverText/HoverText.jsx';
import { NAV_ITEMS } from '../../routes/routes.js';
import './MenuDrawer.css';

/**
 * 햄버거 클릭 시 확장되는 메뉴 영역.
 * 항목은 아래에서 위로 순차 등장하며, 클릭 시 해당 경로로 이동 후 자동으로 닫힙니다.
 */
export default function MenuDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div className={`menu-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="menu-drawer__backdrop" onClick={onClose} />
      <nav id="menu-drawer" className="menu-drawer__panel" aria-label="전체 메뉴">
        <ul>
          {NAV_ITEMS.map(({ path, label }, i) => (
            <li key={path} style={{ '--i': i }}>
              <NavLink
                to={path}
                end={path === '/'}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) => `menu-drawer__link hover-target ${isActive ? 'is-active' : ''}`}
              >
                <span className="menu-drawer__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu-drawer__mask">
                  <HoverText text={label} className="menu-drawer__label" />
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
