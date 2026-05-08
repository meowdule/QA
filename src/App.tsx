import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout.tsx';
import './App.css';
import './glossary.css';
import './lab.css';
import './report.css';
import { AboutPage } from './pages/AboutPage.tsx';
import { BugReportPracticePage } from './pages/BugReportPracticePage.tsx';
import { ChapterPage } from './pages/ChapterPage.tsx';
import { ChapterReviewPage } from './pages/ChapterReviewPage.tsx';
import { CourseLayout } from './pages/CourseLayout.tsx';
import { CourseOverviewPage } from './pages/CourseOverviewPage.tsx';
import { CoursesPage } from './pages/CoursesPage.tsx';
import { GlossaryPage } from './pages/GlossaryPage.tsx';
import { GlossaryTermPage } from './pages/GlossaryTermPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LabPage } from './pages/LabPage.tsx';
import { LessonPage } from './pages/LessonPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="lab" element={<LabPage />} />
        <Route path="glossary" element={<GlossaryPage />} />
        <Route path="glossary/:slug" element={<GlossaryTermPage />} />
        <Route
          path="practice/bug-report"
          element={<BugReportPracticePage />}
        />
        <Route path="courses/:courseId" element={<CourseLayout />}>
          <Route index element={<CourseOverviewPage />} />
          <Route
            path="chapters/:chapterId/review"
            element={<ChapterReviewPage />}
          />
          <Route path="chapters/:chapterId" element={<ChapterPage />} />
          <Route path="lessons/:lessonId" element={<LessonPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
