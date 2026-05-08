# QA 교육 웹 (테스트 학습 · 실습 · 복습)

프로그래머스형 구조(난이도 · 번호 체계 · 자가 점검)와 튜토리얼, 중간 복습, **실습용 테스트 사이트**, 버그 리포트 양식 작성, 용어 게시판을 목표로 하는 웹 프로젝트입니다.

**배포 전제:** [GitHub Pages](https://pages.github.com/) 정적 호스팅.

**원격 저장소:** [github.com/meowdule/QA](https://github.com/meowdule/QA) — `git clone https://github.com/meowdule/QA.git`

**GitHub Pages URL:** [`https://meowdule.github.io/QA/`](https://meowdule.github.io/QA/) (`vite.config.ts`의 `REPO_BASE`는 저장소 이름과 같게 `/QA/`)

**기여·콘텐츠 추가:** [CONTRIBUTING.md](CONTRIBUTING.md)

### Git 첫 연결 (로컬 프로젝트가 비어 있을 때)

```bash
git init
git branch -M main
git remote add origin https://github.com/meowdule/QA.git
git add .
git commit -m "Initial commit: QA 교육 웹"
git push -u origin main
```

`origin`이 이미 있으면 `git remote set-url origin https://github.com/meowdule/QA.git` 로 바꿉니다.

---

## 1. GitHub Pages 전제에서 꼭 알아둘 점

| 제약 | 대응 방향 |
|------|-----------|
| 서버 실행 불가 (PHP 등 없음) | 빌드 결과물은 **정적 파일**(HTML/JS/CSS)만 제공 |
| API 서버 없음 | **1차:** 로컬/브라우저 저장 또는 외부 BaaS. **2차:** 별도 백엔드 호스팅(URL만 교체) |
| 저장소 프로젝트 페이지 경로 | `https://<user>.github.io/<repo>/` → 라우터·에셋에 **base 경로** 설정 필요 |
| 비공개 데이터 | GitHub Pages는 공개 저장소 기준이 일반적 — 실제 사용자 데이터는 BaaS 권장 |

**권장 스택(초기):**

- 프론트: **Vite + React + TypeScript** (또는 동등한 정적 SPA)
- 라우팅: `react-router` + GitHub Pages용 `basename`
- 배포: **GitHub Actions** → `gh-pages` 브랜치 또는 **Actions artifact → Pages**

백엔드가 없는 동안은 **콘텐츠(레슨·퀴즈 JSON)** 를 저장소에 두고, 진행도는 `localStorage` 또는 **Supabase / Firebase** 등으로 점진적 도입할 수 있습니다.

---

## 2. 제품 범위 (요약)

1. **학습 트랙:** 번호 체계(코스-챕터-소단원), 난이도, 잠금/완료
2. **튜토리얼:** 카드형 본문, 실습으로 이동 링크
3. **복습:** 소단원 끝 짧은 퀴즈, 챕터 종합 복습
4. **실습 Lab:** 별도 경로(`/lab` 또는 서브폴더 앱)의 미니 테스트 사이트, 시나리오 ID
5. **과제:** 관찰/체크리스트, 조작(이벤트 로그 — 백엔드 없으면 1차는 클라이언트 검증), **버그 리포트 양식** + 규칙 채점
6. **용어 게시판:** 마크다운 정적 페이지 또는 JSON 기반 용어집 + 검색

---

## 3. 저장소·배포 구조 (제안)

```
QA/
├── .github/workflows/deploy.yml   # 빌드 후 Pages 배포
├── docs/ 또는 dist/                 # Pages가 바라보는 출력 (설정에 따름)
├── src/                             # 메인 학습 앱 (+ lab.css, lab/* 컴포넌트)
├── lab/                             # 실습용 미니 사이트 (별도 진입점 또는 같은 레포 서브 프로젝트)
├── content/
│   ├── courses/                     # 코스 JSON
│   ├── glossary/                    # 용어집 JSON
│   └── quizzes/                     # 레슨 복습·챕터 종합 복습 JSON
└── README.md                        # 본 문서
```

- **모노레포:** 루트에서 `npm run build` 시 `dist/`에 학습 앱 + Lab을 병합하거나, Lab을 `/lab/` 하위로 복사하는 스크립트를 둡니다.
- **base URL:** 저장소 이름이 `QA`이면 `vite.config.ts`의 `base: '/QA/'` 등으로 맞춥니다(현재 이 저장소 기준).

---

## 4. 단계별 마스터 로드맵

| 단계 | 이름 | 목표 |
|------|------|------|
| **0** | 저장소·Pages 골격 | 빈 SPA가 Pages에서 열림 |
| **1** | 콘텐츠 모델·라우팅 | 코스 목록·레슨 페이지·번호 체계 |
| **2** | 튜토리얼·퀴즈(정적) | 마크다운/JSON 렌더 + 복습 문항 + 해설 |
| **3** | 진행도(클라이언트) | 완료 체크, 잠금, localStorage |
| **4** | Lab v1 | 1시나리오 미니 사이트 + 과제 연결 |
| **5** | 버그 리포트 과제 | 지정 양식 + 규칙 채점 + 피드백 태그 |
| **6** | 용어·개념 공간 | 검색 가능한 용어집/게시형 목차 |
| **7** | CI/CD·품질 | Actions CI, 린트·빌드, 문서·접근성 점검 |

2차로: 외부 DB/BaaS, 관리자 콘솔, 시나리오 확대, 오답 노트 고도화.

---

## 5. 세부 구현 계획 (실행 순서)

아래는 **README와 동일한 기준으로 이슈/브랜치를 쪼갤 때** 쓰는 체크리스트입니다.

### Phase 0 — GitHub Pages 골격

- [x] Node LTS 고정(`.nvmrc` 또는 `package.json` engines)
- [x] Vite + React + TS 프로젝트 생성
- [x] `vite.config`에 `base`를 저장소 Pages 경로에 맞게 설정
- [x] React Router `BrowserRouter` + `basename` 일치
- [x] GitHub Actions workflow: `main` 푸시 시 빌드 → Pages 배포
- [ ] 저장소 Settings → Pages → 소스 브랜치/워크플로 확인 _(저장소 소유자가 1회 설정)_
- [x] 배포 URL에서 새로고침 시 404 방지(`404.html` 트릭 또는 Hash Router — 필요 시 문서화)

**완료 기준:** 공개 URL에서 빈 레이아웃·홈이 정상 표시.

**구현 메모**

- `vite.config.ts`의 `REPO_BASE`는 저장소 이름과 동일하게 `/QA/` 로 둡니다. 저장소명이 다르면 값을 맞춥니다.
- 빌드 후 `scripts/copy-spa-404.mjs`가 `dist/404.html`을 `index.html`과 동일하게 복사합니다(GitHub Pages에서 클라이언트 라우트 새로고침 대응).

---

### Phase 1 — 정보 구조·UI 뼈대

- [x] `content/` 스키마 초안: `Course`, `Chapter`, `Lesson`, `QuizRef`
- [x] 코스 목록 페이지, 챕터 목록, 레슨 상세 라우트 (`/courses/:id/...`)
- [x] 공통 레이아웃(헤더, 목차 사이드바 선택)
- [x] 반응형 최소 폭(모바일 웹 추후 고려)

**완료 기준:** JSON/MD 더미로 1코스 3레슨이 번호 순으로 보임.

**구현 메모**

- 타입: `src/types/content.ts`, 더미 데이터: `content/courses/demo.json`, 로더: `src/content/catalog.ts`
- 라우트: `/courses` → `/courses/:courseId`(목차 사이드바 + 개요) → `/courses/:courseId/chapters/:chapterId`, `/courses/:courseId/lessons/:lessonId`
- 코스 레이아웃에서 **목차 사이드바**로 챕터·레슨 링크 제공; `768px` 이하에서 목차는 상단 고정·스크롤 영역으로 배치

---

### Phase 2 — 튜토리얼 렌더·복습 퀴즈

- [x] 레슨 본문: MDX 또는 `react-markdown` + 코드/콜아웃 스타일
- [x] 퀴즈 컴포넌트: 객관식, 정답/오답 시 해설
- [x] 소단원 하단 “복습 3문항” 연결
- [x] 챕터 마지막 “종합 복습” 풀셋(별도 JSON)

**완료 기준:** 더미 퀴즈 제출 시 정오 표시 및 해설 표시.

**구현 메모**

- 의존성: `react-markdown`, `remark-gfm` — 표·목록·펜스 코드·`blockquote` 콜아웃 스타일 (`src/App.css` `.lesson-markdown`)
- 레슨별 퀴즈: `content/quizzes/lesson-quizzes.json`, `lesson.quizRef`로 조회 (`src/content/quizzesCatalog.ts`)
- 챕터 종합 복습: `content/quizzes/chapter-reviews.json`, 라우트 `/courses/:courseId/chapters/:chapterId/review`
- UI: `LessonMarkdown`, `McqQuizSet`(제출 후 문항별 정오·해설·점수, 다시 풀기)

---

### Phase 3 — 진행도(로컬)

- [x] 레슨 완료, 퀴즈 통과 기준(예: 60% 이상) 정의
- [x] `localStorage` 키 설계(`progress_v1`)
- [x] 다음 레슨 잠금/해제 UI
- [x] (선택) 내보내기/가져오기 JSON 백업

**완료 기준:** 새로고침 후에도 진행 상태 유지.

**구현 메모**

- 상수: `src/progress/constants.ts` — 레슨·챕터 종합 복습 통과 비율 **60%**
- 저장: `src/progress/storage.ts`, 키 `progress_v1` — 레슨 퀴즈(`everPassed` 유지), 퀴즈 없는 레슨 수동 완료, 챕터 종합 복습
- 잠금: 코스 내 순서상 직전 레슨 완료 전까지 다음 레슨 비활성. 종합 복습은 해당 챕터 **모든 레슨 완료** 후
- 동기화: `qa-learn-progress` 커스텀 이벤트 + `storage` 로 여러 탭·목차 동기화 (`useProgressRevision`)
- 백업: 코스 개요 `ProgressBackupPanel` — JSON 내보내기/가져오기/초기화

---

### Phase 4 — Lab 실습 v1

- [x] `/lab` 또는 `/lab/index.html` 진입점, 시나리오 `?s=login-error` 등
- [x] 미니 UI: 로그인 폼, 의도적 오류/성공 분기
- [x] LMS에서 “실습 시작” 링크로 Lab 열기 + 완료 후 돌아오기
- [x] (백엔드 없음) 브라우저 내 **간이 채점:** 특정 입력값·클릭 순서를 정답과 비교하거나, “확인 체크리스트” 제출

**완료 기준:** 한 개 시나리오가 학습 플로우와 연결됨.

**구현 메모**

- 라우트: `/lab`, 쿼리 `s` 또는 `scenario`(예: `login-error`), `returnTo` 내부 경로만 허용 (`src/lab/safeReturn.ts`)
- 시나리오·목록 메타: `src/lab/scenarios.ts`, 로그인 실습 UI: `src/lab/LoginScenarioLoginError.tsx`
- 데모 레슨 `01-02` 본문에서 Lab 링크로 진입, 하단 “학습으로 돌아가기”로 복귀
- 채점: 오류 제출·성공 제출 자동 감지 + 확인 체크 후 `recordLabScenarioComplete` → `progress_v1.labs.login-error`
- 스타일: `src/lab.css`

---

### Phase 5 — 버그 리포트 과제

- [x] 양식 필드: 사전조건, 재현경로, 실제결과, 기대결과, 발생일시
- [x] 검증 규칙: 공백, 최소 길이, 재현 단계 줄 수, 날짜 형식
- [x] 결과: 통과/미통과 + 태그(예: `재현경로_부족`)
- [x] 모범 답안(시연용) 토글

**완료 기준:** 제출 한 번에 규칙 기반 피드백이 나옴.

**구현 메모**

- 라우트: `/practice/bug-report`, 페이지 `BugReportPracticePage`
- 검증: `src/report/validateBugReport.ts` — 사전조건·결과 최소 길이, 재현 경로 줄 수·단계 길이, `datetime-local` 파싱
- 태그 예: `사전조건_부족`, `재현경로_부족`, `재현경로_모호`, `실제결과_부족`, `기대결과_부족`, `발생일시_누락`, `발생일시_형식`
- 통과 시 `recordBugReportDemoComplete` → `progress_v1.bugReportDemo.completedAt`
- 스타일: `src/report.css`, 레슨 `01-03`에서 링크 연결

---

### Phase 6 — 용어·개념 공간

- [x] 용어 JSON 또는 MD 파일 목록(인수테스트, 리그레션, 스모크 …)
- [x] 목록·검색·태그 필터 페이지
- [x] 레슨 본문에서 용어로 앵커 링크

**완료 기준:** 최소 10개 시드 용어가 검색 가능.

**구현 메모**

- 데이터: `content/glossary/terms.json`, 타입 `src/types/glossary.ts`, 카탈로그 `src/content/glossaryCatalog.ts`
- 라우트: `/glossary`, `/glossary/:slug` — `GlossaryPage`, `GlossaryTermPage`; 본문은 `LessonMarkdown` 재사용
- 스타일: `src/glossary.css`; 접근성용 숨김 레이블은 `src/App.css`의 `.sr-only`
- 헤더·홈에서 용어집 진입; 데모 레슨 `01-01`~`01-03` 본문에 `/glossary/...` 내부 링크

---

### Phase 7 — 마무리·운영

- [x] README에 실제 배포 URL·로컬 실행 방법 유지
- [x] `CONTRIBUTING` 또는 README 하위 절에 콘텐츠 추가 방법(레슨 JSON 예시)
- [x] Lighthouse/접근성 한 번 점검

**완료 기준:** 배포 절차와 로컬 실행이 문서에 있고, PR 전 검증(린트·빌드)이 가능합니다.

**구현 메모**

- **배포 URL:** `https://meowdule.github.io/QA/` (저장소명 변경 시 `vite.config.ts`의 `REPO_BASE`와 함께 조정)
- **기여:** 루트 `CONTRIBUTING.md` — 코스 JSON 등록(`catalog.ts`), 레슨·퀴즈·용어집, base 경로 동기화
- **CI:** `.github/workflows/ci.yml` — `push`/`pull_request` 시 `npm ci` → `lint` → `build` (`deploy.yml`과 별도)
- **접근성(수동 점검 권장):** `index.html` `lang="ko"`, `meta name="description"`, 헤더 상단 **본문으로 건너뛰기** 링크(`#main-content`), 헤더 링크 `:focus-visible` 테두리
- **Lighthouse:** Chrome DevTools → Lighthouse(또는 PageSpeed Insights)로 프로덕션 미리보기 `npm run preview` URL, 또는 배포 URL에서 **홈·코스 목록·레슨·용어집·Lab** 등 대표 화면을 선택해 Accessibility·Best Practices를 확인(로컬은 `PORT`/`base` 경로에 맞게 입력)

---

## 6. 다음 액션 (저장소 첫 커밋용)

1. ~~Phase 0: Vite 프로젝트 + Actions 워크플로~~ — 저장소에서 Pages 소스만 **GitHub Actions**로 지정하면 됨
2. ~~`content/courses/demo.json` 더미~~ 및 Phase 1 라우팅 — 완료
3. ~~Phase 6(용어·개념 공간)~~ — 완료
4. ~~Phase 7: CI·문서·접근성~~ — 완료 (`ci.yml`, `CONTRIBUTING.md`, README·건너뛰기 링크 등)

**이후:** 콘텐츠 확장·시나리오 추가는 [CONTRIBUTING.md](CONTRIBUTING.md) 기준으로 진행합니다. 저장소 **Settings → Pages**는 관리자가 1회 확인합니다(Phase 0 체크리스트).

---

## 7. 로컬 실행

```bash
npm install
npm run dev
```

개발 서버는 기본 `http://localhost:5173/` 이며, Vite가 `base` 설정을 반영합니다.

프로덕션 빌드 미리보기:

```bash
npm run build
npm run preview
```

미리보기 URL 예: `http://localhost:4173/QA/` (`vite.config.ts`의 `REPO_BASE`와 동일 경로)

```bash
npm run lint
```

---

## 7.1 GitHub Pages 최초 설정 (저장소 관리자)

1. 저장소 **Settings → Pages**
2. **Build and deployment → Source:** `GitHub Actions`
3. `main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 빌드 후 배포합니다.
4. **Actions** 탭에서 성공 여부를 확인한 뒤, Pages에 표시되는 사이트 URL로 접속합니다.

저장소 Settings는 코드로 커밋할 수 없어 Phase 0 체크리스트의 해당 항목은 수동으로 완료합니다.

---

## 8. 라이선스·비고

필요 시 저장소에 `LICENSE`를 추가합니다. 내부 교육용이라면 접근 제어는 GitHub 팀/비공개 저장소 또는 BaaS 인증으로 별도 논의합니다.
