import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Users,
} from 'lucide-react';
import type {
  CraftingRecipeGuide,
  ProgressionFlowNode,
  ProgressionStep,
} from '../../types/guide';
import { getItem } from '../../data/items';
import { ItemIcon } from '../icons/ItemIcon';
import { AnimatedCraftingGrid } from '../crafting/AnimatedCraftingGrid';
import { EnchantingApparatusAnimator } from './EnchantingApparatusAnimator';
import { ImbuementChamberDiorama } from './ImbuementChamberDiorama';
import { SourceNetworkDiorama } from './SourceNetworkDiorama';
import { RootbankDockDiorama } from './RootbankDockDiorama';
import { HeartwoodDoorDiorama } from './HeartwoodDoorDiorama';
import { RootVaultDiorama } from './RootVaultDiorama';

interface ProgressionRoadmapProps {
  steps: ProgressionStep[];
  recipes: CraftingRecipeGuide[];
}

export function ProgressionRoadmap({ steps, recipes }: ProgressionRoadmapProps) {
  const [stageFilter, setStageFilter] = useState<'all' | 'early' | 'mid'>('all');

  const recipeMap = new Map(recipes.map((r) => [r.id, r]));
  const visibleSteps =
    stageFilter === 'all' ? steps : steps.filter((s) => s.stage === stageFilter);

  const earlyCount = steps.filter((s) => s.stage === 'early').length;
  const midCount = steps.filter((s) => s.stage === 'mid').length;

  return (
    <div className="space-y-6">
      {/* Stage Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setStageFilter('all')}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            stageFilter === 'all'
              ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
              : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/40'
          }`}
        >
          ทั้งหมด ({steps.length} ขั้น)
        </button>
        <button
          type="button"
          onClick={() => setStageFilter('early')}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            stageFilter === 'early'
              ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
              : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-emerald-500/40'
          }`}
        >
          🌱 ต้นเกม ({earlyCount} ขั้น)
        </button>
        <button
          type="button"
          onClick={() => setStageFilter('mid')}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            stageFilter === 'mid'
              ? 'border-arcane-400/70 bg-arcane-500/20 text-arcane-200'
              : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-arcane-500/40'
          }`}
        >
          🔮 กลางเกม ({midCount} ขั้น)
        </button>
      </div>

      {/* Step Cards */}
      <div className="space-y-6">
        {visibleSteps.map((step) => {
          const isEarly = step.stage === 'early';
          const linkedRecipes = (step.recipeIds ?? []).flatMap((id) => {
            const recipe = recipeMap.get(id);
            return recipe ? [recipe] : [];
          });

          return (
            <article
              key={step.step}
              className="rpg-panel rpg-corners rounded-2xl p-5 sm:p-6 space-y-5"
            >
              {/* Header */}
              <div className="flex flex-wrap items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 font-mono text-lg font-bold shadow-lg ${
                    isEarly
                      ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                      : 'border-arcane-400/60 bg-arcane-500/15 text-arcane-200'
                  }`}
                >
                  {step.step}
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isEarly
                          ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-arcane-400/40 bg-arcane-500/10 text-arcane-300'
                      }`}
                    >
                      {isEarly ? 'ต้นเกม (Early Game)' : 'กลางเกม (Mid Game)'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-parchment-50 sm:text-xl">
                    {step.titleTh}
                  </h3>
                  <p className="text-sm leading-relaxed text-parchment-200">
                    {step.summaryTh}
                  </p>
                </div>
              </div>

              {/* Visual Flow Bar */}
              {step.flow && step.flow.length > 0 && (
                <VisualFlowBar nodes={step.flow} />
              )}

              {/* Isometric 3D Structure Diagrams */}
              {step.structureDiagram === 'imbuement-chamber' && (
                <ImbuementChamberDiorama />
              )}
              {step.structureDiagram === 'source-network' && (
                <SourceNetworkDiorama />
              )}
              {step.structureDiagram === 'enchanting-apparatus' && (
                <EnchantingApparatusAnimator />
              )}
              {step.structureDiagram === 'rootbank-dock' && (
                <RootbankDockDiorama />
              )}
              {step.structureDiagram === 'heartwood-door' && (
                <HeartwoodDoorDiorama />
              )}
              {step.structureDiagram === 'root-vault' && (
                <RootVaultDiorama />
              )}

              {/* Bullets */}
              {step.bulletsTh && step.bulletsTh.length > 0 && (
                <ul className="grid gap-2 md:grid-cols-2">
                  {step.bulletsTh.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-gold-500/15 bg-obsidian-950/60 px-3.5 py-2.5 text-sm leading-relaxed text-parchment-200"
                    >
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Max Mana Checklist */}
              {step.checklistTh && step.checklistTh.length > 0 && (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {step.checklistTh.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-4 py-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <div>
                        <div className="text-sm font-bold text-emerald-200">
                          {item.titleTh}
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-parchment-200">
                          {item.detailTh}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Companion Cards */}
              {step.companions && step.companions.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                    <Users className="h-3.5 w-3.5" />
                    {step.companionsTitleTh ?? 'คู่หูช่วยงานในฐาน'}
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {step.companions.map((comp) => {
                      const item = getItem(comp.itemId);
                      return (
                        <div
                          key={comp.name}
                          className="stone-brick-frame flex flex-col items-center gap-2.5 rounded-md p-4 text-center"
                        >
                          <div className="mc-slot-result flex h-16 w-16 items-center justify-center rounded-sm">
                            <ItemIcon item={item} size={42} />
                          </div>
                          <div>
                            <div className="font-display text-sm font-bold text-gold-200">
                              {comp.name}
                            </div>
                            <div className="text-[11px] font-semibold text-emerald-300">
                              {comp.roleTh}
                            </div>
                          </div>
                          <p className="rounded bg-[#161410]/85 px-2.5 py-2 text-xs leading-relaxed text-parchment-200 border border-obsidian-700/70">
                            {comp.descTh}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Embedded Static Stone-Brick Crafting Recipe(s) */}
              {linkedRecipes.length > 0 && (
                <div
                  className={`grid gap-x-6 gap-y-8 border-t border-gold-500/20 pt-5 ${
                    linkedRecipes.length > 1 ? 'xl:grid-cols-2' : ''
                  }`}
                >
                  {linkedRecipes.map((recipe) => (
                    <AnimatedCraftingGrid
                      key={recipe.id}
                      recipe={recipe}
                      compact={linkedRecipes.length > 1}
                    />
                  ))}
                </div>
              )}

              {/* Tip Box */}
              {step.tipTh && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-950/20 px-4 py-3 text-xs leading-relaxed text-amber-100">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    <strong className="font-semibold text-amber-300">ทิป: </strong>
                    {step.tipTh}
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function VisualFlowBar({ nodes }: { nodes: ProgressionFlowNode[] }) {
  return (
    <div className="stone-brick-frame rounded-md p-4 sm:p-5">
      <div className="flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
        {nodes.map((node, idx) => {
          const item = node.itemId ? getItem(node.itemId) : null;
          return (
            <div key={idx} className="flex flex-col items-center gap-3 md:flex-row md:gap-4">
              <div className="flex min-w-[165px] flex-col items-center gap-2 rounded-sm border-2 border-[#161410] bg-[#1e1b16]/92 px-4 py-3 text-center shadow-lg">
                {item && (
                  <div className="mc-slot-stone flex h-12 w-12 items-center justify-center">
                    <ItemIcon item={item} size={32} />
                  </div>
                )}
                <div className="text-xs font-bold text-gold-200">
                  {node.labelTh}
                </div>
                {node.subTh && (
                  <div className="text-[11px] text-parchment-300">
                    {node.subTh}
                  </div>
                )}
              </div>
              {idx < nodes.length - 1 && (
                <ArrowRight className="h-5 w-5 shrink-0 rotate-90 text-gold-300 md:rotate-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
