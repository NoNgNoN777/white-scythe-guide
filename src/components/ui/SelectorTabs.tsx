import { useId, useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { ItemSlot } from './ItemSlot';

export interface SelectorItem {
  id: string;
  titleTh: string;
  iconItemId: string;
  noteTh?: string;
  number?: number;
}

interface SelectorTabsProps {
  labelTh: string;
  items: SelectorItem[];
  activeId: string;
  onSelect: (id: string) => void;
  children: ReactNode;
}

/** แถวการ์ดให้เลือก แล้วเนื้อหาเปลี่ยนในแผงด้านล่าง */
export function SelectorTabs({ labelTh, items, activeId, onSelect, children }: SelectorTabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  // เลื่อนเฉพาะแถบ (จอเล็ก) ให้เห็นการ์ดที่เลือก ไม่ใช้ scrollIntoView เพราะจะดึงทั้งหน้า
  useLayoutEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && tab) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
  }, [activeId]);

  const move = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = items.findIndex((item) => item.id === activeId);
    const next = items[(index + step + items.length) % items.length];
    onSelect(next.id);
    listRef.current?.querySelector<HTMLElement>(`[data-id="${next.id}"]`)?.focus({ preventScroll: true });
  };

  return (
    <div className="min-w-0">
      <div
        ref={listRef}
        role="tablist"
        aria-label={labelTh}
        onKeyDown={move}
        style={{ '--cols': Math.min(items.length, 6) } as CSSProperties}
        className="relative flex gap-2 overflow-x-auto p-0.5 pb-2 lg:grid lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:overflow-visible lg:pb-0.5"
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              data-id={item.id}
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => onSelect(item.id)}
              className={`flex w-30 shrink-0 cursor-pointer flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-center transition-colors lg:w-auto ${
                active
                  ? 'border-gold-400 bg-gold-500/15'
                  : 'border-obsidian-700 bg-obsidian-950 hover:border-gold-500/60'
              }`}
            >
              {item.number !== undefined && (
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/20 font-mono text-sm font-bold text-emerald-300">
                  {item.number}
                </span>
              )}
              <ItemSlot itemId={item.iconItemId} size={44} />
              <span className="text-sm leading-snug font-semibold text-parchment-50">{item.titleTh}</span>
              {item.noteTh && <span className="text-xs text-parchment-300">{item.noteTh}</span>}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeId}`}
        className="mt-2 min-w-0 rounded-lg border border-obsidian-700 bg-obsidian-950 p-4 sm:p-5"
      >
        {children}
      </div>
    </div>
  );
}
