import { useId, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { getItem } from '../../data/items';
import { ItemIcon } from '../icons/ItemIcon';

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

/** โหนดต่อเส้นแบบหน้าต่างความก้าวหน้าในเกม กดแล้วเนื้อหาเปลี่ยนในแผงด้านล่าง */
export function SelectorTabs({ labelTh, items, activeId, onSelect, children }: SelectorTabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  // เลื่อนเฉพาะแถบ (จอเล็ก) ให้เห็นโหนดที่เลือก ไม่ใช้ scrollIntoView เพราะจะดึงทั้งหน้า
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
      <div className="mc-window px-2.5 pt-1.5 pb-2.5 sm:px-3 sm:pb-3">
        <p className="mb-1.5 text-sm font-semibold">{labelTh}</p>
        <div ref={listRef} role="tablist" aria-label={labelTh} onKeyDown={move} className="adv-canvas">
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
                className="adv-node"
              >
                <span className="adv-frame">
                  <span aria-hidden="true">
                    <ItemIcon item={getItem(item.iconItemId)} size={34} />
                  </span>
                  {item.number !== undefined && <span className="adv-count">{item.number}</span>}
                </span>
                <span className="adv-name">
                  {item.titleTh}
                  {item.noteTh && <span className="block text-xs font-normal text-parchment-200">{item.noteTh}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeId}`}
        className="mt-3 min-w-0"
      >
        {children}
      </div>
    </div>
  );
}
