import { Link, Navigate, useParams } from 'react-router-dom';
import { ProgressBackupPanel } from '../components/ProgressBackupPanel.tsx';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { getCourse, sortedLessons } from '../content/catalog.ts';
import { flattenLessonsInCourseOrder } from '../progress/keys.ts';
import { isLessonComplete } from '../progress/rules.ts';

export function CourseOverviewPage() {
  useProgressRevision();
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourse(courseId) : undefined;

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  const allLessons = flattenLessonsInCourseOrder(course);
  const doneLessons = allLessons.filter((l) =>
    isLessonComplete(course.id, l),
  ).length;

  return (
    <div className="course-overview-layout">
      <section className="course-overview-hero">
        <h1>{course.title}</h1>
        <p className="lead">{course.description}</p>
        <div className="course-overview-meta" role="status">
          <p className="progress-meta">
            레슨 진행: <strong>{doneLessons}</strong> / {allLessons.length} 완료 (이
            브라우저에 저장)
          </p>
          <p>
            왼쪽 목차에서 레슨을 고르거나, 아래 챕터로 들어가세요. 이전 레슨 복습을
            통과해야 다음 레슨이 열립니다.
          </p>
        </div>
      </section>
      <ul className="chapter-cards">
        {course.chapters.map((chapter) => (
          <li key={chapter.id} className="chapter-card">
            <Link
              to={`/courses/${course.id}/chapters/${chapter.id}`}
              className="chapter-card-link"
            >
              <span className="chapter-card-code">{chapter.code}</span>
              <span className="chapter-card-title">{chapter.title}</span>
              <span className="chapter-card-meta">
                레슨 {sortedLessons(chapter).length}개
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ProgressBackupPanel />
    </div>
  );
}
