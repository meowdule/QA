import { Link, Navigate, useParams } from 'react-router-dom';
import { McqQuizSet } from '../components/McqQuizSet.tsx';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { getChapter, getCourse } from '../content/catalog.ts';
import { getChapterReviewSet } from '../content/quizzesCatalog.ts';
import { chapterReviewSummary, isChapterReviewUnlocked } from '../progress/rules.ts';
import { recordChapterReviewAttempt } from '../progress/storage.ts';

export function ChapterReviewPage() {
  useProgressRevision();
  const { courseId, chapterId } = useParams<{
    courseId: string;
    chapterId: string;
  }>();
  const course = courseId ? getCourse(courseId) : undefined;
  const chapter =
    courseId && chapterId ? getChapter(courseId, chapterId) : undefined;
  const quiz =
    course && chapter ? getChapterReviewSet(course.id, chapter.id) : undefined;

  if (!course || !chapter) {
    return <Navigate to="/courses" replace />;
  }

  if (!quiz) {
    return (
      <Navigate
        to={`/courses/${course.id}/chapters/${chapter.id}`}
        replace
      />
    );
  }

  if (!isChapterReviewUnlocked(course, chapter.id)) {
    return (
      <>
        <nav className="breadcrumb" aria-label="경로">
          <Link to={`/courses/${course.id}`}>{course.title}</Link>
          <span aria-hidden="true"> / </span>
          <Link to={`/courses/${course.id}/chapters/${chapter.id}`}>
            {chapter.code}. {chapter.title}
          </Link>
          <span aria-hidden="true"> / </span>
          <span>종합 복습</span>
        </nav>
        <div className="progress-lock-card" role="status">
          <h2 className="progress-lock-title">종합 복습이 잠겨 있습니다</h2>
          <p className="lead">
            이 챕터의 모든 레슨 복습을 먼저 완료해야 합니다.
          </p>
          <p>
            <Link
              className="chapter-review-link"
              to={`/courses/${course.id}/chapters/${chapter.id}`}
            >
              ← 챕터 목록으로
            </Link>
          </p>
        </div>
      </>
    );
  }

  const summary = chapterReviewSummary(course.id, chapter.id);

  return (
    <>
      <nav className="breadcrumb" aria-label="경로">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
        <span aria-hidden="true"> / </span>
        <Link to={`/courses/${course.id}/chapters/${chapter.id}`}>
          {chapter.code}. {chapter.title}
        </Link>
        <span aria-hidden="true"> / </span>
        <span>종합 복습</span>
      </nav>
      <p className="lead">
        챕터 전체 내용을 섞은 문항입니다. 제출 후 해설을 확인하세요.
      </p>
      {summary ? (
        <p className="progress-meta" role="status">
          진행: {summary}
        </p>
      ) : null}
      <McqQuizSet
        quiz={quiz}
        heading="챕터 종합 복습"
        onGraded={({ correct, total }) => {
          recordChapterReviewAttempt(course.id, chapter.id, correct, total);
        }}
      />
    </>
  );
}
