import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { LessonMarkdown } from '../components/LessonMarkdown.tsx';
import { McqQuizSet } from '../components/McqQuizSet.tsx';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { getLesson } from '../content/catalog.ts';
import { getLessonQuizSet } from '../content/quizzesCatalog.ts';
import {
  formatPassThresholdPercent,
  getPreviousLesson,
  isLessonUnlocked,
  lessonQuizSummary,
} from '../progress/rules.ts';
import { LESSON_QUIZ_PASS_RATIO } from '../progress/constants.ts';
import {
  markLessonManualComplete,
  recordLessonQuizAttempt,
} from '../progress/storage.ts';
import { ServiceTutorialOverlay } from '../tutorial/ServiceTutorialOverlay.tsx';
import {
  SERVICE_INTRO_LESSON_ID,
  SERVICE_INTRO_STORAGE_KEY,
} from '../tutorial/serviceIntroConstants.ts';

function readServiceIntroDone(): boolean {
  if (typeof window === 'undefined') return true;
  return window.localStorage.getItem(SERVICE_INTRO_STORAGE_KEY) === '1';
}

export function LessonPage() {
  useProgressRevision();
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const [serviceIntroDone, setServiceIntroDone] = useState(readServiceIntroDone);
  const [quizSubmittedForTutorial, setQuizSubmittedForTutorial] = useState(false);

  useEffect(() => {
    setQuizSubmittedForTutorial(false);
  }, [lessonId]);

  const resolved =
    courseId && lessonId ? getLesson(courseId, lessonId) : undefined;

  if (!resolved) {
    return <Navigate to="/courses" replace />;
  }

  const { course, chapter, lesson } = resolved;
  const quizSet = lesson.quizRef
    ? getLessonQuizSet(lesson.quizRef)
    : undefined;

  const isServiceIntroLesson = lesson.id === SERVICE_INTRO_LESSON_ID;

  const showServiceTutorial =
    isServiceIntroLesson && Boolean(quizSet) && !serviceIntroDone;

  const unlocked = isLessonUnlocked(course, lesson.id);
  const prev = getPreviousLesson(course, lesson.id);
  const summary = unlocked ? lessonQuizSummary(course.id, lesson) : null;

  if (!unlocked) {
    return (
      <>
        <nav className="breadcrumb" aria-label="경로">
          <Link to={`/courses/${course.id}`}>{course.title}</Link>
          <span aria-hidden="true"> / </span>
          <Link to={`/courses/${course.id}/chapters/${chapter.id}`}>
            {chapter.code}. {chapter.title}
          </Link>
          <span aria-hidden="true"> / </span>
          <span>
            {lesson.code} {lesson.title}
          </span>
        </nav>
        <div className="progress-lock-card" role="status">
          <h2 className="progress-lock-title">이 레슨은 잠겨 있습니다</h2>
          <p className="lead">
            바로 이전 레슨 복습을 통과(
            {formatPassThresholdPercent(LESSON_QUIZ_PASS_RATIO)} 이상)해야 열립니다.
          </p>
          {prev ? (
            <p>
              <Link
                className="chapter-review-link"
                to={`/courses/${course.id}/lessons/${prev.id}`}
              >
                ← {prev.code} {prev.title} 로 이동
              </Link>
            </p>
          ) : null}
        </div>
      </>
    );
  }

  return (
    <>
      <nav className="breadcrumb" aria-label="경로">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
        <span aria-hidden="true"> / </span>
        <Link to={`/courses/${course.id}/chapters/${chapter.id}`}>
          {chapter.code}. {chapter.title}
        </Link>
        <span aria-hidden="true"> / </span>
        <span>
          {lesson.code} {lesson.title}
        </span>
      </nav>
      <article className="lesson">
        <header className="lesson-header">
          <p className="lesson-code">{lesson.code}</p>
          <h1>{lesson.title}</h1>
          {summary ? (
            <p className="progress-meta" role="status">
              진행: {summary}
            </p>
          ) : null}
        </header>
        <LessonMarkdown markdown={lesson.body} />
        {showServiceTutorial && quizSet ? (
          <ServiceTutorialOverlay
            quizId={lesson.quizRef!}
            questionIds={quizSet.questions.map((q) => q.id)}
            quizSubmitted={quizSubmittedForTutorial}
            onComplete={() => {
              window.localStorage.setItem(SERVICE_INTRO_STORAGE_KEY, '1');
              setServiceIntroDone(true);
            }}
          />
        ) : null}
        {quizSet ? (
          <McqQuizSet
            quiz={quizSet}
            heading="소단원 복습"
            tutorialQuizId={
              showServiceTutorial && lesson.quizRef ? lesson.quizRef : undefined
            }
            onSubmittedChange={
              showServiceTutorial ? setQuizSubmittedForTutorial : undefined
            }
            onGraded={({ correct, total }) => {
              if (isServiceIntroLesson && !serviceIntroDone) return;
              recordLessonQuizAttempt(course.id, lesson.id, correct, total);
            }}
          />
        ) : lesson.quizRef ? (
          <p className="quiz-missing" role="alert">
            퀴즈 ID <code>{lesson.quizRef}</code>에 해당하는 데이터가 없습니다.
          </p>
        ) : (
          <section className="manual-complete-panel">
            <p className="lead">
              이 레슨에는 복습 퀴즈가 없습니다. 학습을 마쳤다면 완료로 표시하세요.
            </p>
            <button
              type="button"
              className="quiz-submit"
              onClick={() =>
                markLessonManualComplete(course.id, lesson.id)
              }
            >
              이 레슨 완료로 표시
            </button>
          </section>
        )}
      </article>
    </>
  );
}
