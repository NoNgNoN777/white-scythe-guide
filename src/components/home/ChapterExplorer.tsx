import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PACK_CHAPTERS } from '../../data/chapters';
import type { Route } from '../../lib/routes';
import { replaceHash } from '../../lib/useRoute';
import { SelectorTabs } from '../ui/SelectorTabs';

const chapterOf = (route: Route) => (route.page === 'home' ? route.chapter : undefined);
const pick = (id?: string) => PACK_CHAPTERS.find((c) => c.id === id) ?? PACK_CHAPTERS[0];

export function ChapterExplorer({ route }: { route: Route }) {
  const [activeId, setActiveId] = useState(() => pick(chapterOf(route)).id);
  const [seenRoute, setSeenRoute] = useState(route);
  if (route !== seenRoute) {
    setSeenRoute(route);
    if (chapterOf(route)) setActiveId(pick(chapterOf(route)).id);
  }

  const chapter = pick(activeId);

  return (
    <SelectorTabs
      labelTh="เลือกบท"
      items={PACK_CHAPTERS.map((c, index) => ({
        id: c.id,
        titleTh: c.titleTh,
        iconItemId: c.iconItemId,
        number: index + 1,
        noteTh: c.planned ? 'ยังไม่อยู่ในแพ็ก' : undefined,
      }))}
      activeId={chapter.id}
      onSelect={(id) => {
        setActiveId(id);
        replaceHash(`#/chapter/${id}`);
      }}
    >
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-parchment-50">{chapter.titleTh}</h3>
        {chapter.planned && (
          <p className="inline-block rounded-md border border-amber-400/60 px-2 py-0.5 text-sm text-amber-200">
            ม็อดของบทนี้ยังไม่อยู่ในแพ็ก
          </p>
        )}
        <p className="text-base leading-relaxed text-parchment-100">{chapter.introTh}</p>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
          {chapter.tasks.map((task) => (
            <li key={task.to}>
              <a
                href={task.to}
                className="flex h-full min-h-11 items-center justify-between gap-2 rounded-r-md border-l-[3px] border-gold-400 bg-obsidian-900 px-3 py-2 text-base text-parchment-50 transition-colors hover:bg-gold-500/15"
              >
                {task.labelTh}
                <ArrowRight className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SelectorTabs>
  );
}
