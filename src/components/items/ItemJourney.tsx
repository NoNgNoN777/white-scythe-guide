import { useState } from 'react';
import { getItem } from '../../data/items';
import { getInputs, getUses, itemHref, type ItemPage } from '../../lib/relations';
import { ItemIcon } from '../icons/ItemIcon';
import { ItemSlot } from '../ui/ItemSlot';
import { Section } from '../ui/Section';
import { DashArrow } from './DashArrow';

const FIRST_USES = 6;

/** ชิ้นที่อยู่ในแผนผัง ลิงก์ได้เฉพาะของที่มีหน้า และไม่ลิงก์หาตัวเอง */
function Node({ itemId, currentId, label }: { itemId: string; currentId: string; label: string }) {
  const href = itemId === currentId ? undefined : itemHref(itemId);
  const content = (
    <>
      <ItemSlot itemId={itemId} size={40} />
      <span className="min-w-0 text-base leading-snug">{label}</span>
    </>
  );
  const box = 'flex min-h-11 items-center gap-3';

  return href ? (
    <a href={href} className={`${box} text-white underline decoration-parchment-400 underline-offset-4 hover:text-gold-200 hover:decoration-current`}>
      {content}
    </a>
  ) : (
    <div className={box}>{content}</div>
  );
}

function ColumnTitle({ children }: { children: string }) {
  return <h3 className="text-sm text-parchment-300">{children}</h3>;
}

export function ItemJourney({ page }: { page: ItemPage }) {
  const [showAll, setShowAll] = useState(false);
  const { itemId, obtain } = page.guide;
  const inputs = getInputs(page);
  const uses = getUses(itemId);
  const otherSources = obtain.filter((o) => o.method !== 'craft' && o.method !== 'process');
  const sources = inputs.length > 0 ? otherSources : obtain;
  const item = getItem(itemId);

  return (
    <Section
      titleTh={uses.length > 0 ? 'ชิ้นนี้มาจากไหน เอาไปทำอะไร' : 'ชิ้นนี้ได้มาจากไหน'}
      leadTh="ชิ้นที่ขีดเส้นใต้กดเปิดดูต่อได้"
    >
      <div
        className={`grid items-center gap-2 sm:justify-start sm:gap-x-7 ${
          uses.length > 0
            ? 'sm:grid-cols-[minmax(0,auto)_auto_auto_auto_minmax(0,auto)]'
            : 'sm:grid-cols-[minmax(0,auto)_auto_auto]'
        }`}
      >
        <div className="grid min-w-0 gap-2">
          {inputs.length > 0 && (
            <>
              <ColumnTitle>ทำจาก</ColumnTitle>
              {inputs.map((input) => (
                <Node
                  key={input.itemId}
                  itemId={input.itemId}
                  currentId={itemId}
                  label={`${input.isAlternative ? 'หรือ ' : ''}${getItem(input.itemId).nameTh} ×${input.count}`}
                />
              ))}
            </>
          )}
          {sources.length > 0 && (
            <>
              <ColumnTitle>{inputs.length > 0 ? 'หรือได้มาจาก' : 'ได้มาจาก'}</ColumnTitle>
              {sources.map((source) => (
                <p
                  key={source.textTh}
                  className="text-base leading-relaxed text-parchment-50"
                >
                  {source.textTh}
                </p>
              ))}
            </>
          )}
        </div>

        <DashArrow />

        <div className="flex flex-col items-center gap-2 text-center sm:max-w-44">
          <span aria-hidden="true" className="mc-slot-result flex h-24 w-24 items-center justify-center">
            <ItemIcon item={item} size={64} />
          </span>
          <span className="text-base font-bold text-white">{item.nameTh}</span>
        </div>

        {uses.length > 0 && (
          <>
            <DashArrow />
            <div className="grid min-w-0 gap-2">
              <ColumnTitle>{`เอาไปทำ (${uses.length})`}</ColumnTitle>
              {(showAll ? uses : uses.slice(0, FIRST_USES)).map((useId) => (
                <Node key={useId} itemId={useId} currentId={itemId} label={getItem(useId).nameTh} />
              ))}
              {!showAll && uses.length > FIRST_USES && (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="mc-btn min-h-10 text-[15px]"
                >
                  ดูอีก {uses.length - FIRST_USES} ชิ้น
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
