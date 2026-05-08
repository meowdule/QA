import { Link, Navigate, Outlet, useParams } from 'react-router-dom';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { getCourse, sortedLessons } from '../content/catalog.ts';
import { getChapterReviewSet } from '../content/quizzesCatalog.ts';
import type { Course } from '../types/content.ts';
import type { Lesson } from '../types/content.ts';
import {
  isChapterReviewUnlocked,
  isLessonComplete,
  isLessonUnlocked,
} from '../progress/rules.ts';

function LessonTocItem({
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
      <li className="toc-lesson toc-lesson--locked">
        <span className="toc-lesson-link toc-lesson-link--disabled">
          <span className="toc-lesson-code">{lesson.code}</span>
          {lesson.title}
          <span className="toc-lock-badge" aria-hidden="true">
            🔒
          </span>
        </span>
      </li>
    );
  }

  return (
    <li className="toc-lesson">
      <Link
        to={`/courses/${course.id}/lessons/${lesson.id}`}
        className="toc-lesson-link"
      >
        <span className="toc-lesson-code">{lesson.code}</span>
        {lesson.title}
        {done ? (
          <span className="toc-done-badge" aria-label="완료">
            ✓
          </span>
        ) : null}
      </Link>
    </li>
  );
}

export function CourseLayout() {
  useProgressRevision();
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourse(courseId) : undefined;

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  return (
    <div className="course-shell">
      <aside className="sidebar" aria-label="코스 목차">
        <div className="sidebar-course">
          <Link to="/courses" className="sidebar-back">
            ← 코스 목록
          </Link>
          <p className="sidebar-title">{course.title}</p>
          <p className="sidebar-meta">Lv.{course.level}</p>
        </div>
        <nav className="toc">
          {course.chapters.map((chapter) => {
            const reviewQuiz = getChapterReviewSet(course.id, chapter.id);
            const reviewOpen =
              reviewQuiz &&
              isChapterReviewUnlocked(course, chapter.id);

            return (
              <section key={chapter.id} className="toc-chapter">
                <Link
                  to={`/courses/${course.id}/chapters/${chapter.id}`}
                  className="toc-chapter-link"
                >
                  {chapter.code}. {chapter.title}
                </Link>
                <ol className="toc-lessons">
                  {sortedLessons(chapter).map((lesson) => (
                    <LessonTocItem
                      key={lesson.id}
                      course={course}
                      lesson={lesson}
                    />
                  ))}
                </ol>
                {reviewQuiz ? (
                  reviewOpen ? (
                    <Link
                      to={`/courses/${course.id}/chapters/${chapter.id}/review`}
                      className="toc-review-link"
                    >
                      종합 복습 →
                    </Link>
                  ) : (
                    <span className="toc-review-link toc-review-link--locked">
                      종합 복습 🔒
                    </span>
                  )
                ) : null}
              </section>
            );
          })}
        </nav>
      </aside>
      <div className="course-main">
        <Outlet />
      </div>
    </div>
  );
}
