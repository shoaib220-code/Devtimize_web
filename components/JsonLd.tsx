/**
 * Renders one <script type="application/ld+json"> per schema object.
 * Server component: the markup is present in view-source.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown> | null | undefined> }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean) as Record<string, unknown>[];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Escape "<" so content can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
