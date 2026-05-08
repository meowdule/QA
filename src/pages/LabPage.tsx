import { Link, useSearchParams } from 'react-router-dom';
import { LoginScenarioLoginError } from '../lab/LoginScenarioLoginError.tsx';
import { safeInternalPath } from '../lab/safeReturn.ts';
import { LAB_SCENARIO_LOGIN_ERROR, LAB_SCENARIOS } from '../lab/scenarios.ts';

const DEFAULT_RETURN = '/courses/demo/lessons/01-02';

function normalizeScenarioId(raw: string): string {
  return raw.trim().toLowerCase().replace(/_/g, '-');
}

export function LabPage() {
  const [params] = useSearchParams();
  const scenario = normalizeScenarioId(
    params.get('s') ?? params.get('scenario') ?? '',
  );
  const returnTo = safeInternalPath(params.get('returnTo'), DEFAULT_RETURN);

  if (scenario === LAB_SCENARIO_LOGIN_ERROR) {
    return <LoginScenarioLoginError returnTo={returnTo} />;
  }

  return (
    <div className="lab-root">
      <header className="lab-header">
        <h1 className="lab-title">실습 Lab</h1>
        <p className="lead lab-lead">
          시나리오를 선택하거나, 학습 페이지의 링크로 바로 들어올 수 있습니다.
          쿼리: <code>?s=시나리오id</code> (예:{' '}
          <code>?s=login-error</code>)
        </p>
      </header>

      <ul className="lab-pick-list">
        {LAB_SCENARIOS.map((item) => (
          <li key={item.id} className="lab-pick-card">
            <Link
              className="lab-pick-link"
              to={`/lab?s=${encodeURIComponent(item.id)}&returnTo=${encodeURIComponent(returnTo)}`}
            >
              <span className="lab-pick-title">{item.title}</span>
              <span className="lab-pick-id">{item.id}</span>
              <span className="lab-pick-summary">{item.summary}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="lab-return">
        <Link className="chapter-review-link" to="/courses">
          ← 코스 목록
        </Link>
      </p>
    </div>
  );
}
