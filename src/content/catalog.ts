import type { Chapter, Course, CourseFile, Lesson } from '../types/content.ts';
import demoFile from '../../content/courses/demo.json';

function assertCourseFile(data: unknown): asserts data is CourseFile {
  if (
    typeof data !== 'object' ||
    data === null ||
    !('course' in data) ||
    typeof (data as CourseFile).course !== 'object'
  ) {
    throw new Error('Invalid course file shape');
  }
}

assertCourseFile(demoFile);

const courses: Course[] = [demoFile.course];

export function listCourses(): Course[] {
  return courses;
}

export function getCourse(courseId: string): Course | undefined {
  return courses.find((c) => c.id === courseId);
}

export function getChapter(
  courseId: string,
  chapterId: string,
): Chapter | undefined {
  const course = getCourse(courseId);
  return course?.chapters.find((ch) => ch.id === chapterId);
}

export function getLesson(
  courseId: string,
  lessonId: string,
): { course: Course; chapter: Chapter; lesson: Lesson } | undefined {
  const course = getCourse(courseId);
  if (!course) return undefined;
  for (const chapter of course.chapters) {
    const lesson = chapter.lessons.find((l) => l.id === lessonId);
    if (lesson) return { course, chapter, lesson };
  }
  return undefined;
}

/** 챕터 내 레슨을 code 기준 정렬 */
export function sortedLessons(chapter: Chapter): Lesson[] {
  return [...chapter.lessons].sort((a, b) =>
    a.code.localeCompare(b.code, undefined, { numeric: true }),
  );
}
