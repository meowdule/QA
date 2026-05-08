import { Link, Navigate, useParams } from 'react-router-dom';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { getChapter, getCourse, sortedLessons } from '../content/catalog.ts';
import { getChapterReviewSet } from '../content/quizzesCatalog.ts';
import type { Course } from '../types/content.ts';
import type { Lesson } from '../types/content.ts';
import {
  chapterReviewSummary,
  isChapterReviewUnlocked,
  isLessonComplete,
  isLessonUnlocked,
} from '../progress/rules.ts';

function ChapterLessonRow({
  course,
  lesson,
}: {
  course: Course;
  lesson: Lesson;
}) {
  const unlocked = isLessonUnlocked(course, lesson.id);
  const done = isLessonComplete(course.id, lesson);

  if (!unlocked) {
    return (
      <li className="lesson-index-row lesson-index-row--locked">
        <span className="lesson-index-disabled">
          <strong>{lesson.code}</strong> {lesson.title}{' '}
          <span className="toc-lock-badge" aria-hidden="true">
            🔒
          </span>
        </span>
      </li>
    );
  }

  return (
    <li className="lesson-index-row">
      <Link to={`/courses/${course.id}/lessons/${lesson.id}`}>
        <strong>{lesson.code}</strong> {lesson.title}
        {done ? (
          <span className="lesson-done-inline" aria-label="완료">
            {' '}
            ✓
          </span>
        ) : null}
      </Link>
    </li>
  );
}

export function ChapterPage() {
  useProgressRevision();
  const { courseId, chapterId } = useParams<{
    courseId: string;
    chapterId: string;
  }>();
  const course = courseId ? getCourse(courseId) : undefined;
  const chapter =
    courseId && chapterId ? getChapter(courseId, chapterId) : undefined;

  if (!course || !chapter) {
    return <Navigate to="/courses" replace />;
  }

  const lessons = sortedLessons(chapter);
  const chapterReview = getChapterReviewSet(course.id, chapter.id);
  const reviewUnlocked = chapterReview
    ? isChapterReviewUnlocked(course, chapter.id)
    : false;
  const reviewSummary =
    chapterReview && reviewUnlocked
      ? chapterReviewSummary(course.id, chapter.id)
      : null;

  return (
    <>
      <nav className="breadcrumb" aria-label="경로">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
        <span aria-hidden="true"> / </span>
        <span>
          {chapter.code}. {chapter.title}
        </span>
      </nav>
      <h1>
        {chapter.code}. {chapter.title}
      </h1>
      <p className="lead">
        번호 순 레슨 목록입니다. 이전 레슨 복습을 통과해야 다음 레슨이 열립니다.
      </p>
      <ol className="lesson-index">
        {lessons.map((lesson) => (
          <ChapterLessonRow
            key={lesson.id}
            course={course}
            lesson={lesson}
          />
        ))}
      </ol>
      {chapterReview ? (
        <p className="chapter-actions">
          {reviewUnlocked ? (
            <>
              <Link
                className="chapter-review-link"
                to={`/courses/${course.id}/chapters/${chapter.id}/review`}
              >
                이 챕터 종합 복습 ({chapterReview.questions.length}문항) →
              </Link>
              {reviewSummary ? (
                <span className="progress-meta-inline" role="status">
                  {reviewSummary}
                </span>
              ) : null}
            </>
          ) : (
            <span className="chapter-review-locked">
              종합 복습은 이 챕터의 모든 레슨을 완료하면 열립니다 🔒
            </span>
          )}
        </p>
      ) : null}
    </>
  );
}
