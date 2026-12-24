import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { ModSection } from '../../lib/routes';

export interface ContentsEntry {
  id: ModSection;
  titleTh: string;
  count?: number;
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

  // ลิงก์เดิมซ้ำไม่ทำให้ที่อยู่เปลี่ยน จึงต้องเลื่อนเอง
  const jump = (event: MouseEvent, id: string) => {
    if (window.location.hash !== `#/mod/${slug}/${id}`) return;
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView();
  };

  return (
    <nav
      aria-label="ในหน้านี้"
      className="sticky top-16 z-30 order-first min-w-0 border-b border-obsidian-700 bg-obsidian-950 py-2 lg:top-20 lg:order-last lg:w-56 lg:shrink-0 lg:self-start lg:rounded-[10px] lg:border lg:bg-obsidian-900 lg:p-3"
    >
      <p className="mb-1 hidden px-2 text-sm font-semibold text-parchment-300 lg:block">ในหน้านี้</p>
      <ul ref={listRef} className="relative flex gap-1.5 overflow-x-auto lg:flex-col lg:gap-0.5">
        {entries.map((entry) => {
          const current = entry.id === active;
          return (
            <li key={entry.id} className="shrink-0">
              <a
                href={`#/mod/${slug}/${entry.id}`}
                onClick={(event) => jump(event, entry.id)}
                aria-current={current ? 'location' : undefined}
                className={`flex min-h-10 items-center justify-between gap-2 rounded-md border px-3 text-[15px] whitespace-nowrap lg:border-transparent lg:px-2 ${
                  current
                    ? 'border-gold-400/60 bg-gold-500/15 text-gold-200'
                    : 'border-obsidian-700 text-parchment-200 hover:text-gold-200'
                }`}
              >
                {entry.titleTh}
                {entry.count !== undefined && <span className="text-sm text-parchment-300">{entry.count}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
