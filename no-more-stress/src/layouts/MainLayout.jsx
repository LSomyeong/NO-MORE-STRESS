import { useCallback, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header/Header.jsx';
import SideNav from '../components/SideNav/SideNav.jsx';
import MenuDrawer from '../components/MenuDrawer/MenuDrawer.jsx';
import LoginModal from '../components/LoginModal/LoginModal.jsx';
import { ROUTES } from '../routes/routes.js';
import './MainLayout.css';

export default function MainLayout() {
  const { pathname } = useLocation();
  // 메뉴를 연 경로를 기억 → 다른 경로로 이동하면 자동으로 닫힌 상태가 됨
  const [menuOpenedAt, setMenuOpenedAt] = useState(null);
  const menuOpen = menuOpenedAt === pathname;
  const [loginOpen, setLoginOpen] = useState(false);

  const current = ROUTES.find((r) => r.path === pathname);
  const showSideNav = Boolean(current?.showSideNav);

  const toggleMenu = useCallback(
    () => setMenuOpenedAt((at) => (at === pathname ? null : pathname)),
    [pathname],
  );
  const closeMenu = useCallback(() => setMenuOpenedAt(null), []);

  return (
    <div className="layout">
      <Header
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onOpenLogin={() => {
          closeMenu();
          setLoginOpen(true);
        }}
      />

      <MenuDrawer open={menuOpen} onClose={closeMenu} />

      <div className="layout__body">
        {showSideNav && <SideNav hidden={menuOpen} />}
        <main className="layout__main">
          <Outlet />
        </main>
      </div>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
