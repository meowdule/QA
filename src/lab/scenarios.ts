/** Lab 시나리오 id 상수 */
export const LAB_SCENARIO_LOGIN_ERROR = 'login-error';

export interface LabScenarioMeta {
  id: string;
  title: string;
  summary: string;
}

export const LAB_SCENARIOS: LabScenarioMeta[] = [
  {
    id: LAB_SCENARIO_LOGIN_ERROR,
    title: '로그인 오류·성공 확인',
    summary:
      '잘못된 비밀번호로 실패 메시지를 확인하고, 올바른 정보로 성공 화면까지 검증합니다.',
  },
];
