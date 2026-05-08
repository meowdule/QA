import { Link } from 'react-router-dom';
import { listCourses } from '../content/catalog.ts';

export function HomePage() {
  const courses = listCourses();
  const chapterCount = courses.reduce((acc, course) => acc + course.chapters.length, 0);
  const lessonCount = courses.reduce(
    (acc, course) =>
      acc + course.chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0),
    0,
  );

  return (
    <div className="home-layout">
      <section className="home-hero">
        <h1>QA 학습 대시보드</h1>
        <p className="lead">
          코스 학습, 개념 탐색, 실습, 리포트 훈련을 한 화면에서 바로 시작하세요.
          진행도는 브라우저에 저장되고, 레슨은 순서 잠금 규칙을 따릅니다.
        </p>
      </section>

      <section className="home-grid" aria-label="빠른 시작">
        <article className="home-panel">
          <h2>바로 학습 시작</h2>
          <div className="home-link-grid">
            <Link to="/courses" className="home-link-card">
              <strong>코스 학습</strong>
              <span>전체 코스와 챕터를 보고 단계별로 진행</span>
            </Link>
            <Link to="/glossary" className="home-link-card">
              <strong>용어·개념</strong>
              <span>검색과 태그로 빠르게 개념 확인</span>
            </Link>
            <Link to="/lab" className="home-link-card">
              <strong>실습 Lab</strong>
              <span>시나리오 기반으로 오류 재현과 분석 훈련</span>
            </Link>
            <Link to="/practice/bug-report" className="home-link-card">
              <strong>버그 리포트</strong>
              <span>양식 기반 작성 후 자동 피드백 확인</span>
            </Link>
          </div>
        </article>

        <aside className="home-panel home-panel--stats" aria-label="콘텐츠 요약">
          <h2>학습 규모</h2>
          <dl className="home-stats">
            <div>
              <dt>코스</dt>
              <dd>{courses.length}</dd>
            </div>
            <div>
              <dt>챕터</dt>
              <dd>{chapterCount}</dd>
            </div>
            <div>
              <dt>레슨</dt>
              <dd>{lessonCount}</dd>
            </div>
          </dl>
          <p className="home-note">
            권장 흐름: 코스 학습 → 용어 확인 → Lab 실습 → 버그 리포트 작성
          </p>
        </aside>
      </section>
    </div>
  );
}
