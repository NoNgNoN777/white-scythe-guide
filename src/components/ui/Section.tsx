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
    <section
      id={id}
      className="min-w-0 scroll-mt-20 rounded-[10px] border border-obsidian-700 bg-obsidian-900 p-4 sm:p-6"
    >
      <h2 className="flex flex-wrap items-baseline gap-x-2 border-b-2 border-gold-500/70 pb-2.5 text-[22px] leading-snug font-bold text-parchment-50">
        {titleTh}
        {count !== undefined && (
          <span className="text-base font-medium text-parchment-300">
            ({count}
            {unitTh ? ` ${unitTh}` : ''})
          </span>
        )}
      </h2>
      {leadTh && <p className="mt-2 text-sm leading-relaxed text-parchment-300">{leadTh}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
