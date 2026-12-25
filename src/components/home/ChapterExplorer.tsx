import { useState } from 'react';
import { PACK_CHAPTERS } from '../../data/chapters';
import type { Route } from '../../lib/routes';
import { replaceHash } from '../../lib/useRoute';
import { PixelIcon } from '../icons/PixelIcon';
import { SelectorTabs } from '../ui/SelectorTabs';

const chapterOf = (route: Route) => (route.page === 'home' ? route.chapter : undefined);
/** ช่อง 0 คือการติดตั้ง หน้าเว็บจึงเปิดที่บทแรกของการเล่นแทน */
const pick = (id?: string) => PACK_CHAPTERS.find((c) => c.id === id) ?? PACK_CHAPTERS[1];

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
        number: index || undefined,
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
        {chapter.howTo && (
          <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {chapter.howTo.map((guide) => (
              <div key={guide.titleTh}>
                <h4 className="head text-xl text-white">{guide.titleTh}</h4>
                <ol className="mt-2 list-decimal space-y-2 pl-6 text-base leading-relaxed text-parchment-100 marker:font-bold marker:text-gold-200">
                  {guide.stepsTh.map((step) => (
                    <li key={step} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
        {chapter.notesTh && (
          <div className="mt-7 border-t-2 border-obsidian-700 pt-5">
            <h4 className="head text-xl text-white">ข้อควรรู้</h4>
            <ul className="mt-2 list-[square] space-y-2 pl-5 text-base leading-relaxed text-parchment-100 marker:text-parchment-400">
              {chapter.notesTh.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        )}
        {chapter.tasks.length > 0 && (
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
        )}
      </div>
    </SelectorTabs>
  );
}
