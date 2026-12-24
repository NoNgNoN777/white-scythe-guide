import { getItem } from '../../data/items';
import { ItemIcon } from '../icons/ItemIcon';

/** ไอคอนในช่องแบบในเกม ใช้ประกอบกับชื่อที่เขียนไว้ข้างๆ จึงไม่ให้โปรแกรมอ่านจออ่านซ้ำ */
export function ItemSlot({ itemId, size = 48 }: { itemId: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="mc-slot flex shrink-0 items-center justify-center rounded-md"
      style={{ width: size, height: size }}
    >
      <ItemIcon item={getItem(itemId)} size={Math.round(size * 0.7)} />
    </span>
  );
}
