import type { ReactNode } from 'react';
import { CopyButton } from '../components/common/CopyButton';
import { InteractiveHotspotViewer } from '../components/hotspot/InteractiveHotspotViewer';
import { ModHeader } from '../components/mod/ModHeader';
import { PageContents, type ContentsEntry } from '../components/mod/PageContents';
import { OverrideDiffCard } from '../components/overrides/OverrideDiffCard';
import { PlaceGuideGrid } from '../components/places/PlaceGuideGrid';
import { StepExplorer } from '../components/progression/StepExplorer';
import { InteractiveTierPanel } from '../components/showcase/InteractiveTierPanel';
import { SpellComboGrid } from '../components/spells/SpellComboGrid';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ItemCard } from '../components/ui/ItemCard';
import { PlannedNotice } from '../components/ui/PlannedNotice';
import { Section } from '../components/ui/Section';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';
import type { ModGuide } from '../types/guide';

interface PageSection extends ContentsEntry {
  unitTh?: string;
  body: ReactNode;
}

/** ส่วนของหน้าที่มีข้อมูลเท่านั้น ใช้ร่วมกันทั้งสารบัญและเนื้อหา */
function buildSections(mod: ModGuide, route: Route): PageSection[] {
  const items = mod.itemGuides ?? [];
  const groups = [...new Set(items.map((guide) => guide.groupTh))];
  const steps = mod.progressionSteps?.length ?? 0;
  const places = mod.places?.length ?? 0;
  const spells = mod.spellCombos?.length ?? 0;
  const diagrams = mod.interactiveGuides.length + (mod.tierShowcases?.length ?? 0);
  const tips = (mod.commands?.length ?? 0) + (mod.coopTipsTh?.length ?? 0);

  const sections: (PageSection | false)[] = [
    {
      id: 'about',
      titleTh: 'รู้จักม็อดนี้',
      body: (
        <div className="space-y-3 text-base leading-relaxed text-parchment-100">
          <p>{mod.summaryTh}</p>
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold-400">
            {mod.highlightsTh.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ),
    },
    steps > 0 && {
      id: 'steps',
      titleTh: 'เส้นทางเล่น',
      count: steps,
      unitTh: 'ขั้น',
      body: <StepExplorer mod={mod} route={route} />,
    },
    items.length > 0 && {
      id: 'items',
      titleTh: 'ไอเทม',
      count: items.length,
      unitTh: 'ชิ้น',
      body: (
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group} className="space-y-2.5">
              <h3 className="text-base font-bold text-gold-200">{group}</h3>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-2">
                {items
                  .filter((guide) => guide.groupTh === group)
                  .map((guide) => (
                    <ItemCard key={guide.itemId} guide={guide} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    places > 0 && {
      id: 'places',
      titleTh: 'สถานที่น่าไป',
      count: places,
      unitTh: 'แห่ง',
      body: <PlaceGuideGrid places={mod.places!} />,
    },
    spells > 0 && {
      id: 'spells',
      titleTh: 'คาถาแนะนำ',
      count: spells,
      unitTh: 'บท',
      body: <SpellComboGrid combos={mod.spellCombos!} />,
    },
    diagrams > 0 && {
      id: 'diagrams',
      titleTh: 'แผนภาพ',
      count: diagrams,
      unitTh: 'ภาพ',
      body: (
        <div className="space-y-6">
          {mod.interactiveGuides.map((guide) => (
            <InteractiveHotspotViewer key={guide.id} guide={guide} />
          ))}
          {mod.tierShowcases?.map((showcase) => (
            <InteractiveTierPanel key={showcase.id} showcase={showcase} />
          ))}
        </div>
      ),
    },
    mod.overrides.length > 0 && {
      id: 'pack-changes',
      titleTh: 'แพ็กนี้ปรับอะไร',
      count: mod.overrides.length,
      unitTh: 'จุด',
      body: (
        <div className="space-y-3">
          {mod.overrides.map((override) => (
            <OverrideDiffCard key={override.titleTh} override={override} />
          ))}
        </div>
      ),
    },
    tips > 0 && {
      id: 'tips',
      titleTh: 'คำสั่งและทิป',
      count: tips,
      unitTh: 'ข้อ',
      body: (
        <div className="space-y-5">
          {mod.commands && mod.commands.length > 0 && (
            <ul className="space-y-3">
              {mod.commands.map((item) => (
                <li key={item.command} className="rounded-lg border border-obsidian-700 bg-obsidian-950 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <code className="min-w-0 font-mono text-sm break-all text-emerald-300">{item.command}</code>
                    <CopyButton text={item.command} />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-parchment-300">{item.descriptionTh}</p>
                </li>
              ))}
            </ul>
          )}
          {mod.coopTipsTh && mod.coopTipsTh.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-base font-bold text-gold-200">เล่นด้วยกัน 2–6 คน</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-parchment-100 marker:text-gold-400">
                {mod.coopTipsTh.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    },
  ];

  return sections.filter((section): section is PageSection => section !== false);
}

export function ModDetailPage({ mod, route }: { mod: ModGuide; route: Route }) {
  usePage(route, mod.name);
  const sections = buildSections(mod, route);
  const counts = sections.flatMap((s) => (s.count === undefined ? [] : [`${s.titleTh} ${s.count} ${s.unitTh}`]));

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ labelTh: 'หน้าแรก', href: '#/' }, { labelTh: mod.name }]} />
      <ModHeader mod={mod} countsTh={counts} />
      {mod.status === 'planned' && <PlannedNotice />}

      <div className="has-toc flex flex-col gap-5 lg:flex-row lg:items-start">
        <div className="min-w-0 space-y-5 lg:flex-1">
          {sections.map(({ id, titleTh, count, unitTh, body }) => (
            <Section key={id} id={id} titleTh={titleTh} count={count} unitTh={unitTh}>
              {body}
            </Section>
          ))}
        </div>
        {sections.length >= 3 && <PageContents slug={mod.slug} entries={sections} />}
      </div>
    </div>
  );
}
