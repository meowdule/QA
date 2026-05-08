/** Phase 1 정적 콘텐츠 스키마 (Phase 2에서 퀴즈·MD 연동) */

export type QuizRef = string | null;

export interface Lesson {
  id: string;
  /** 표시용 번호 (예: 01-01) */
  code: string;
  title: string;
  /** 마크다운 본문(GFM). 코드 블록·콜아웃(blockquote)·표 등 */
  body: string;
  quizRef: QuizRef;
}

export interface Chapter {
  id: string;
  /** 챕터 번호 (예: 01) */
  code: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  /** 0 = 입문 … 프로그래머스형 난이도 표기 예약 */
  level: number;
  chapters: Chapter[];
}

export interface CourseFile {
  schemaVersion: number;
  course: Course;
}
