import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Filter,
  Hammer,
  MapPin,
  Search,
  Sparkles,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { ALL_MODS, isPackCustomizedMod } from '../data/mods';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { getItem } from '../data/items';
import type { ModCategory } from '../types/guide';
import { OverrideBadge } from '../components/badges/OverrideBadge';
import { StatusBadge } from '../components/badges/StatusBadge';
import { ItemIcon } from '../components/icons/ItemIcon';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';

interface HomePageProps {
  route: Route;
}

export function HomePage({ route }: HomePageProps) {
  usePage(route, 'หน้าแรก');
  const onSelectMod = (slug: string) => {
    window.location.hash = `#/mod/${slug}`;
  };
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ModCategory | 'all'>('all');
  const [onlyCustomized, setOnlyCustomized] = useState(false);

  const filteredMods = useMemo(() => {
    const q = query.trim().toLowerCase();

    return ALL_MODS.filter((mod) => {
      if (activeCategory !== 'all' && mod.category !== activeCategory) {
        return false;
      }
      if (onlyCustomized && !isPackCustomizedMod(mod)) {
        return false;
      }
      if (!q) return true;

      const itemNames = [
        ...(mod.featuredItems ?? []),
        ...mod.recipes.flatMap((r) => [
          r.result.itemId,
          ...r.grid.filter((id): id is string => id !== null),
        ]),
      ]
        .map((id) => {
          const item = getItem(id);
          return `${item.nameTh} ${item.nameEn} ${item.id}`;
        })
        .join(' ');

      const haystack = [
        mod.name,
        mod.thaiSubtitle,
        mod.summaryTh,
        CATEGORY_MAP[mod.category].labelTh,
        ...mod.highlightsTh,
        itemNames,
        ...(mod.places ?? []).map(
          (p) => `${p.nameTh} ${p.nameEn} ${p.id} ${p.whereTh ?? ''}`
        ),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, activeCategory, onlyCustomized]);

  const totalRecipes = ALL_MODS.reduce((acc, m) => acc + m.recipes.length, 0);
  const totalOverrides = ALL_MODS.reduce((acc, m) => acc + m.overrides.length, 0);
  const totalHotspots = ALL_MODS.reduce((acc, m) => acc + m.interactiveGuides.length, 0);
  const totalPlaces = ALL_MODS.reduce((acc, m) => acc + (m.places?.length ?? 0), 0);
  const installedCount = ALL_MODS.filter((m) => m.status === 'installed').length;
  const plannedCount = ALL_MODS.length - installedCount;

  return (
    <div className="space-y-8">
      {/* Dark Fantasy Hero Section */}
      <section className="rpg-panel rpg-panel-gold rpg-corners overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10">
        <div className="pointer-events-none absolute inset-0 bg-stone-grid opacity-70" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-arcane-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold-500/12 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold-400/40 bg-obsidian-950/75 px-3 py-1 text-xs font-medium text-gold-200">
            <Sparkles className="h-3.5 w-3.5 text-gold-300" />
            <span>Minecraft 1.21.1</span>
            <span className="text-gold-500/60">•</span>
            <span>NeoForge 21.1.268</span>
            <span className="text-gold-500/60">•</span>
            <span className="text-arcane-300">Co-op 2–6 Players</span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-wide text-parchment-50 sm:text-4xl md:text-5xl">
            <span className="bg-gradient-to-r from-gold-200 via-parchment-50 to-gold-300 bg-clip-text text-transparent">
              White Scythe Magic
            </span>
          </h1>

          <p className="text-base leading-relaxed text-parchment-200 sm:text-lg">
            คู่มือม็อดภาษาไทยสำหรับทีมเล่นเซิร์ฟเวอร์ มีสถานที่น่าไป ตารางคราฟต์
            แผนภาพชี้จุด และจุดที่แพ็กนี้ปรับต่างจากต้นฉบับ
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-3 pt-2">
            <StatPill icon={Compass} label={`${installedCount} ม็อดหลักในแพ็ก`} />
            {plannedCount > 0 && (
              <StatPill icon={Sparkles} label={`${plannedCount} กำลังวางแผน`} />
            )}
            <StatPill icon={MapPin} label={`${totalPlaces} สถานที่น่าไป`} />
            <StatPill icon={Hammer} label={`${totalRecipes} ตารางคราฟต์`} />
            <StatPill icon={Target} label={`${totalHotspots} แผนภาพ Hotspot`} />
            <StatPill icon={Wrench} label={`${totalOverrides} จุดที่แพ็กปรับ`} />
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="rpg-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาม็อด ไอเทม ไบโอม หรือสิ่งก่อสร้าง..."
              className="w-full rounded-xl border border-obsidian-700 bg-obsidian-950/85 py-2.5 pr-9 pl-10 text-sm text-parchment-100 placeholder:text-parchment-400 focus:border-gold-400/70 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-parchment-400 hover:text-parchment-100"
                aria-label="ล้างคำค้นหา"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Toggle: Only Customized */}
          <button
            type="button"
            onClick={() => setOnlyCustomized((v) => !v)}
            className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
              onlyCustomized
                ? 'border-amber-400/70 bg-amber-500/20 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                : 'border-obsidian-700 bg-obsidian-950/75 text-parchment-300 hover:border-gold-500/40 hover:text-parchment-100'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            <span>เฉพาะม็อดที่แพ็กปรับค่า</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              activeCategory === 'all'
                ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/35 hover:text-parchment-100'
            }`}
          >
            ทั้งหมด ({ALL_MODS.length})
          </button>

          {CATEGORIES.filter((cat) => ALL_MODS.some((m) => m.category === cat.id)).map((cat) => {
            const count = ALL_MODS.filter((m) => m.category === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? cat.accentClass + ' ring-1 ring-current/30'
                    : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/35 hover:text-parchment-100'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.labelTh}</span>
                <span className="font-mono text-[11px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mod Cards Grid */}
      <section>
        {filteredMods.length === 0 ? (
          <div className="rpg-panel rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-parchment-200">
              ไม่พบม็อดที่ตรงกับเงื่อนไขการค้นหา
            </p>
            <p className="mt-1 text-sm text-parchment-400">
              ลองเปลี่ยนหมวดหมู่หรือปิดตัวกรอง
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
                setOnlyCustomized(false);
              }}
              className="mt-4 cursor-pointer rounded-lg border border-gold-400/50 bg-gold-500/15 px-4 py-2 text-xs font-semibold text-gold-200 hover:bg-gold-500/25"
            >
              รีเซ็ตตัวกรองทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredMods.map((mod, idx) => {
              const cat = CATEGORY_MAP[mod.category];
              return (
                <motion.button
                  key={mod.slug}
                  type="button"
                  onClick={() => onSelectMod(mod.slug)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="rpg-panel group flex h-full cursor-pointer flex-col rounded-2xl p-6 text-left transition-all hover:border-gold-400/60 hover:shadow-[0_18px_42px_rgba(0,0,0,0.6),0_0_24px_rgba(200,162,74,0.12)]"
                >
                  {/* Top Category + Version */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${cat.accentClass}`}
                    >
                      <span>{cat.emoji}</span>
                      {cat.labelTh}
                    </span>
                    {mod.version && (
                      <span className="font-mono text-[11px] text-parchment-400">
                        v{mod.version}
                      </span>
                    )}
                  </div>

                  {/* Mod Name */}
                  <div className="mt-4">
                    <h2 className="font-display text-2xl font-bold text-parchment-50 transition-colors group-hover:text-gold-200">
                      {mod.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-gold-300/90">
                      {mod.thaiSubtitle}
                    </p>
                  </div>

                  {/* Status & Override Badges */}
                  <div className="mt-3.5 flex flex-wrap gap-2">
                      <StatusBadge status={mod.status} compact />
                      {mod.badges.map((b) => (
                        <OverrideBadge key={b} type={b} compact />
                      ))}
                  </div>

                  {/* Summary */}
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-parchment-200">
                    {mod.summaryTh}
                  </p>

                  {/* Featured Item Mini Strip */}
                  {mod.featuredItems && mod.featuredItems.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {mod.featuredItems.slice(0, 5).map((itemId) => {
                        const item = getItem(itemId);
                        return (
                          <div
                            key={itemId}
                            className="mc-slot flex h-10 w-10 items-center justify-center rounded-md"
                            title={`${item.nameTh} (${item.nameEn})`}
                          >
                            <ItemIcon item={item} size={26} />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Bottom Meta & CTA */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/20 pt-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-parchment-300 empty:hidden">
                      {(mod.places?.length ?? 0) > 0 && (
                        <span>{mod.places!.length} สถานที่</span>
                      )}
                      {mod.recipes.length > 0 && (
                        <span>{mod.recipes.length} ตารางคราฟต์</span>
                      )}
                      {mod.interactiveGuides.length > 0 && (
                        <span>{mod.interactiveGuides.length} แผนภาพ</span>
                      )}
                      {mod.overrides.length > 0 && (
                        <span className="text-amber-300">
                          {mod.overrides.length} จุดที่แพ็กปรับ
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-300 transition-transform group-hover:translate-x-1">
                      เปิดดูคู่มือ <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function StatPill({
  icon: Icon,
  label,
}: {
  icon: typeof Compass;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/25 bg-obsidian-950/70 px-3 py-1.5 text-xs font-medium text-parchment-200">
      <Icon className="h-3.5 w-3.5 text-gold-400" />
      <span>{label}</span>
    </div>
  );
}
