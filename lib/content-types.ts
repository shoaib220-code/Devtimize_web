/** Shared shapes for long-form page content defined in data files. */

export interface ContentTable {
  headers: string[];
  rows: string[][];
}

/**
 * A block of long-form content. Text fields support inline markup:
 * [label](/path) for internal links and **bold**.
 */
export interface ContentSection {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  table?: ContentTable;
}

export interface ContentFaq {
  q: string;
  a: string;
}
