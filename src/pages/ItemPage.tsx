import { AnimatedCraftingGrid } from '../components/crafting/AnimatedCraftingGrid';
import { PixelIcon } from '../components/icons/PixelIcon';
import { ItemJourney } from '../components/items/ItemJourney';
import { ProcessPanel } from '../components/items/ProcessPanel';
import { SceneView } from '../components/progression/SceneView';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ItemSlot } from '../components/ui/ItemSlot';
import { PlannedNotice } from '../components/ui/PlannedNotice';
import { Section } from '../components/ui/Section';
import { getItem } from '../data/items';
import { findItemPage, type ItemPage as ItemPageData } from '../lib/relations';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';
import { NotFoundPage } from './NotFoundPage';

type ItemRoute = Extract<Route, { page: 'item' }>;

export function ItemPage({ route }: { route: ItemRoute }) {
  const found = findItemPage(route.slug, route.itemName);
  return found ? <ItemView route={route} page={found} /> : <NotFoundPage route={route} />;
}

function ItemView({ route, page }: { route: ItemRoute; page: ItemPageData }) {
  const { mod, guide } = page;
  const item = getItem(guide.itemId);
  usePage(route, item.nameTh);

  const howTo = guide.obtain.flatMap((source) => {
    const recipe = mod.recipes.find((r) => r.id === source.recipeId);
    const process = mod.processes?.find((p) => p.id === source.processId);
    return recipe || process ? [{ source, recipe, process }] : [];
  });

  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <div className="space-y-4">
        <Breadcrumb
          items={[
            { labelTh: 'หน้าแรก', href: '#/' },
            { labelTh: mod.name, href: `#/mod/${mod.slug}` },
            { labelTh: item.nameTh },
          ]}
        />

        <header className="flex items-start gap-4 sm:gap-6">
          <ItemSlot itemId={guide.itemId} size={96} />
          <div className="min-w-0">
            <h1 className="head text-3xl leading-tight text-white sm:text-5xl">{item.nameTh}</h1>
            <p className="mt-1 text-base text-parchment-300">{item.nameEn}</p>
            <p className="mt-2 text-lg leading-relaxed text-parchment-50">{guide.whatTh}</p>
          </div>
        </header>

        {mod.status === 'planned' && <PlannedNotice />}
      </div>

      <ItemJourney page={page} />

      {howTo.length > 0 && (
        <Section titleTh="วิธีทำ">
          <div className="space-y-10">
            {howTo.map(({ source, recipe, process }) => (
              <div key={source.textTh} className="space-y-3">
                <p className="text-base leading-relaxed text-parchment-100">{source.textTh}</p>
                {recipe && <AnimatedCraftingGrid recipe={recipe} showCallout={false} />}
                {process && <ProcessPanel process={process} />}
              </div>
            ))}
          </div>
        </Section>
      )}

      {guide.sceneId && (
        <Section titleTh="ดูภาพเคลื่อนไหว">
          <SceneView sceneId={guide.sceneId} />
        </Section>
      )}

      {guide.usageTh && (
        <Section titleTh="วิธีใช้">
          <ul className="list-[square] space-y-2 pl-5 text-base leading-relaxed text-parchment-100 marker:text-parchment-400">
            {guide.usageTh.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Section>
      )}

      <nav aria-label="ไปต่อ" className="flex flex-wrap justify-between gap-3">
        <a href={`#/mod/${mod.slug}`} className="mc-btn">
          <PixelIcon name="left" size={14} />
          กลับไปหน้า {mod.name}
        </a>
        {guide.step !== undefined && (
          <a href={`#/mod/${mod.slug}/step/${guide.step}`} className="mc-btn">
            ดูขั้นที่ {guide.step} ในเส้นทางเล่น
            <PixelIcon name="right" size={14} />
          </a>
        )}
      </nav>
    </div>
  );
}
