import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <h1>홈</h1>
      <p className="lead">
        테스트 학습은 순서 잠금과 브라우저 저장 진행도를 사용합니다. 레슨 복습
        통과 기준은 기본 60%이며, 코스 개요에서 진행도를 내보내거나 가져올 수
        있습니다.
      </p>
      <p>
        <Link to="/courses">코스 목록으로 이동 →</Link>
      </p>
      <p>
        <Link to="/glossary">용어·개념(용어집) →</Link>
      </p>
      <p>
        <Link to="/lab">실습 Lab 목록 →</Link>
      </p>
      <p>
        <Link to="/practice/bug-report">버그 리포트 양식 연습 →</Link>
      </p>
    </>
  );
}
