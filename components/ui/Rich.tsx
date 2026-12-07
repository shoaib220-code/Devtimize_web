import Link from 'next/link';
import type { ReactNode } from 'react';

/** Renders the lightweight markup used in the content files: [label](/path) links and **bold**. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      out.push(
        href.startsWith('/') ? (
          <Link key={k++} href={href} className="font-medium text-signal-deep underline underline-offset-4 hover:text-signal">{m[1]}</Link>
        ) : (
          <a key={k++} href={href} className="font-medium text-signal-deep underline underline-offset-4 hover:text-signal">{m[1]}</a>
        ),
      );
    } else out.push(<strong key={k++} className="font-semibold text-ink">{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export interface Section {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  table?: { headers: string[]; rows: string[][] };
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-16">
      {sections.map((s) => (
        <section key={s.heading} id={s.id}>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{s.heading}</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
            {s.paragraphs?.map((p, i) => <p key={i}><Rich text={p} /></p>)}
          </div>
          {s.bullets && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 rounded-2xl border border-line bg-card p-4 text-muted"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-signal" /><span><Rich text={b} /></span></li>
              ))}
            </ul>
          )}
          {s.steps && (
            <ol className="mt-6 space-y-4">
              {s.steps.map((st, i) => (
                <li key={i} className="flex gap-5 rounded-2xl border border-line bg-card p-5">
                  <span className="font-display text-4xl font-bold text-signal">{i + 1}</span>
                  <div><p className="font-display text-xl font-semibold">{st.title}</p><p className="mt-1 text-muted"><Rich text={st.text} /></p></div>
                </li>
              ))}
            </ol>
          )}
          {s.table && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-ink text-paper"><tr>{s.table.headers.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-line bg-card">
                  {s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="px-4 py-3 text-muted"><Rich text={c} /></td>)}</tr>)}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
