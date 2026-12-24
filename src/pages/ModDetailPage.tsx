import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  FileCode2,
  Layers,
  Map,
  MapPin,
  Sparkles,
  Target,
  Terminal,
  Users,
  Wand2,
  Wrench,
} from 'lucide-react';
import type { ModGuide } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { getItem } from '../data/items';
import { OverrideBadge } from '../components/badges/OverrideBadge';
import { StatusBadge } from '../components/badges/StatusBadge';
import { CopyButton } from '../components/common/CopyButton';
import { PlaceGuideGrid } from '../components/places/PlaceGuideGrid';
import { AnimatedCraftingGrid } from '../components/crafting/AnimatedCraftingGrid';
import { InteractiveHotspotViewer } from '../components/hotspot/InteractiveHotspotViewer';
import { OverrideDiffCard } from '../components/overrides/OverrideDiffCard';
import { InteractiveTierPanel } from '../components/showcase/InteractiveTierPanel';
import { ProgressionRoadmap } from '../components/progression/ProgressionRoadmap';
import { SpellComboGrid } from '../components/spells/SpellComboGrid';
import { ItemIcon } from '../components/icons/ItemIcon';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';

type DetailTabId = 'overview' | 'places' | 'progression' | 'spells' | 'gui';

interface ModDetailPageProps {
  mod: ModGuide;
  route: Route;
}

