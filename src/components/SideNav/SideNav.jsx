import { NavLink } from 'react-router-dom';
import HoverText from '../HoverText/HoverText.jsx';
import { NAV_ITEMS } from '../../routes/routes.js';
import './SideNav.css';

/**
 * 기본 화면의 왼쪽 세로 메뉴 (데스크톱).
 * 햄버거 메뉴가 열리면 확장 메뉴(MenuDrawer)로 자리를 넘기며 사라집니다.
 */
export default function SideNav({ hidden = false }) {
  return (
    <nav className={`side-nav ${hidden ? 'is-hidden' : ''}`} aria-label="주요 메뉴">
      <ul>
        {NAV_ITEMS.map(({ path, label }, i) => (
          <li key={path} style={{ '--i': i }}>
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) => `side-nav__link hover-target ${isActive ? 'is-active' : ''}`}
              tabIndex={hidden ? -1 : 0}
            >
              <HoverText text={label} />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
