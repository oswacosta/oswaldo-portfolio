import type { ReactNode } from 'react';

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-code text-3xl md:text-4xl text-center mb-12">
      <span className="text-accent">&gt; </span>
      <span className="text-primary">{children}</span>
    </h2>
  );
}
