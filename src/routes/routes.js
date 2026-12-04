/**
 * 라우트 단일 설정 파일
 * ---------------------------------------------------------
 * - 네비게이션 메뉴(사이드 / 햄버거)는 이 배열에서 자동 생성됩니다.
 * - 새 페이지 개발 시: pages/<name>/<Name>Page.jsx 만 수정하면 됩니다.
 * - showSideNav: 기본 화면의 왼쪽 세로 메뉴 표시 여부 (헤더는 항상 유지)
 */
import HomePage from '../pages/home/HomePage.jsx';
import AnalyzePage from '../pages/analyze/AnalyzePage.jsx';
import SolutionPage from '../pages/solution/SolutionPage.jsx';
import GamePage from '../pages/game/GamePage.jsx';
import ChartPage from '../pages/chart/ChartPage.jsx';

export const ROUTES = [
  { path: '/', label: 'HOME', Component: HomePage, showSideNav: true },
  { path: '/analyze', label: 'ANALYZE', Component: AnalyzePage },
  { path: '/solution', label: 'SOLUTION', Component: SolutionPage },
  { path: '/game', label: 'GAME', Component: GamePage },
  { path: '/chart', label: 'CHART', Component: ChartPage },
];

/** 메뉴에 노출할 항목 (순서 = 배열 순서) */
export const NAV_ITEMS = ROUTES.map(({ path, label }) => ({ path, label }));
