import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import '../service-intro.css';

function tutorialKey(quizId: string, suffix: string): string {
  return `service:quiz:${quizId}:${suffix}`;
}

export interface ServiceTutorialOverlayProps {
  quizId: string;
  questionIds: string[];
  /** 퀴즈 제출 완료 여부(McqQuizSet에서 통지) */
  quizSubmitted: boolean;
  onComplete: () => void;
}

export function ServiceTutorialOverlay({
  quizId,
  questionIds,
  quizSubmitted,
  onComplete,
}: ServiceTutorialOverlayProps) {
  const submitStepIndex = questionIds.length;
  const resultsStepIndex = questionIds.length + 1;
  const totalSteps = questionIds.length + 2;

  const [stepIndex, setStepIndex] = useState(0);
  const [box, setBox] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const targetKey = useMemo(() => {
    if (stepIndex < questionIds.length) {
      return tutorialKey(quizId, `q:${questionIds[stepIndex]}:choices`);
    }
    if (stepIndex === submitStepIndex) {
      return tutorialKey(quizId, 'submit');
    }
    return tutorialKey(quizId, 'results');
  }, [stepIndex, questionIds, quizId, submitStepIndex]);

  const updateBox = useCallback(() => {
    const el = document.querySelector<HTMLElement>(
      `[data-tutorial-key="${targetKey}"]`,
    );
    if (!el) {
      setBox(null);
      return;
    }
    const pad = 6;
    const r = el.getBoundingClientRect();
    setBox({
      top: r.top - pad,
      left: r.left - pad,
      width: r.width + pad * 2,
      height: r.height + pad * 2,
    });
  }, [targetKey]);

  useLayoutEffect(() => {
    updateBox();
  }, [updateBox, stepIndex, quizSubmitted]);

  useEffect(() => {
    window.addEventListener('resize', updateBox);
    window.addEventListener('scroll', updateBox, true);
    return () => {
      window.removeEventListener('resize', updateBox);
      window.removeEventListener('scroll', updateBox, true);
    };
  }, [updateBox]);

  useEffect(() => {
    if (stepIndex === submitStepIndex && quizSubmitted) {
      setStepIndex(resultsStepIndex);
    }
  }, [stepIndex, submitStepIndex, resultsStepIndex, quizSubmitted]);

  useEffect(() => {
    if (stepIndex !== resultsStepIndex) return;
    const t = window.setTimeout(() => {
      onComplete();
    }, 1400);
    return () => window.clearTimeout(t);
  }, [stepIndex, resultsStepIndex, onComplete]);

  useEffect(() => {
    if (stepIndex >= submitStepIndex) return;

    const key = tutorialKey(quizId, `q:${questionIds[stepIndex]}:choices`);
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest(`[data-tutorial-key="${key}"]`)) {
        setStepIndex((s) => s + 1);
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [stepIndex, submitStepIndex, quizId, questionIds]);

  const { title, body } = useMemo(() => {
    if (stepIndex < questionIds.length) {
      return {
        title: `문항 ${stepIndex + 1} — 답 고르기`,
        body: '원하는 보기를 한 번 클릭하면 선택됩니다. 라디오 버튼은 문항마다 하나만 고를 수 있어요.',
      };
    }
    if (stepIndex === submitStepIndex) {
      return {
        title: '제출하고 채점하기',
        body: '모든 문항에 답을 골랐다면 이 버튼으로 채점합니다. 아직 안 고른 문항이 있으면 안내 메시지가 뜹니다.',
      };
    }
    return {
      title: '결과·해설 확인',
      body: '문항 아래에 정오와 해설이 표시됩니다. 위쪽 요약 점수도 함께 보세요. 안내는 여기까지예요 — 이제부터는 퀴즈를 다시 풀어 레슨을 진행하면 됩니다.',
    };
  }, [stepIndex, questionIds.length, submitStepIndex]);

  function handleSkip() {
    onComplete();
  }

  return (
    <div className="service-tutorial-layer" aria-live="polite">
      {box ? (
        <div
          className="service-tutorial-highlight"
          style={{
            top: box.top,
            left: box.left,
            width: box.width,
            height: box.height,
          }}
        />
      ) : null}
      <div
        className="service-tutorial-card"
        role="dialog"
        aria-modal="false"
        aria-labelledby="service-tutorial-title"
      >
        <h2 id="service-tutorial-title">{title}</h2>
        <p>{body}</p>
        <p className="service-tutorial-meta">
          서비스 안내 {Math.min(stepIndex + 1, totalSteps)} / {totalSteps}
        </p>
        <div className="service-tutorial-actions">
          <button type="button" className="service-tutorial-skip" onClick={handleSkip}>
            안내 건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}
