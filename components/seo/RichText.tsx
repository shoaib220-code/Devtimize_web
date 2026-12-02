import Link from 'next/link';
import type { ReactNode } from 'react';

const TOKEN_RE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/**
 * Tiny inline renderer for data-file copy:
 *   [label](/path)  -> next/link anchor (descriptive internal links)
 *   **bold**        -> <strong>
 */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(
        <strong key={`b${m.index}`} className="text-text-primary font-semibold">
          {m[1]}
        </strong>,
      );
    } else {
      out.push(
        <Link key={`l${m.index}`} href={m[3]} className="text-acid-cyan hover:underline">
          {m[2]}
        </Link>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
