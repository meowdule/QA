import type { Course } from '../types/content.ts';
import type { Lesson } from '../types/content.ts';
import { sortedLessons } from '../content/catalog.ts';

export function progressLessonKey(courseId: string, lessonId: string): string {
  return `${courseId}:${lessonId}`;
}

export function progressChapterKey(courseId: string, chapterId: string): string {
  return `${courseId}:${chapterId}`;
}

/** 코스 내 레슨을 챕터 순·레슨 code 순으로 평탄화 */
export function flattenLessonsInCourseOrder(course: Course): Lesson[] {
  const out: Lesson[] = [];
  for (const ch of course.chapters) {
    out.push(...sortedLessons(ch));
  }
  return out;
}
