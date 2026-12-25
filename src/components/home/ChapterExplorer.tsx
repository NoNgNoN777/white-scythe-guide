import { useState } from 'react';
import { PACK_CHAPTERS } from '../../data/chapters';
import type { Route } from '../../lib/routes';
import { replaceHash } from '../../lib/useRoute';
import { PixelIcon } from '../icons/PixelIcon';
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
      <div className="adv-banner flex-wrap">
        <h3 className="head text-2xl">{chapter.titleTh}</h3>
        {chapter.planned && <p className="text-sm text-gold-200">ม็อดของบทนี้ยังไม่อยู่ในแพ็ก</p>}
      </div>
      <div className="border-2 border-t-0 border-black bg-obsidian-850 p-4 sm:p-6">
        <p className="max-w-3xl text-[17px] leading-relaxed text-parchment-50">{chapter.introTh}</p>
        <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {chapter.tasks.map((task) => (
            <li key={task.to}>
              <a href={task.to} className="mc-btn w-full">
                {task.labelTh}
                <PixelIcon name="right" size={14} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SelectorTabs>
  );
}
