import { Link, Outlet } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle.tsx';

export function AppLayout() {
  return (
    <div className="layout">
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="brand">
            QA 교육 웹
          </Link>
          <div className="header-spacer" aria-hidden="true" />
          <div className="header-end">
            <ThemeToggle />
            <nav className="nav" aria-label="주요 메뉴">
              <Link to="/courses" className="nav-link">
                코스
              </Link>
              <Link to="/glossary" className="nav-link">
                용어집
              </Link>
              <Link to="/lab" className="nav-link">
                실습 Lab
              </Link>
              <Link to="/practice/bug-report" className="nav-link">
                버그 리포트
              </Link>
              <Link to="/about" className="nav-link">
                소개
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main id="main-content" className="main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
