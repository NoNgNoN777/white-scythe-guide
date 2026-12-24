import { getItem } from '../../data/items';
import { itemHref } from '../../lib/relations';
import type { ItemGuide } from '../../types/guide';
import { ItemSlot } from './ItemSlot';

export function ItemCard({ guide }: { guide: ItemGuide }) {
  return (
    <a
      href={itemHref(guide.itemId)}
      className="flex min-w-0 items-center gap-3 rounded-lg border border-obsidian-700 bg-obsidian-950 p-2.5 transition-colors hover:border-gold-400"
    >
      <ItemSlot itemId={guide.itemId} />
      <span className="min-w-0">
        <span className="block text-[15px] leading-snug font-semibold text-parchment-50">
          {getItem(guide.itemId).nameTh}
        </span>
        <span className="block text-sm leading-snug text-parchment-300">{guide.whatTh}</span>
      </span>
    </a>
  );
}
