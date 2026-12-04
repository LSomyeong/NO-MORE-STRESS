import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import BlankPage from './pages/_blank/BlankPage.jsx';
import { ROUTES } from './routes/routes.js';

export default function App() {
  return (
    <Routes>
      {/* 공통 레이아웃: 헤더/네비게이션은 페이지 전환 시에도 언마운트되지 않음 */}
      <Route element={<MainLayout />}>
        {ROUTES.map(({ path, Component }) =>
          path === '/' ? (
            <Route key={path} index element={<Component />} />
          ) : (
            <Route key={path} path={path} element={<Component />} />
          ),
        )}
        <Route path="*" element={<BlankPage />} />
      </Route>
    </Routes>
  );
}
