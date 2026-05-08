/** 진행도 저장 스키마 v1 */

export interface LessonQuizProgressRecord {
  lastCorrect: number;
  lastTotal: number;
  /** 마지막 제출이 통과 기준을 만족했는지 */
  lastPassed: boolean;
  /** 한 번이라도 통과 기준을 넘긴 적이 있으면 true (재시도 후 불합격에도 유지) */
  everPassed: boolean;
  updatedAt: string;
}

export interface ChapterReviewProgressRecord {
  lastCorrect: number;
  lastTotal: number;
  lastPassed: boolean;
  everPassed: boolean;
  updatedAt: string;
}

export interface LabScenarioRecord {
  completedAt: string;
}

export interface BugReportDemoRecord {
  completedAt: string;
}

export interface ProgressStateV1 {
  version: 1;
  /** key: `${courseId}:${lessonId}` */
  lessons: Record<string, LessonQuizProgressRecord>;
  /** 퀴즈 없는 레슨 수동 완료 시각(ISO). key 동일 */
  manualLessons: Record<string, string>;
  /** key: `${courseId}:${chapterId}` */
  chapterReviews: Record<string, ChapterReviewProgressRecord>;
  /** Lab 시나리오 완료. key: 시나리오 id */
  labs: Record<string, LabScenarioRecord>;
  /** 버그 리포트 양식 연습 통과 */
  bugReportDemo?: BugReportDemoRecord;
}
