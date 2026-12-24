import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import type { CraftingRecipeGuide, ModGuide, ProgressionFlowNode, ProgressionStep } from '../../types/guide';
import { getItem } from '../../data/items';
import { itemHref } from '../../lib/relations';
import type { Route } from '../../lib/routes';
import { replaceHash } from '../../lib/useRoute';
import { AnimatedCraftingGrid } from '../crafting/AnimatedCraftingGrid';
import { ItemIcon } from '../icons/ItemIcon';
import { SelectorTabs } from '../ui/SelectorTabs';
import { SceneView } from './SceneView';

const STAGE_LABEL: Record<ProgressionStep['stage'], string> = { early: 'ต้นเกม', mid: 'กลางเกม' };

const stepOf = (route: Route) => (route.page === 'mod' ? route.step : undefined);

export function StepExplorer({ mod, route }: { mod: ModGuide; route: Route }) {
  const steps = mod.progressionSteps ?? [];
  const pick = (number?: number) => steps.find((s) => s.step === number) ?? steps[0];

  const [active, setActive] = useState(() => pick(stepOf(route)).step);
  // กดลิงก์ไปขั้นอื่นขณะอยู่หน้านี้ ต้องเปลี่ยนตาม
  const [seenRoute, setSeenRoute] = useState(route);
  if (route !== seenRoute) {
    setSeenRoute(route);
    if (stepOf(route) !== undefined) setActive(pick(stepOf(route)).step);
  }

  const index = Math.max(0, steps.findIndex((s) => s.step === active));
  const step = steps[index];

  const select = (number: number) => {
    setActive(number);
    replaceHash(`#/mod/${mod.slug}/step/${number}`);
  };

  const move = (to: ProgressionStep) => {
    select(to.step);
    document.getElementById('steps')?.scrollIntoView({ behavior: 'instant' });
  };

  const recipes = (step.recipeIds ?? []).flatMap((id) => mod.recipes.find((r) => r.id === id) ?? []);
  const previous = steps[index - 1];
  const next = steps[index + 1];

  return (
    <SelectorTabs
      labelTh="เลือกขั้น"
      items={steps.map((s) => ({
        id: String(s.step),
        titleTh: s.shortTh,
        iconItemId: s.iconItemId,
        number: s.step,
        noteTh: STAGE_LABEL[s.stage],
      }))}
      activeId={String(step.step)}
      onSelect={(id) => select(Number(id))}
    >
      <article key={step.step} className="min-w-0 space-y-5">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-emerald-300">
            ขั้นที่ {step.step} · {STAGE_LABEL[step.stage]}
          </p>
          <h3 className="text-xl font-bold text-parchment-50">{step.titleTh}</h3>
          <p className="text-base leading-relaxed text-parchment-100">{step.summaryTh}</p>
        </header>

        {step.flow && step.flow.length > 0 && <FlowBar nodes={step.flow} />}
        {step.structureDiagram && <SceneView sceneId={step.structureDiagram} />}

        {step.bulletsTh && step.bulletsTh.length > 0 && (
          <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-parchment-100 marker:text-gold-400">
            {step.bulletsTh.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}

        {step.checklistTh && step.checklistTh.length > 0 && (
          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {step.checklistTh.map((item) => (
              <li key={item.titleTh} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <div>
                  <p className="text-base font-semibold text-emerald-200">{item.titleTh}</p>
                  <p className="text-sm leading-relaxed text-parchment-200">{item.detailTh}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {step.companions && step.companions.length > 0 && (
          <Companions titleTh={step.companionsTitleTh ?? 'คู่หูช่วยงานในฐาน'} companions={step.companions} />
        )}

        {recipes.length > 0 && <RecipePicker key={step.step} recipes={recipes} />}

        {step.tipTh && (
          <p className="flex items-start gap-2.5 border-l-4 border-amber-400/70 pl-3 text-sm leading-relaxed text-amber-100">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>
              <strong className="font-semibold text-amber-300">ทิป: </strong>
              {step.tipTh}
            </span>
          </p>
        )}

        <div className="flex flex-wrap justify-between gap-3 border-t border-obsidian-700 pt-4">
          {previous ? (
            <button type="button" onClick={() => move(previous)} className={MOVE_BUTTON}>
              <ArrowLeft className="h-4 w-4" />
              ขั้นก่อนหน้า
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button type="button" onClick={() => move(next)} className={MOVE_BUTTON}>
              ขั้นถัดไป
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </article>
    </SelectorTabs>
  );
}

const MOVE_BUTTON =
  'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-gold-400/60 px-4 py-2 text-sm font-semibold text-gold-200 transition-colors hover:bg-gold-500/15';

/** หลายสูตรให้เลือกดูทีละตาราง */
function RecipePicker({ recipes }: { recipes: CraftingRecipeGuide[] }) {
  const [activeId, setActiveId] = useState(recipes[0].id);
  const recipe = recipes.find((r) => r.id === activeId) ?? recipes[0];
  const href = itemHref(recipe.result.itemId);

  return (
    <div className="min-w-0 space-y-3">
      {recipes.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="เลือกสูตร">
          {recipes.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={r.id === recipe.id}
              onClick={() => setActiveId(r.id)}
              className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                r.id === recipe.id
                  ? 'border-gold-400 bg-gold-500/15 text-parchment-50'
                  : 'border-obsidian-700 text-parchment-200 hover:border-gold-500/60'
              }`}
            >
              <span aria-hidden="true" className="flex">
                <ItemIcon item={getItem(r.result.itemId)} size={24} />
              </span>
              {getItem(r.result.itemId).nameTh}
            </button>
          ))}
        </div>
      )}
      <AnimatedCraftingGrid key={recipe.id} recipe={recipe} />
      {href && (
        <a href={href} className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-gold-300 hover:underline">
          เปิดหน้า {getItem(recipe.result.itemId).nameTh}
          <ArrowRight className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function Companions({ titleTh, companions }: { titleTh: string; companions: NonNullable<ProgressionStep['companions']> }) {
  return (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-gold-200">{titleTh}</h4>
      <ul className="grid gap-4 md:grid-cols-3">
        {companions.map((companion) => {
          const href = itemHref(companion.itemId);
          return (
            <li key={companion.name} className="flex items-start gap-3">
              <span aria-hidden="true" className="mc-slot flex h-14 w-14 shrink-0 items-center justify-center rounded-sm">
                <ItemIcon item={getItem(companion.itemId)} size={38} />
              </span>
              <div className="min-w-0">
                {href ? (
                  <a href={href} className="text-base font-bold text-gold-300 underline underline-offset-4">
                    {companion.name}
                  </a>
                ) : (
                  <span className="text-base font-bold text-parchment-50">{companion.name}</span>
                )}
                <p className="text-sm font-semibold text-emerald-300">{companion.roleTh}</p>
                <p className="text-sm leading-relaxed text-parchment-200">{companion.descTh}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FlowBar({ nodes }: { nodes: ProgressionFlowNode[] }) {
  return (
    <div className="stone-brick-frame rounded-md p-4">
      <ol className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
        {nodes.map((node, i) => (
          <li key={node.labelTh} className="flex flex-col items-center gap-3 sm:flex-row">
            <div className="flex min-w-40 flex-col items-center gap-2 rounded-sm border-2 border-[#161410] bg-[#1e1b16]/92 px-3 py-3 text-center">
              {node.itemId && (
                <span aria-hidden="true" className="mc-slot-stone flex h-12 w-12 items-center justify-center">
                  <ItemIcon item={getItem(node.itemId)} size={32} />
                </span>
              )}
              <span className="text-sm font-bold text-gold-200">{node.labelTh}</span>
              {node.subTh && <span className="text-xs text-parchment-300">{node.subTh}</span>}
            </div>
            {i < nodes.length - 1 && <ArrowRight className="h-5 w-5 shrink-0 rotate-90 text-gold-300 sm:rotate-0" />}
          </li>
        ))}
      </ol>
    </div>
  );
}
