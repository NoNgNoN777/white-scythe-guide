import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  titleTh: string;
  count?: number;
  unitTh?: string;
  leadTh?: string;
  children: ReactNode;
}

export function Section({ id, titleTh, count, unitTh, leadTh, children }: SectionProps) {
  return (
    <section id={id} className="min-w-0 scroll-mt-20">
      <h2 className="head text-[1.9rem] leading-tight text-white sm:text-4xl">
        {titleTh}
        {count !== undefined && (
          <span className="ml-3 font-sans text-base font-normal text-parchment-300 [text-shadow:none]">
            {count} {unitTh}
          </span>
        )}
      </h2>
      {leadTh && <p className="mt-2 max-w-3xl text-base leading-relaxed text-parchment-200">{leadTh}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
