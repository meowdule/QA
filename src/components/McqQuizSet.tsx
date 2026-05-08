import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { QuizSet } from '../types/quiz.ts';

interface McqQuizSetProps {
  quiz: QuizSet;
  /** 접근성·표시용 섹션 제목 */
  heading?: string;
  /** 서비스 튜토리얼 등: DOM 타겟용 키 접두사 */
  tutorialQuizId?: string;
  /** 제출 여부 변경 시(채점 성공 시 true) */
  onSubmittedChange?: (submitted: boolean) => void;
  /** 채점 직후(제출 성공 시 한 번). 재풀기 전까지 동일 결과 유지 */
  onGraded?: (result: { correct: number; total: number }) => void;
}

function tutorialKey(quizId: string, suffix: string): string {
  return `service:quiz:${quizId}:${suffix}`;
}

export function McqQuizSet({
  quiz,
  heading = '복습 퀴즈',
  tutorialQuizId,
  onSubmittedChange,
  onGraded,
}: McqQuizSetProps) {
  const initialChoices = useMemo(() => {
    const record: Record<string, number | undefined> = {};
    for (const q of quiz.questions) record[q.id] = undefined;
    return record;
  }, [quiz.questions]);

  const [choices, setChoices] = useState<Record<string, number | undefined>>(
    () => ({ ...initialChoices }),
  );
  const [submitted, setSubmitted] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    onSubmittedChange?.(submitted);
  }, [submitted, onSubmittedChange]);

  function handlePick(questionId: string, choiceIndex: number) {
    if (submitted) return;
    setChoices((prev) => ({ ...prev, [questionId]: choiceIndex }));
    setHint(null);
  }

  function handleSubmit() {
    const unanswered = quiz.questions.filter((q) => choices[q.id] === undefined);
    if (unanswered.length > 0) {
      setHint(`풀지 않은 문항이 ${unanswered.length}개 있습니다.`);
      return;
    }
    let correct = 0;
    for (const q of quiz.questions) {
      if (choices[q.id] === q.correctIndex) correct += 1;
    }
    const total = quiz.questions.length;
    setHint(null);
    setSubmitted(true);
    onGraded?.({ correct, total });
  }

  function handleRetry() {
    setChoices({ ...initialChoices });
    setSubmitted(false);
    setHint(null);
  }

  const score = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    for (const q of quiz.questions) {
      if (choices[q.id] === q.correctIndex) correct += 1;
    }
    return { correct, total: quiz.questions.length };
  }, [submitted, choices, quiz.questions]);

  return (
    <section className="quiz-panel" aria-labelledby="quiz-panel-heading">
      <div className="quiz-panel-head">
        <h2 id="quiz-panel-heading" className="quiz-panel-title">
          {heading}: {quiz.title}
        </h2>
        {score ? (
          <p className="quiz-score" role="status">
            결과: <strong>{score.correct}</strong> / {score.total} 정답
          </p>
        ) : null}
      </div>

      {hint ? (
        <p className="quiz-hint" role="alert">
          {hint}
        </p>
      ) : null}

      <ol className="quiz-questions">
        {quiz.questions.map((q, idx) => {
          const picked = choices[q.id];
          const showResult = submitted && picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <li key={q.id} className="quiz-question">
              <fieldset className="quiz-fieldset">
                <legend className="quiz-legend">
                  문항 {idx + 1}. {q.prompt}
                </legend>
                <div
                  className="quiz-choices"
                  {...(tutorialQuizId
                    ? {
                        'data-tutorial-key': tutorialKey(
                          tutorialQuizId,
                          `q:${q.id}:choices`,
                        ),
                      }
                    : {})}
                >
                  {q.choices.map((label, choiceIdx) => {
                    const selected = picked === choiceIdx;
                    let toneClass = 'quiz-choice';
                    if (showResult) {
                      if (choiceIdx === q.correctIndex)
                        toneClass += ' quiz-choice--correct';
                      else if (selected) toneClass += ' quiz-choice--wrong';
                    } else if (selected) {
                      toneClass += ' quiz-choice--picked';
                    }

                    return (
                      <label key={choiceIdx} className={toneClass}>
                        <input
                          type="radio"
                          name={q.id}
                          checked={selected}
                          disabled={submitted}
                          onChange={() => handlePick(q.id, choiceIdx)}
                        />
                        <span>{label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {showResult ? (
                <div
                  className={
                    isCorrect ? 'quiz-feedback quiz-feedback--ok' : 'quiz-feedback quiz-feedback--bad'
                  }
                  role="status"
                >
                  <p className="quiz-feedback-label">
                    {isCorrect ? '정답입니다.' : '오답입니다.'}
                  </p>
                  <div className="quiz-explanation md-compact">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{q.explanation}</ReactMarkdown>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {submitted && tutorialQuizId ? (
        <div
          className="tutorial-quiz-results"
          data-tutorial-key={tutorialKey(tutorialQuizId, 'results')}
        >
          <p className="tutorial-quiz-results-lead" role="status">
            아래 각 문항에 정오 표시와 해설이 나옵니다. 상단에 요약 점수도 확인하세요.
          </p>
        </div>
      ) : null}

      <div className="quiz-actions">
        {!submitted ? (
          <button
            type="button"
            className="quiz-submit"
            onClick={handleSubmit}
            {...(tutorialQuizId
              ? { 'data-tutorial-key': tutorialKey(tutorialQuizId, 'submit') }
              : {})}
          >
            제출하고 채점하기
          </button>
        ) : (
          <button type="button" className="quiz-retry" onClick={handleRetry}>
            다시 풀기
          </button>
        )}
      </div>
    </section>
  );
}