export function ModDetailPage({ mod, route }: ModDetailPageProps) {
  usePage(route, mod.name);
  const onBack = () => {
    window.location.hash = '#/';
  };
  const category = CATEGORY_MAP[mod.category];
  const [activeTab, setActiveTab] = useState<DetailTabId>('overview');

  const hasProgression = Boolean(mod.progressionSteps?.length);
  const hasRecipes = mod.recipes.length > 0;
  const hasSpells = Boolean(mod.spellCombos?.length);
  const hasPlaces = Boolean(mod.places?.length);
  const hasGuiOrTiers =
    mod.interactiveGuides.length > 0 || Boolean(mod.tierShowcases?.length);

  const tabs: {
    id: DetailTabId;
    labelTh: string;
    Icon: typeof BookOpen;
    count?: number;
  }[] = [
    {
      id: 'overview',
      labelTh: mod.overrides.length > 0 ? 'ภาพรวม & จุดปรับแต่ง' : 'ภาพรวม',
      Icon: BookOpen,
      count: mod.overrides.length || undefined,
    },
  ];

  if (hasPlaces) {
    tabs.push({
      id: 'places',
      labelTh: 'สถานที่น่าไป',
      Icon: MapPin,
      count: mod.places!.length,
    });
  }

  if (hasProgression || hasRecipes) {
    tabs.push({
      id: 'progression',
      labelTh:
        mod.tabLabelsTh?.progression ??
        (hasProgression ? 'เส้นทางเล่น (ต้น → กลางเกม)' : 'ตารางคราฟต์'),
      Icon: Map,
      count: hasProgression ? mod.progressionSteps!.length : mod.recipes.length,
    });
  }

  if (hasSpells) {
    tabs.push({
      id: 'spells',
      labelTh: 'สูตรคาถาแนะนำ',
      Icon: Wand2,
      count: mod.spellCombos!.length,
    });
  }

  if (hasGuiOrTiers) {
    tabs.push({
      id: 'gui',
      labelTh: mod.tabLabelsTh?.gui ?? 'GUI & ระดับอุปกรณ์',
      Icon: Target,
      count:
        mod.interactiveGuides.length + (mod.tierShowcases?.length ?? 0),
    });
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-obsidian-700 bg-obsidian-900/80 px-3.5 py-2 text-xs font-medium text-parchment-200 transition-colors hover:border-gold-400/50 hover:text-gold-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        กลับหน้ารวมคู่มือม็อด
      </button>

      {/* Compact Mod Header Banner */}
      <section className="rpg-panel rpg-panel-gold rpg-corners overflow-hidden rounded-3xl p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={mod.status} />
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${category.accentClass}`}
          >
            <span>{category.emoji}</span>
            {category.labelTh}
          </span>
          {mod.badges.map((b) => (
            <OverrideBadge key={b} type={b} />
          ))}
          {mod.packwizFile && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-700 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[11px] text-parchment-300">
              <FileCode2 className="h-3 w-3 text-gold-400" />
              {mod.packwizFile}
            </span>
          )}
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold text-parchment-50 sm:text-4xl">
          {mod.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-gold-300 sm:text-base">
          {mod.thaiSubtitle}
        </p>

        {/* RPG 4-Tab Bar */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-gold-500/20 pt-5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const { Icon } = tab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'border-gold-400/75 bg-gold-500/20 text-gold-200 shadow-[0_0_16px_rgba(200,162,74,0.2)]'
                    : 'border-obsidian-700 bg-obsidian-950/75 text-parchment-300 hover:border-gold-500/40 hover:text-parchment-100'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.labelTh}</span>
                {tab.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-gold-400/25 text-gold-100'
                        : 'bg-obsidian-800 text-parchment-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {mod.status === 'planned' && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-amber-400/50 bg-amber-950/30 px-5 py-4 text-sm leading-relaxed text-amber-100"
        >
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <p>
            ม็อดนี้ยังไม่อยู่ในแพ็ก เปิดเกมตอนนี้จะยังไม่เจอ
            ข้อมูลเป็นของม็อดต้นฉบับและอาจเปลี่ยนเมื่อทีมเพิ่มเข้าแพ็ก
          </p>
        </div>
      )}

      {/* TAB 1: Overview & Pack Overrides */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <section className="rpg-panel rounded-2xl p-6 space-y-5">
            <p className="max-w-3xl text-sm leading-relaxed text-parchment-200 sm:text-base">
              {mod.summaryTh}
            </p>

            {/* Key Highlights */}
            <ul className="grid gap-2.5 md:grid-cols-2">
              {mod.highlightsTh.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-gold-500/15 bg-obsidian-950/55 px-3.5 py-2.5 text-sm leading-relaxed text-parchment-200"
                >
                  <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Featured Items Strip */}
            {mod.featuredItems && mod.featuredItems.length > 0 && (
              <div className="border-t border-gold-500/20 pt-5">
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  ไอเทมสำคัญของม็อดนี้
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {mod.featuredItems.map((itemId) => {
                    const item = getItem(itemId);
                    return (
                      <div
                        key={itemId}
                        className="flex items-center gap-2.5 rounded-xl border border-obsidian-700 bg-obsidian-950/80 px-3 py-2"
                      >
                        <div className="mc-slot flex h-10 w-10 items-center justify-center rounded-md">
                          <ItemIcon item={item} size={28} />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-parchment-50">
                            {item.nameTh}
                          </div>
                          <div className="font-mono text-[10px] text-parchment-400">
                            {item.nameEn}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick CTA to jump to Progression */}
            {(hasPlaces || hasProgression || hasRecipes) && (
              <div className="flex flex-wrap gap-3 pt-1">
                {hasPlaces && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('places')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                  >
                    <MapPin className="h-4 w-4" />
                    ดูสถานที่น่าไป
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                {(hasProgression || hasRecipes) && (
                <button
                  type="button"
                  onClick={() => setActiveTab('progression')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gold-400/60 bg-gold-500/18 px-4 py-2.5 text-sm font-semibold text-gold-200 transition-colors hover:bg-gold-500/28"
                >
                  <Map className="h-4 w-4" />
                  {hasProgression
                    ? 'เริ่มไล่ตามเส้นทางต้น → กลางเกม'
                    : 'ดูตารางคราฟต์ทั้งหมด'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                )}
                {hasSpells && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('spells')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-arcane-400/50 bg-arcane-500/15 px-4 py-2.5 text-sm font-semibold text-arcane-200 transition-colors hover:bg-arcane-500/25"
                  >
                    <Wand2 className="h-4 w-4" />
                    ดูสูตรคาถาแนะนำ
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Overrides */}
          {mod.overrides.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-amber-300" />
                <h2 className="text-xl font-bold text-parchment-50">
                  จุดที่ปรับต่างจากต้นฉบับ (Pack Overrides)
                </h2>
              </div>
              <div className="space-y-4">
                {mod.overrides.map((ov, idx) => (
                  <OverrideDiffCard key={idx} override={ov} />
                ))}
              </div>
            </section>
          )}

          {/* Commands & Co-op Tips */}
          {Boolean(mod.commands?.length || mod.coopTipsTh?.length) && (
            <section className="grid gap-5 lg:grid-cols-2">
              {mod.commands && mod.commands.length > 0 && (
                <div className="rpg-panel rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-gold-300">
                    <Terminal className="h-4 w-4" />
                    <h3 className="text-base font-bold text-parchment-50">
                      คำสั่งที่ใช้บ่อย
                    </h3>
                  </div>
                  <div className="mt-4 space-y-3">
                    {mod.commands.map((item) => (
                      <div
                        key={item.command}
                        className="rounded-xl border border-obsidian-700 bg-obsidian-950/80 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="break-all font-mono text-xs font-semibold text-emerald-300">
                            {item.command}
                          </code>
                          <CopyButton text={item.command} />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-parchment-300">
                          {item.descriptionTh}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mod.coopTipsTh && mod.coopTipsTh.length > 0 && (
                <div className="rpg-panel rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-arcane-300">
                    <Users className="h-4 w-4" />
                    <h3 className="text-base font-bold text-parchment-50">
                      ทิปสำหรับเล่น Co-op (2–6 คน)
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {mod.coopTipsTh.map((tip, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-arcane-500/20 bg-obsidian-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-parchment-200"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-arcane-500/20 font-mono text-[10px] font-bold text-arcane-300">
                          {idx + 1}
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {activeTab === 'places' && hasPlaces && (
        <section>
          <PlaceGuideGrid places={mod.places!} />
        </section>
      )}

      {/* TAB 2: Progression Guide (or Standalone Recipes) */}
      {activeTab === 'progression' && (
        <section className="space-y-6">
          {hasProgression ? (
            <ProgressionRoadmap
              steps={mod.progressionSteps!}
              recipes={mod.recipes}
            />
          ) : (
            <div className="space-y-8">
              {mod.recipes.map((recipe) => (
                <AnimatedCraftingGrid key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Recommended Spell Combos */}
      {activeTab === 'spells' && hasSpells && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Wand2 className="h-5 w-5 text-arcane-300" />
            <h2 className="text-xl font-bold text-parchment-50">
              สูตรคาถาแนะนำ (Starter &amp; Co-op Combos)
            </h2>
          </div>
          <SpellComboGrid combos={mod.spellCombos!} />
        </section>
      )}

      {/* TAB 4: GUI Hotspot & Tier Showcase */}
      {activeTab === 'gui' && hasGuiOrTiers && (
        <section className="space-y-10">
          {mod.interactiveGuides.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Target className="h-5 w-5 text-arcane-300" />
                <h2 className="text-xl font-bold text-parchment-50">
                  แผนภาพ &amp; หน้าต่าง GUI แบบโต้ตอบ
                </h2>
              </div>
              {mod.interactiveGuides.map((guide) => (
                <InteractiveHotspotViewer key={guide.id} guide={guide} />
              ))}
            </div>
          )}

          {mod.tierShowcases && mod.tierShowcases.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-gold-300" />
                <h2 className="text-xl font-bold text-parchment-50">
                  ระดับอุปกรณ์ &amp; กลไกหลัก
                </h2>
              </div>
              {mod.tierShowcases.map((showcase) => (
                <InteractiveTierPanel key={showcase.id} showcase={showcase} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
