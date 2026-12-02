import type { ReactNode } from 'react';

/** A titled block of prose used by the long-form content pages. */
export function ProseSection({
  id,
  heading,
  children,
  className = '',
}: {
  id?: string;
  heading: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`max-w-4xl mx-auto px-4 sm:px-6 md:px-12 ${className}`}>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-6">{heading}</h2>
      <div className="space-y-4 text-text-secondary leading-relaxed [&_a]:text-acid-cyan [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_strong]:text-text-primary [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-text-primary [&_h3]:mt-6">
        {children}
      </div>
    </section>
  );
}
