import type { Course, Lesson } from '../types/content.ts';
import { sortedLessons } from '../content/catalog.ts';
import {
  CHAPTER_REVIEW_PASS_RATIO,
  LESSON_QUIZ_PASS_RATIO,
} from './constants.ts';
import {
  flattenLessonsInCourseOrder,
  progressChapterKey,
  progressLessonKey,
} from './keys.ts';
import { loadProgress } from './storage.ts';

export function isLessonComplete(courseId: string, lesson: Lesson): boolean {
  const key = progressLessonKey(courseId, lesson.id);
  const p = loadProgress();
  if (lesson.quizRef) {
    return p.lessons[key]?.everPassed === true;
  }
  return Boolean(p.manualLessons[key]);
}

export function isLessonUnlocked(course: Course, lessonId: string): boolean {
  const order = flattenLessonsInCourseOrder(course);
  const idx = order.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  const prev = order[idx - 1];
  return isLessonComplete(course.id, prev);
}

export function getPreviousLesson(
  course: Course,
  lessonId: string,
): Lesson | undefined {
  const order = flattenLessonsInCourseOrder(course);
  const idx = order.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return order[idx - 1];
}

/** 챕터 내 모든 레슨이 완료되면 종합 복습 진입 허용 */
export function isChapterReviewUnlocked(
  course: Course,
  chapterId: string,
): boolean {
  const chapter = course.chapters.find((c) => c.id === chapterId);
  if (!chapter) return false;
  return sortedLessons(chapter).every((lesson) =>
    isLessonComplete(course.id, lesson),
  );
}

export function formatPassThresholdPercent(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

export function lessonQuizSummary(
  courseId: string,
  lesson: Lesson,
): string | null {
  if (!lesson.quizRef) return null;
  const rec = loadProgress().lessons[progressLessonKey(courseId, lesson.id)];
  if (!rec) return null;
  const ratio = rec.lastTotal > 0 ? rec.lastCorrect / rec.lastTotal : 0;
  const passLabel = rec.everPassed ? '통과' : '미통과';
  return `최근 ${rec.lastCorrect}/${rec.lastTotal} (${Math.round(ratio * 100)}%) · ${passLabel} · 통과 기준 ${formatPassThresholdPercent(LESSON_QUIZ_PASS_RATIO)}`;
}

export function chapterReviewSummary(
  courseId: string,
  chapterId: string,
): string | null {
  const rec =
    loadProgress().chapterReviews[progressChapterKey(courseId, chapterId)];
  if (!rec) return null;
  const ratio = rec.lastTotal > 0 ? rec.lastCorrect / rec.lastTotal : 0;
  const passLabel = rec.everPassed ? '통과' : '미통과';
  return `최근 ${rec.lastCorrect}/${rec.lastTotal} (${Math.round(ratio * 100)}%) · ${passLabel} · 통과 기준 ${formatPassThresholdPercent(CHAPTER_REVIEW_PASS_RATIO)}`;
}
