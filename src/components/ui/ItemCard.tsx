import { getItem } from '../../data/items';
import { itemHref } from '../../lib/relations';
import type { ItemGuide } from '../../types/guide';
import { ItemSlot } from './ItemSlot';

export function ItemCard({ guide }: { guide: ItemGuide }) {
  return (
    <a href={itemHref(guide.itemId)} className="group flex min-w-0 items-start gap-3 py-1.5">
      <span className="relative flex">
        <ItemSlot itemId={guide.itemId} />
        {/* ช่องสว่างขึ้นตอนชี้ เหมือนช่องเก็บของในเกม */}
        <span className="absolute inset-0.5 hidden bg-white/45 group-hover:block" />
      </span>
      <span className="min-w-0">
        <span className="block text-base leading-snug font-bold text-white group-hover:text-gold-200">
          {getItem(guide.itemId).nameTh}
        </span>
        <span className="block text-sm leading-normal text-parchment-200">{guide.whatTh}</span>
      </span>
    </a>
  );
}
