import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { loadProgress, recordLabScenarioComplete } from '../progress/storage.ts';
import { LAB_SCENARIO_LOGIN_ERROR } from './scenarios.ts';

const VALID_EMAIL = 'demo@qa-learn.local';
const VALID_PASSWORD = 'correct-password';

interface LoginScenarioLoginErrorProps {
  returnTo: string;
}

export function LoginScenarioLoginError({
  returnTo,
}: LoginScenarioLoginErrorProps) {
  useProgressRevision();
  const alreadyDone =
    loadProgress().labs[LAB_SCENARIO_LOGIN_ERROR] !== undefined;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formHint, setFormHint] = useState<string | null>(null);
  const [lastOutcome, setLastOutcome] = useState<'idle' | 'error' | 'success'>(
    'idle',
  );
  const [hasInvalidAttempt, setHasInvalidAttempt] = useState(false);
  const [hasSuccessAttempt, setHasSuccessAttempt] = useState(false);
  const [confirmChecklist, setConfirmChecklist] = useState(false);
  const [gradeHint, setGradeHint] = useState<string | null>(null);
  const [justGraded, setJustGraded] = useState(false);

  function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setFormHint(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setFormHint('이메일을 입력하세요.');
      return;
    }
    if (!password) {
      setFormHint('비밀번호를 입력하세요.');
      return;
    }

    const ok =
      trimmed.toLowerCase() === VALID_EMAIL.toLowerCase() &&
      password === VALID_PASSWORD;

    if (ok) {
      setLastOutcome('success');
      setHasSuccessAttempt(true);
    } else {
      setLastOutcome('error');
      setHasInvalidAttempt(true);
    }
  }

  function handleGradeSubmit() {
    setGradeHint(null);
    if (!hasInvalidAttempt) {
      setGradeHint(
        '아직 오류 상황 검증이 없습니다. 힌트에 나온 값이 아닌 비밀번호로 로그인을 시도하세요.',
      );
      return;
    }
    if (!hasSuccessAttempt) {
      setGradeHint(
        `성공 경로도 확인하세요. 이메일 ${VALID_EMAIL}, 비밀번호 ${VALID_PASSWORD} 로 로그인해 보세요.`,
      );
      return;
    }
    if (!confirmChecklist) {
      setGradeHint('확인 체크박스를 선택해야 제출할 수 있습니다.');
      return;
    }
    recordLabScenarioComplete(LAB_SCENARIO_LOGIN_ERROR);
    setJustGraded(true);
  }

  return (
    <div className="lab-root">
      <header className="lab-header">
        <h1 className="lab-title">실습 Lab · 로그인</h1>
        <p className="lead lab-lead">
          연습용 로그인 화면입니다. 명세에 적힌 기대 결과와 실제 화면을 비교해
          보세요.
        </p>
      </header>

      {alreadyDone && !justGraded ? (
        <p className="lab-banner lab-banner--done" role="status">
          이 시나리오는 이미 완료로 기록되어 있습니다.
        </p>
      ) : null}

      <section className="lab-card" aria-labelledby="lab-instructions-heading">
        <h2 id="lab-instructions-heading" className="lab-section-title">
          시나리오 지시
        </h2>
        <ol className="lab-steps">
          <li>
            아래 폼에 이메일 <code>{VALID_EMAIL}</code> 을 입력합니다.
          </li>
          <li>
            먼저 <strong>틀린 비밀번호</strong>(예: <code>wrong-pass</code>)로
            로그인을 시도해 오류 메시지를 확인합니다.
          </li>
          <li>
            이어서 비밀번호를 <code>{VALID_PASSWORD}</code> 로 바꾸고 다시
            시도해 성공 상태를 확인합니다.
          </li>
          <li>하단 채점란에서 확인 사항에 체크한 뒤 제출합니다.</li>
        </ol>
      </section>

      <section className="lab-card lab-app" aria-labelledby="lab-app-heading">
        <h2 id="lab-app-heading" className="lab-section-title lab-app-brand">
          연습 서비스 로그인
        </h2>
        <form className="lab-form" onSubmit={handleLoginSubmit} noValidate>
          <label className="lab-field">
            <span>이메일</span>
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              placeholder={VALID_EMAIL}
            />
          </label>
          <label className="lab-field">
            <span>비밀번호</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(ev) => setPassword(ev.target.value)}
              placeholder="비밀번호"
            />
          </label>
          {formHint ? (
            <p className="lab-form-hint" role="alert">
              {formHint}
            </p>
          ) : null}
          <button type="submit" className="quiz-submit lab-submit-btn">
            로그인
          </button>
        </form>

        {lastOutcome === 'error' ? (
          <div className="lab-feedback lab-feedback--error" role="alert">
            <strong>로그인 실패</strong>
            <p>이메일 또는 비밀번호가 올바르지 않습니다.</p>
          </div>
        ) : null}

        {lastOutcome === 'success' ? (
          <div className="lab-feedback lab-feedback--success" role="status">
            <strong>로그인 성공</strong>
            <p>환영합니다. 대시보드로 이동했습니다. (연습용 문구)</p>
          </div>
        ) : null}

        <dl className="lab-telemetry" aria-label="실습 자동 기록">
          <dt>오류 경로 시도</dt>
          <dd>{hasInvalidAttempt ? '감지됨 ✓' : '미검출'}</dd>
          <dt>성공 경로 시도</dt>
          <dd>{hasSuccessAttempt ? '감지됨 ✓' : '미검출'}</dd>
        </dl>
      </section>

      <section className="lab-card" aria-labelledby="lab-grade-heading">
        <h2 id="lab-grade-heading" className="lab-section-title">
          간이 채점
        </h2>
        <p className="lab-grade-desc">
          브라우저에서 위 두 경로가 감지되고, 스스로 확인했을 때만 체크한 뒤
          제출하세요.
        </p>
        <label className="lab-grade-check">
          <input
            type="checkbox"
            checked={confirmChecklist}
            onChange={(ev) => setConfirmChecklist(ev.target.checked)}
            disabled={alreadyDone || justGraded}
          />
          <span>
            실패 시 안내 문구와 성공 시 화면 전환이 기대와 같음을 확인했다.
          </span>
        </label>
        {gradeHint ? (
          <p className="quiz-hint" role="alert">
            {gradeHint}
          </p>
        ) : null}
        {!alreadyDone && !justGraded ? (
          <div className="lab-grade-actions">
            <button type="button" className="quiz-submit" onClick={handleGradeSubmit}>
              채점 및 완료 처리
            </button>
          </div>
        ) : null}
        {justGraded ? (
          <p className="lab-banner lab-banner--ok" role="status">
            완료되었습니다. 진행도(<code>progress_v1</code>)에 기록했습니다.
          </p>
        ) : null}
      </section>

      <p className="lab-return">
        <Link className="chapter-review-link" to={returnTo}>
          ← 학습으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
