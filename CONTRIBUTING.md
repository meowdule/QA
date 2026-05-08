# 기여 안내

**원격 저장소:** [https://github.com/meowdule/QA](https://github.com/meowdule/QA) · 이 프로젝트의 GitHub Pages base 경로는 **`/QA/`** 입니다(`vite.config.ts`의 `REPO_BASE`).

버그 수정·콘텐츠 추가·문서 개선 PR을 환영합니다. 아래는 이 저장소 구조에 맞춘 작업 가이드입니다.

## 시작하기

1. Node **20.12+** (`.nvmrc`와 동일)
2. `npm ci` 후 `npm run dev`로 로컬 확인
3. PR 전에 `npm run lint`와 `npm run build`가 통과하는지 확인

## 저장소 이름·Pages 경로가 바뀔 때

GitHub Pages 프로젝트 사이트 URL은 `https://<owner>.github.io/<repo>/` 형태입니다. 저장소 이름을 바꾸면 다음을 **같은 문자열**로 맞춥니다.

- `vite.config.ts`의 `REPO_BASE` (끝에 `/` 포함)
- 필요 시 `README.md`와 문서에 적어 있는 예시 URL

`src/config.ts`의 `routerBasename()`은 빌드 시 `import.meta.env.BASE_URL`을 사용하므로 `vite.config.ts`만 맞추면 라우터 basename도 일치합니다.

## 코스·레슨 JSON 추가·수정

- **파일 위치:** `content/courses/*.json`
- **스키마:** `src/types/content.ts`의 `CourseFile`, `Course`, `Chapter`, `Lesson` 참고
- **로더:** `src/content/catalog.ts` — 새 JSON 파일을 `import`한 뒤 `courses` 배열에 `xxxFile.course`를 추가합니다. 현재는 `demo.json`만 등록되어 있습니다.

최소 레슨 객체 예시:

```json
{
  "id": "01-04",
  "code": "01-04",
  "title": "새 레슨 제목",
  "body": "## 개요\\n\\n마크다운 본문입니다. [내부 링크](/glossary/smoke-testing)",
  "quizRef": "quiz-demo-01-04"
}
```

- `body`: GFM 마크다운. 내부 경로는 `/`로 시작하면 앱 내 `Link`로 렌더됩니다(`LessonMarkdown`).
- `quizRef`: 해당 레슨 하단 복습 퀴즈 ID. 퀴즈가 없으면 `null`.

## 퀴즈 JSON

- **레슨 복습:** `content/quizzes/lesson-quizzes.json` — `src/content/quizzesCatalog.ts`에서 `quizRef`로 조회
- **챕터 종합 복습:** `content/quizzes/chapter-reviews.json`

필드 구조는 기존 데모 항목을 복사해 ID와 문항만 바꾸는 것이 가장 안전합니다.

## 용어집

- **파일:** `content/glossary/terms.json`
- **타입:** `src/types/glossary.ts`
- 항목에 `slug`, `title`, `tags`, `body`(마크다운)를 추가하고, 레슨 본문에서 `/glossary/<slug>`로 링크할 수 있습니다.

## 배포

`main`(또는 `master`) 푸시 시 `.github/workflows/deploy.yml`이 빌드 후 GitHub Pages에 배포합니다. 저장소 **Settings → Pages**에서 소스가 **GitHub Actions**인지 확인해야 합니다.

---

질문이 있으면 이슈로 남겨 주세요.
