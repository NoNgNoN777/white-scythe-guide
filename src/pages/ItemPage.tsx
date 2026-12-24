import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatedCraftingGrid } from '../components/crafting/AnimatedCraftingGrid';
import { ItemIcon } from '../components/icons/ItemIcon';
import { ItemJourney } from '../components/items/ItemJourney';
import { ProcessPanel } from '../components/items/ProcessPanel';
import { SceneView } from '../components/progression/SceneView';
import { Breadcrumb } from '../components/ui/Breadcrumb';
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

const NAV_LINK =
  'inline-flex min-h-10 items-center gap-2 rounded-lg border border-obsidian-700 bg-obsidian-900 px-3.5 py-2 text-sm text-parchment-100 transition-colors hover:border-gold-400';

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
    <div className="space-y-5">
      <Breadcrumb
        items={[
          { labelTh: 'หน้าแรก', href: '#/' },
          { labelTh: mod.name, href: `#/mod/${mod.slug}` },
          { labelTh: item.nameTh },
        ]}
      />

      <header className="flex items-center gap-4">
        <span aria-hidden="true" className="mc-slot flex h-21 w-21 shrink-0 items-center justify-center rounded-lg">
          <ItemIcon item={item} size={60} />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl leading-tight font-bold text-gold-200 sm:text-4xl">{item.nameTh}</h1>
          <p className="text-sm text-parchment-300">{item.nameEn}</p>
          <p className="mt-1 text-base leading-relaxed text-parchment-100">{guide.whatTh}</p>
        </div>
      </header>

      {mod.status === 'planned' && <PlannedNotice />}

      <ItemJourney page={page} />

      {howTo.length > 0 && (
        <Section titleTh="วิธีทำ">
          <div className="space-y-6">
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
          <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-parchment-100">
            {guide.usageTh.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Section>
      )}

      <nav aria-label="ไปต่อ" className="flex flex-wrap justify-between gap-3">
        <a href={`#/mod/${mod.slug}`} className={NAV_LINK}>
          <ArrowLeft className="h-4 w-4" />
          กลับไปหน้า {mod.name}
        </a>
        {guide.step !== undefined && (
          <a href={`#/mod/${mod.slug}/step/${guide.step}`} className={NAV_LINK}>
            ดูขั้นที่ {guide.step} ในเส้นทางเล่น
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </nav>
    </div>
  );
}
