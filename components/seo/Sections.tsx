import type { ContentSection, ContentTable } from '@/lib/content-types';
import { RichText } from '@/components/seo/RichText';

export const DataTable = ({ table }: { table: ContentTable }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse min-w-[600px]">
      <thead>
        <tr>
          {table.headers.map((h, i) => (
            <th
              key={i}
              className={`text-left p-4 border border-bg-stroke font-display text-sm ${i === 0 ? 'bg-bg-base text-text-muted' : 'bg-bg-surface text-acid-cyan'}`}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td
                key={j}
                className={`p-4 border border-bg-stroke text-sm ${j === 0 ? 'font-bold text-text-primary' : 'text-text-secondary'}`}
              >
                <RichText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Renders one ContentSection (heading + paragraphs + bullets + numbered steps + table). */
export const Section = ({ section, className = 'mb-16 max-w-4xl' }: { section: ContentSection; className?: string }) => (
  <section id={section.id} className={className}>
    <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-6">{section.heading}</h2>
    <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
      {section.paragraphs?.map((p, i) => (
        <p key={i}>
          <RichText text={p} />
        </p>
      ))}
      {section.bullets && (
        <ul className="list-disc pl-6 space-y-2">
          {section.bullets.map((b, i) => (
            <li key={i}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}
      {section.steps && (
        <ol className="space-y-4 mt-2">
          {section.steps.map((s, i) => (
            <li key={i} className="flex gap-4 p-5 bg-bg-surface border border-bg-stroke rounded-2xl">
              <span className="font-mono text-acid-cyan text-sm pt-1">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display font-bold text-text-primary text-lg mb-1">{s.title}</h3>
                <p className="text-base">
                  <RichText text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {section.table && <DataTable table={section.table} />}
    </div>
  </section>
);
