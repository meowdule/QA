export interface GlossaryTerm {
  slug: string;
  title: string;
  tags: string[];
  /** 마크다운 본문 (GFM) */
  body: string;
}

export interface GlossaryFile {
  schemaVersion: number;
  terms: GlossaryTerm[];
}
