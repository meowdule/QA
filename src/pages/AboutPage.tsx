import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <section className="about-layout">
      <h1>소개</h1>
      <p className="lead">QA 학습 웹의 구조와 사용 방법을 간단히 안내합니다.</p>
      <div className="about-grid">
        <article className="about-card">
          <h2>이 서비스</h2>
          <p>
            코스 학습, 복습 퀴즈, 실습, 리포트 작성 훈련을 묶은 브라우저 기반
            학습 환경입니다.
          </p>
        </article>
        <article className="about-card">
          <h2>저장 방식</h2>
          <p>
            진행도는 브라우저 로컬 저장소에 보관됩니다. 코스 화면에서 백업 파일로
            내보내고 가져올 수 있습니다.
          </p>
        </article>
      </div>
      <p>
        <Link to="/">← 홈</Link>
      </p>
    </section>
  );
}
