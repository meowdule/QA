export interface McqQuestion {
  id: string;
  prompt: string;
  choices: string[];
  /** 0-based index */
  correctIndex: number;
  explanation: string;
}

export interface QuizSet {
  title: string;
  questions: McqQuestion[];
}

export interface LessonQuizzesFile {
  schemaVersion: number;
  quizzes: Record<string, QuizSet>;
}

export interface ChapterReviewEntry extends QuizSet {
  courseId: string;
  chapterId: string;
}

export interface ChapterReviewsFile {
  schemaVersion: number;
  reviews: ChapterReviewEntry[];
}
