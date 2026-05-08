import {
  CHAPTER_REVIEW_PASS_RATIO,
  LESSON_QUIZ_PASS_RATIO,
  PROGRESS_STORAGE_KEY,
} from './constants.ts';
import type { ProgressStateV1 } from './types.ts';

function emptyState(): ProgressStateV1 {
  return {
    version: 1,
    lessons: {},
    manualLessons: {},
    chapterReviews: {},
    labs: {},
    bugReportDemo: undefined,
  };
}

export function loadProgress(): ProgressStateV1 {
  if (typeof window === 'undefined') return emptyState();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return emptyState();
    const data = JSON.parse(raw) as unknown;
    if (
      typeof data !== 'object' ||
      data === null ||
      (data as ProgressStateV1).version !== 1
    ) {
      return emptyState();
    }
    const p = data as ProgressStateV1;
    const bugDemo = p.bugReportDemo;
    const bugReportDemo =
      bugDemo &&
      typeof bugDemo === 'object' &&
      typeof bugDemo.completedAt === 'string'
        ? { completedAt: bugDemo.completedAt }
        : undefined;
    return {
      version: 1,
      lessons: p.lessons ?? {},
      manualLessons: p.manualLessons ?? {},
      chapterReviews: p.chapterReviews ?? {},
      labs: p.labs ?? {},
      bugReportDemo,
    };
  } catch {
    return emptyState();
  }
}

export function saveProgress(next: ProgressStateV1): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
}

export function notifyProgressChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('qa-learn-progress'));
}

export function recordLessonQuizAttempt(
  courseId: string,
  lessonId: string,
  correct: number,
  total: number,
): ProgressStateV1 {
  const prev = loadProgress();
  const key = `${courseId}:${lessonId}`;
  const ratio = total > 0 ? correct / total : 0;
  const lastPassed = ratio >= LESSON_QUIZ_PASS_RATIO;
  const prior = prev.lessons[key];
  const nextRecord = {
    lastCorrect: correct,
    lastTotal: total,
    lastPassed,
    everPassed: prior?.everPassed === true || lastPassed,
    updatedAt: new Date().toISOString(),
  };
  const next: ProgressStateV1 = {
    ...prev,
    lessons: { ...prev.lessons, [key]: nextRecord },
  };
  saveProgress(next);
  notifyProgressChanged();
  return next;
}

export function markLessonManualComplete(
  courseId: string,
  lessonId: string,
): ProgressStateV1 {
  const prev = loadProgress();
  const key = `${courseId}:${lessonId}`;
  const next: ProgressStateV1 = {
    ...prev,
    manualLessons: {
      ...prev.manualLessons,
      [key]: new Date().toISOString(),
    },
  };
  saveProgress(next);
  notifyProgressChanged();
  return next;
}

export function recordChapterReviewAttempt(
  courseId: string,
  chapterId: string,
  correct: number,
  total: number,
): ProgressStateV1 {
  const prev = loadProgress();
  const key = `${courseId}:${chapterId}`;
  const ratio = total > 0 ? correct / total : 0;
  const lastPassed = ratio >= CHAPTER_REVIEW_PASS_RATIO;
  const prior = prev.chapterReviews[key];
  const nextRecord = {
    lastCorrect: correct,
    lastTotal: total,
    lastPassed,
    everPassed: prior?.everPassed === true || lastPassed,
    updatedAt: new Date().toISOString(),
  };
  const next: ProgressStateV1 = {
    ...prev,
    chapterReviews: { ...prev.chapterReviews, [key]: nextRecord },
  };
  saveProgress(next);
  notifyProgressChanged();
  return next;
}

export function recordLabScenarioComplete(scenarioId: string): ProgressStateV1 {
  const prev = loadProgress();
  const next: ProgressStateV1 = {
    ...prev,
    labs: {
      ...prev.labs,
      [scenarioId]: { completedAt: new Date().toISOString() },
    },
  };
  saveProgress(next);
  notifyProgressChanged();
  return next;
}

export function recordBugReportDemoComplete(): ProgressStateV1 {
  const prev = loadProgress();
  const next: ProgressStateV1 = {
    ...prev,
    bugReportDemo: { completedAt: new Date().toISOString() },
  };
  saveProgress(next);
  notifyProgressChanged();
  return next;
}

export function exportProgressJson(): string {
  return JSON.stringify(loadProgress(), null, 2);
}

export function importProgressJson(
  raw: string,
): { ok: true } | { ok: false; error: string } {
  try {
    const data = JSON.parse(raw) as unknown;
    if (
      typeof data !== 'object' ||
      data === null ||
      (data as ProgressStateV1).version !== 1
    ) {
      return { ok: false, error: 'version 1 형식이 아닙니다.' };
    }
    const p = data as Partial<ProgressStateV1>;
    const bugDemo = p.bugReportDemo;
    const bugReportDemo =
      bugDemo &&
      typeof bugDemo === 'object' &&
      typeof (bugDemo as { completedAt?: unknown }).completedAt === 'string'
        ? {
            completedAt: (bugDemo as { completedAt: string }).completedAt,
          }
        : undefined;
    const next: ProgressStateV1 = {
      version: 1,
      lessons:
        p.lessons && typeof p.lessons === 'object' ? { ...p.lessons } : {},
      manualLessons:
        p.manualLessons && typeof p.manualLessons === 'object'
          ? { ...p.manualLessons }
          : {},
      chapterReviews:
        p.chapterReviews && typeof p.chapterReviews === 'object'
          ? { ...p.chapterReviews }
          : {},
      labs: p.labs && typeof p.labs === 'object' ? { ...p.labs } : {},
      bugReportDemo,
    };
    saveProgress(next);
    notifyProgressChanged();
    return { ok: true };
  } catch {
    return { ok: false, error: 'JSON을 해석할 수 없습니다.' };
  }
}

export function clearProgress(): void {
  saveProgress(emptyState());
  notifyProgressChanged();
}
