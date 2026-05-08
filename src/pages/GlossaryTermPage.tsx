import { Link, Navigate, useParams } from 'react-router-dom';
import { LessonMarkdown } from '../components/LessonMarkdown.tsx';
import { getTermBySlug } from '../content/glossaryCatalog.ts';

export function GlossaryTermPage() {
  const { slug } = useParams<{ slug: string }>();
  const term = slug ? getTermBySlug(slug) : undefined;

  if (!slug || !term) {
    return <Navigate to="/glossary" replace />;
  }

  return (
    <article className="glossary-term-page" id={`term-${term.slug}`}>
      <nav className="breadcrumb" aria-label="경로">
        <Link to="/">홈</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/glossary">용어·개념</Link>
        <span aria-hidden="true"> / </span>
        <span>{term.title}</span>
      </nav>

      <header className="glossary-term-head">
        <h1 className="glossary-term-title">{term.title}</h1>
        <p className="glossary-term-slug">
          <code>{term.slug}</code>
        </p>
        <div className="glossary-term-tags" aria-label="태그">
          {term.tags.map((tg) => (
            <Link
              key={tg}
              className="glossary-chip glossary-chip--link"
              to={`/glossary?tag=${encodeURIComponent(tg)}`}
            >
              {tg}
            </Link>
          ))}
        </div>
      </header>

      <LessonMarkdown markdown={term.body} />

      <p className="lab-return">
        <Link className="chapter-review-link" to="/glossary">
          ← 용어 목록
        </Link>
      </p>
    </article>
  );
}
