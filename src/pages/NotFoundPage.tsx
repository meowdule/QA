import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <>
      <h1>페이지 없음</h1>
      <p className="lead">요청한 주소를 찾을 수 없습니다.</p>
      <p>
        <Link to="/">홈으로</Link>
      </p>
    </>
  );
}
