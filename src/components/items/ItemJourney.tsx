import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { getItem } from '../../data/items';
import { getInputs, getUses, itemHref, type ItemPage } from '../../lib/relations';
import { ItemIcon } from '../icons/ItemIcon';
import { Section } from '../ui/Section';
import { DashArrow } from './DashArrow';

const FIRST_USES = 6;

/** ชิ้นที่อยู่ในแผนผัง ลิงก์ได้เฉพาะของที่มีหน้า และไม่ลิงก์หาตัวเอง */
function Node({ itemId, currentId, label }: { itemId: string; currentId: string; label: string }) {
  const href = itemId === currentId ? undefined : itemHref(itemId);
  const content = (
    <>
      <span aria-hidden="true" className="flex shrink-0">
        <ItemIcon item={getItem(itemId)} size={30} />
      </span>
      <span className="min-w-0 text-[15px] leading-snug text-parchment-50">{label}</span>
    </>
  );
  const box = 'flex min-h-11 items-center gap-2.5 rounded-lg border border-obsidian-700 bg-obsidian-950 px-2.5 py-1.5';

  return href ? (
    <a href={href} className={`${box} transition-colors hover:border-gold-400`}>
      {content}
      <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
    </a>
  ) : (
    <div className={box}>{content}</div>
  );
}

function ColumnTitle({ children }: { children: string }) {
  return <h3 className="text-sm font-semibold text-parchment-300">{children}</h3>;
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
      leadTh="ชิ้นที่มีลูกศร › กดเปิดดูต่อได้"
    >
      <div
        className={`grid items-center gap-2 ${
          uses.length > 0
            ? 'sm:grid-cols-[minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)]'
            : 'sm:grid-cols-[minmax(0,1fr)_auto_auto]'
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
                  className="rounded-lg border border-obsidian-700 bg-obsidian-950 px-3 py-2 text-[15px] leading-relaxed text-parchment-100"
                >
                  {source.textTh}
                </p>
              ))}
            </>
          )}
        </div>

        <DashArrow />

        <div className="flex flex-col items-center gap-2 rounded-[10px] border-2 border-gold-400 bg-gold-500/15 p-4 text-center sm:max-w-44">
          <span aria-hidden="true">
            <ItemIcon item={item} size={52} />
          </span>
          <span className="text-[15px] font-semibold text-parchment-50">{item.nameTh}</span>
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
                  className="min-h-10 cursor-pointer rounded-lg border border-gold-400/50 text-sm font-semibold text-gold-200 hover:bg-gold-500/15"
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
