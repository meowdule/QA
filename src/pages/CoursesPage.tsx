import { Link } from 'react-router-dom';
import { listCourses } from '../content/catalog.ts';

export function CoursesPage() {
  const courses = listCourses();

  return (
    <div className="courses-layout">
      <h1>코스</h1>
      <p className="lead">학습할 코스를 선택하고 챕터 단위로 진행하세요.</p>
      <ul className="course-list">
        {courses.map((course) => (
          <li key={course.id} className="course-card">
            <Link to={`/courses/${course.id}`} className="course-card-link">
              <span className="course-card-title">{course.title}</span>
              <span className="course-meta">
                Lv.{course.level} · 레슨{' '}
                {course.chapters.reduce((n, ch) => n + ch.lessons.length, 0)}개
              </span>
              <span className="course-card-desc">{course.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
