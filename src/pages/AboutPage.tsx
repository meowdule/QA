import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <>
      <h1>소개</h1>
      <p className="lead">
        GitHub Pages SPA 라우트 새로고침 테스트용 페이지입니다.
      </p>
      <p>
        <Link to="/">← 홈</Link>
      </p>
    </>
  );
}
