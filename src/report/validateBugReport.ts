export interface BugReportInput {
  precondition: string;
  reproduction: string;
  actualResult: string;
  expectedResult: string;
  /** `<input type="datetime-local">` 값 */
  occurredAt: string;
}

export interface BugReportValidationResult {
  ok: boolean;
  tags: string[];
  hints: string[];
}

/** 검증 규칙 (교육용 기준) */
export const PRECONDITION_MIN_LEN = 12;
export const RESULT_MIN_LEN = 15;
export const REPRO_MIN_STEPS = 2;
export const REPRO_STEP_MIN_LEN = 4;

export function validateBugReport(
  input: BugReportInput,
): BugReportValidationResult {
  const tags: string[] = [];
  const hints: string[] = [];

  const pre = input.precondition.trim();
  if (pre.length < PRECONDITION_MIN_LEN) {
    tags.push('사전조건_부족');
    hints.push(
      `사전 조건은 최소 ${PRECONDITION_MIN_LEN}자 이상, 테스트 환경·권한·데이터 상태를 구체적으로 적어 주세요.`,
    );
  }

  const steps = input.reproduction
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (steps.length < REPRO_MIN_STEPS) {
    tags.push('재현경로_부족');
    hints.push(
      `재현 경로는 빈 줄을 제외하고 최소 ${REPRO_MIN_STEPS}단계 이상, 줄바꿈으로 순서를 나누어 적어 주세요.`,
    );
  } else {
    const shortStepIdx = steps.findIndex((s) => s.length < REPRO_STEP_MIN_LEN);
    if (shortStepIdx !== -1) {
      tags.push('재현경로_모호');
      hints.push(
        `각 단계는 최소 ${REPRO_STEP_MIN_LEN}자 이상이어야 합니다. (${shortStepIdx + 1}번째 단계가 너무 짧습니다.)`,
      );
    }
  }

  const actual = input.actualResult.trim();
  if (actual.length < RESULT_MIN_LEN) {
    tags.push('실제결과_부족');
    hints.push(
      `실제 결과는 화면에서 관측한 내용을 ${RESULT_MIN_LEN}자 이상으로 적어 주세요.`,
    );
  }

  const expected = input.expectedResult.trim();
  if (expected.length < RESULT_MIN_LEN) {
    tags.push('기대결과_부족');
    hints.push(
      `기대 결과는 명세·업무 규칙에 따른 올바른 동작을 ${RESULT_MIN_LEN}자 이상으로 적어 주세요.`,
    );
  }

  const dtRaw = input.occurredAt.trim();
  if (!dtRaw) {
    tags.push('발생일시_누락');
    hints.push('발생 일시를 선택하거나 입력해 주세요.');
  } else {
    const t = Date.parse(dtRaw);
    if (Number.isNaN(t)) {
      tags.push('발생일시_형식');
      hints.push('발생 일시 형식을 확인해 주세요.');
    }
  }

  const ok = tags.length === 0;
  return { ok, tags, hints };
}
