import type { GlossaryFile, GlossaryTerm } from '../types/glossary.ts';
import glossaryRaw from '../../content/glossary/terms.json';

const file = glossaryRaw as GlossaryFile;

export function listTerms(): GlossaryTerm[] {
  return [...file.terms];
}

export function getTermBySlug(slug: string): GlossaryTerm | undefined {
  return file.terms.find((t) => t.slug === slug);
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  for (const t of file.terms) {
    for (const tag of t.tags) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b, 'ko'));
}

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

export function filterTerms(query: string, tag: string | null): GlossaryTerm[] {
  const q = normalize(query);
  return file.terms.filter((t) => {
    if (tag && tag !== 'all' && !t.tags.includes(tag)) return false;
    if (!q) return true;
    if (normalize(t.title).includes(q)) return true;
    if (normalize(t.slug).includes(q.replace(/\s+/g, '-'))) return true;
    if (normalize(t.body).includes(q)) return true;
    return t.tags.some((x) => normalize(x).includes(q));
  });
}
