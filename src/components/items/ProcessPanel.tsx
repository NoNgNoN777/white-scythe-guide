import { getItem } from '../../data/items';
import type { ProcessRecipe } from '../../types/guide';
import { ItemIcon } from '../icons/ItemIcon';
import { DashArrow } from './DashArrow';

function Ingredient({ itemId, count }: { itemId: string; count: number }) {
  const item = getItem(itemId);
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span aria-hidden="true" className="mc-slot flex h-18 w-18 items-center justify-center rounded-sm">
        <ItemIcon item={item} size={48} />
      </span>
      <span className="max-w-36 rounded bg-[#161410]/85 px-2 py-0.5 text-center text-sm text-parchment-50">
        {item.nameTh} ×{count}
      </span>
    </div>
  );
}

const Joiner = ({ children }: { children: string }) => (
  <span className="rounded bg-[#161410]/85 px-2 py-0.5 text-sm font-semibold text-gold-200">{children}</span>
);

/** วิธีทำด้วยเครื่อง: ของที่ใส่ → เครื่อง → ผลลัพธ์ */
export function ProcessPanel({ process }: { process: ProcessRecipe }) {
  const [main, ...rest] = process.inputs;

  return (
    <div className="space-y-2">
      <div className="stone-brick-frame flex flex-col items-center justify-center gap-3 rounded-md p-5 sm:flex-row sm:flex-wrap">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Ingredient {...main} />
          {process.altInputIds?.map((itemId) => (
            <div key={itemId} className="flex items-center gap-3">
              <Joiner>หรือ</Joiner>
              <Ingredient itemId={itemId} count={main.count} />
            </div>
          ))}
          {rest.map((input) => (
            <div key={input.itemId} className="flex items-center gap-3">
              <Joiner>+</Joiner>
              <Ingredient {...input} />
            </div>
          ))}
        </div>

        <DashArrow />

        <div className="flex flex-col items-center gap-1.5">
          {process.stationItemId && (
            <span aria-hidden="true" className="mc-slot flex h-18 w-18 items-center justify-center rounded-sm">
              <ItemIcon item={getItem(process.stationItemId)} size={52} />
            </span>
          )}
          <span className="max-w-48 rounded bg-[#161410]/85 px-2 py-0.5 text-center text-sm text-parchment-50">
            {process.stationTh}
          </span>
        </div>

        <DashArrow />

        <Ingredient itemId={process.result.itemId} count={process.result.count ?? 1} />
      </div>
      {process.noteTh && <p className="text-sm leading-relaxed text-parchment-300">{process.noteTh}</p>}
    </div>
  );
}
