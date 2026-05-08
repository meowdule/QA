import type {
  ChapterReviewsFile,
  LessonQuizzesFile,
  QuizSet,
} from '../types/quiz.ts';
import chapterReviewsRaw from '../../content/quizzes/chapter-reviews.json';
import lessonQuizzesRaw from '../../content/quizzes/lesson-quizzes.json';

const lessonQuizzes = lessonQuizzesRaw as LessonQuizzesFile;
const chapterReviews = chapterReviewsRaw as ChapterReviewsFile;

export function getLessonQuizSet(quizId: string): QuizSet | undefined {
  return lessonQuizzes.quizzes[quizId];
}

export function getChapterReviewSet(
  courseId: string,
  chapterId: string,
): QuizSet | undefined {
  const hit = chapterReviews.reviews.find(
    (r) => r.courseId === courseId && r.chapterId === chapterId,
  );
  return hit;
}
