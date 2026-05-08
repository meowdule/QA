import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  filterTerms,
  getAllTags,
} from '../content/glossaryCatalog.ts';

function buildGlossaryHref(opts: { q?: string; tag?: string }): string {
  const p = new URLSearchParams();
  if (opts.q?.trim()) p.set('q', opts.q.trim());
  if (opts.tag && opts.tag !== 'all') p.set('tag', opts.tag);
  const s = p.toString();
  return s ? `/glossary?${s}` : '/glossary';
}

export function GlossaryPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const tag = params.get('tag') ?? 'all';

  const [draftQ, setDraftQ] = useState(q);
  useEffect(() => setDraftQ(q), [q]);

  const tags = getAllTags();
  const items = filterTerms(q, tag === 'all' ? null : tag);

  function applySearch(nextDraft?: string) {
    const text = (nextDraft ?? draftQ).trim();
    const p = new URLSearchParams(params);
    if (text) p.set('q', text);
    else p.delete('q');
    setParams(p, { replace: true });
  }

  return (
    <div className="glossary-page">
      <nav className="breadcrumb" aria-label="경로">
        <Link to="/">홈</Link>
        <span aria-hidden="true"> / </span>
        <span>용어·개념</span>
      </nav>

      <h1 className="glossary-title">용어·개념</h1>
      <p className="lead">
        검색어와 태그로 필터할 수 있습니다. 레슨 본문에서도 각 용어 상세로
        연결됩니다.
      </p>

      <div className="glossary-search" role="search">
        <label className="glossary-search-label">
          <span className="sr-only">검색</span>
          <input
            type="search"
            className="glossary-search-input"
            placeholder="제목·본문·태그 검색"
            value={draftQ}
            onChange={(e) => setDraftQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                applySearch(e.currentTarget.value);
              }
            }}
          />
        </label>
        <button
          type="button"
          className="quiz-submit glossary-search-btn"
          onClick={() => applySearch()}
        >
          검색
        </button>
      </div>

      <div className="glossary-tags" role="navigation" aria-label="태그 필터">
        <span className="glossary-tags-label">태그:</span>
        <Link
          className={`glossary-tag ${tag === 'all' ? 'glossary-tag--active' : ''}`}
          to={buildGlossaryHref({ q, tag: 'all' })}
        >
          전체
        </Link>
        {tags.map((t) => (
          <Link
            key={t}
            className={`glossary-tag ${tag === t ? 'glossary-tag--active' : ''}`}
            to={buildGlossaryHref({ q, tag: t })}
          >
            {t}
          </Link>
        ))}
      </div>

      <p className="glossary-count" role="status">
        {items.length}개 항목
      </p>

      <ul className="glossary-list">
        {items.map((term) => (
          <li key={term.slug} className="glossary-card">
            <Link className="glossary-card-link" to={`/glossary/${term.slug}`}>
              <span className="glossary-card-title">{term.title}</span>
              <span className="glossary-card-meta">{term.slug}</span>
              <span className="glossary-card-tags">
                {term.tags.map((tg) => (
                  <span key={tg} className="glossary-chip">
                    {tg}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {items.length === 0 ? (
        <p className="glossary-empty">조건에 맞는 용어가 없습니다.</p>
      ) : null}
    </div>
  );
}
