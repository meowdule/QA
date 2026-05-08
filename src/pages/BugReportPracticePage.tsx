import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import {
  loadProgress,
  recordBugReportDemoComplete,
} from '../progress/storage.ts';
import {
  PRECONDITION_MIN_LEN,
  REPRO_MIN_STEPS,
  REPRO_STEP_MIN_LEN,
  RESULT_MIN_LEN,
  validateBugReport,
} from '../report/validateBugReport.ts';

const DEMO_RETURN = '/courses/demo/lessons/01-03';

export function BugReportPracticePage() {
  useProgressRevision();
  const done = loadProgress().bugReportDemo !== undefined;

  const [precondition, setPrecondition] = useState('');
  const [reproduction, setReproduction] = useState('');
  const [actualResult, setActualResult] = useState('');
  const [expectedResult, setExpectedResult] = useState('');
  const [occurredAt, setOccurredAt] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [lastResult, setLastResult] = useState<
    | null
    | { ok: true }
    | { ok: false; tags: string[]; hints: string[] }
  >(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = validateBugReport({
      precondition,
      reproduction,
      actualResult,
      expectedResult,
      occurredAt,
    });
    if (result.ok) {
      recordBugReportDemoComplete();
      setLastResult({ ok: true });
    } else {
      setLastResult({
        ok: false,
        tags: result.tags,
        hints: result.hints,
      });
    }
  }

  return (
    <div className="report-page">
      <nav className="breadcrumb" aria-label="경로">
        <Link to="/">홈</Link>
        <span aria-hidden="true"> / </span>
        <span>버그 리포트 연습</span>
      </nav>

      <h1 className="report-page-title">버그 리포트 양식 연습</h1>
      <p className="lead">
        지정 양식에 맞춰 작성하면 규칙 기반으로 태그와 피드백이 표시됩니다. 통과 시
        진행도(<code>bugReportDemo</code>)에 기록됩니다.
      </p>

      {done ? (
        <p className="lab-banner lab-banner--done" role="status">
          버그 리포트 연습 통과 기록이 있습니다. 아래에서 언제든 다시 제출할 수
          있습니다.
        </p>
      ) : null}

      <div className="report-toolbar">
        <button
          type="button"
          className="quiz-retry"
          onClick={() => setShowModel((v) => !v)}
          aria-expanded={showModel}
        >
          {showModel ? '모범 답안 숨기기' : '모범 답안 보기 (시연용)'}
        </button>
      </div>

      {showModel ? (
        <section className="report-model" aria-label="모범 답안 예시">
          <h2 className="report-model-title">모범 답안 예시</h2>
          <pre className="report-model-pre">{`A. 수행절차 :

  1. 사전조건 : 테스트 계정(test.user)으로 로그인한 상태. Chrome 136, Windows 11.

  2. 재현경로 :
     1) 설정 화면으로 이동한다.
     2) 알림 메뉴를 연다.
     3) 알림 끄기 토글을 켠 뒤 저장 버튼을 누른다.

B. 실제결과 : 저장 직후 목록에는 OFF로 보이나, 화면을 새로고침하면 토글이 다시 ON으로 돌아간다.

C. 기대결과 : 저장 후 새로고침해도 알림 설정이 OFF로 유지되어야 한다.

D. 발생일시 : 2026-05-08T10:00 (현지 시간 기준)`}</pre>
        </section>
      ) : null}

      <form className="report-form" onSubmit={handleSubmit} noValidate>
        <fieldset className="report-fieldset">
          <legend className="report-legend">A. 수행절차</legend>

          <label className="report-label">
            <span className="report-label-text">
              1. 사전조건 (최소 {PRECONDITION_MIN_LEN}자)
            </span>
            <textarea
              className="report-textarea"
              rows={3}
              value={precondition}
              onChange={(ev) => setPrecondition(ev.target.value)}
              placeholder="예: 테스트 계정으로 로그인한 상태, 브라우저·OS 버전"
            />
          </label>

          <label className="report-label">
            <span className="report-label-text">
              2. 재현경로 — 줄바꿈으로 단계 구분 (빈 줄 제외 최소 {REPRO_MIN_STEPS}
              단계, 단계당 최소 {REPRO_STEP_MIN_LEN}자)
            </span>
            <textarea
              className="report-textarea report-textarea--tall"
              rows={6}
              value={reproduction}
              onChange={(ev) => setReproduction(ev.target.value)}
              placeholder={
                '1) 로그인 화면으로 이동\n2) 이메일·비밀번호 입력 후 로그인 클릭'
              }
            />
          </label>
        </fieldset>

        <fieldset className="report-fieldset">
          <legend className="report-legend">B. 실제결과</legend>
          <label className="report-label">
            <span className="report-label-text">
              관측한 결과 (최소 {RESULT_MIN_LEN}자)
            </span>
            <textarea
              className="report-textarea"
              rows={4}
              value={actualResult}
              onChange={(ev) => setActualResult(ev.target.value)}
            />
          </label>
        </fieldset>

        <fieldset className="report-fieldset">
          <legend className="report-legend">C. 기대결과</legend>
          <label className="report-label">
            <span className="report-label-text">
              명세상 기대 동작 (최소 {RESULT_MIN_LEN}자)
            </span>
            <textarea
              className="report-textarea"
              rows={4}
              value={expectedResult}
              onChange={(ev) => setExpectedResult(ev.target.value)}
            />
          </label>
        </fieldset>

        <fieldset className="report-fieldset">
          <legend className="report-legend">D. 발생일시</legend>
          <label className="report-label">
            <span className="report-label-text">날짜·시간 선택</span>
            <input
              type="datetime-local"
              className="report-input"
              value={occurredAt}
              onChange={(ev) => setOccurredAt(ev.target.value)}
            />
          </label>
        </fieldset>

        <button type="submit" className="quiz-submit">
          제출하고 채점하기
        </button>
      </form>

      {lastResult ? (
        <section
          className={
            lastResult.ok
              ? 'report-result report-result--ok'
              : 'report-result report-result--fail'
          }
          aria-live="polite"
        >
          {lastResult.ok ? (
            <>
              <h2 className="report-result-title">통과</h2>
              <p>모든 규칙을 만족합니다. 진행도에 반영했습니다.</p>
            </>
          ) : (
            <>
              <h2 className="report-result-title">미통과</h2>
              <p className="report-result-tags-intro">태그:</p>
              <ul className="report-tag-list">
                {lastResult.tags.map((t) => (
                  <li key={t}>
                    <code className="report-tag">{t}</code>
                  </li>
                ))}
              </ul>
              <p className="report-result-tags-intro">피드백:</p>
              <ul className="report-hint-list">
                {lastResult.hints.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      ) : null}

      <p className="lab-return">
        <Link className="chapter-review-link" to={DEMO_RETURN}>
          ← 레슨 01-03으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
