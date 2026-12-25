import { useEffect, useRef, useState } from 'react';
import { scrollIfSameHash } from '../../lib/jump';
import type { ModSection } from '../../lib/routes';

export interface ContentsEntry {
  id: ModSection;
  titleTh: string;
}

/** สารบัญของหน้า จอกว้างอยู่ด้านขวา จอเล็กเป็นแถบเลื่อนใต้หัวเว็บ */
export function PageContents({ slug, entries }: { slug: string; entries: ContentsEntry[] }) {
  const [active, setActive] = useState<string>(entries[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);
  const ids = entries.map((e) => e.id).join(' ');

  useEffect(() => {
    const visible = new Set<string>();
    const order = ids.split(' ');
    const observer = new IntersectionObserver(
      (changes) => {
        for (const change of changes) {
          if (change.isIntersecting) visible.add(change.target.id);
          else visible.delete(change.target.id);
        }
        const first = order.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: '-140px 0px -55% 0px' }
    );
    for (const id of order) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && link) list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [active]);

  return (
    <nav
      aria-label="ในหน้านี้"
      className="sticky top-14 z-30 order-first -mx-4 min-w-0 border-b-2 border-black bg-obsidian-900 px-4 sm:-mx-6 sm:px-6 lg:top-20 lg:order-last lg:mx-0 lg:w-52 lg:shrink-0 lg:self-start lg:border-0 lg:bg-transparent lg:p-0"
    >
      <p className="mb-1 hidden text-sm text-parchment-300 lg:block">ในหน้านี้</p>
      <ul ref={listRef} className="relative flex gap-4 overflow-x-auto lg:flex-col lg:gap-0 lg:overflow-visible">
        {entries.map((entry) => {
          const current = entry.id === active;
          return (
            <li key={entry.id} className="shrink-0">
              <a
                href={`#/mod/${slug}/${entry.id}`}
                onClick={(event) => scrollIfSameHash(event, entry.id)}
                aria-current={current ? 'location' : undefined}
                className={`flex min-h-10 items-center gap-1.5 text-[15px] whitespace-nowrap ${
                  current ? 'font-bold text-gold-200' : 'text-parchment-200 hover:text-gold-200'
                }`}
              >
                {/* ข้อที่กำลังอ่านมีเครื่องหมาย > < เหมือนปุ่มที่กำลังตั้งค่าในเกม */}
                {current && <span aria-hidden="true">&gt;</span>}
                {entry.titleTh}
                {current && <span aria-hidden="true">&lt;</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
