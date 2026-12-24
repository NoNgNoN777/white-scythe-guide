import { ALL_MODS } from '../data/mods';
import type { ItemGuide, ModGuide } from '../types/guide';

export interface ItemPage {
  mod: ModGuide;
  guide: ItemGuide;
}

export interface ItemInput {
  itemId: string;
  count: number;
  /** ใช้แทนชิ้นก่อนหน้าได้ แสดงคำว่า "หรือ" นำหน้า */
  isAlternative?: boolean;
}

const shortName = (itemId: string) => itemId.split(':')[1];

const PAGES = new Map<string, ItemPage>(
  ALL_MODS.flatMap((mod) =>
    (mod.itemGuides ?? []).map((guide): [string, ItemPage] => [guide.itemId, { mod, guide }])
  )
);

export function findItemPage(slug: string, itemName: string): ItemPage | undefined {
  return [...PAGES.values()].find(
    (page) => page.mod.slug === slug && shortName(page.guide.itemId) === itemName
  );
}

/** ลิงก์หน้าไอเทม ถ้าชิ้นนั้นไม่มีหน้า (เช่น ของวานิลลา) ได้ undefined */
export function itemHref(itemId: string): string | undefined {
  const page = PAGES.get(itemId);
  return page && `#/mod/${page.mod.slug}/item/${shortName(itemId)}`;
}

function countGrid(grid: (string | null)[]): ItemInput[] {
  const counts = new Map<string, number>();
  for (const id of grid) if (id) counts.set(id, (counts.get(id) ?? 0) + 1);
  return [...counts].map(([itemId, count]) => ({ itemId, count }));
}

/** ของที่ต้องใช้ทำชิ้นนี้ จากวิธีทำวิธีแรก ไม่มีวิธีทำได้รายการว่าง */
export function getInputs({ mod, guide }: ItemPage): ItemInput[] {
  for (const source of guide.obtain) {
    const recipe = mod.recipes.find((r) => r.id === source.recipeId);
    if (recipe) return countGrid(recipe.grid);
    const process = mod.processes?.find((p) => p.id === source.processId);
    if (process) {
      const [main, ...rest] = process.inputs;
      const alternatives = (process.altInputIds ?? []).map((itemId) => ({
        itemId,
        count: main.count,
        isAlternative: true,
      }));
      return [main, ...alternatives, ...rest];
    }
  }
  return [];
}

/** ของที่ทำต่อจากชิ้นนี้ได้ รวมของที่ทำในเครื่องนี้ ไม่ซ้ำ และไม่นับสูตรคัดลอกตัวเอง */
export function getUses(itemId: string): string[] {
  const results = ALL_MODS.flatMap((mod) => [
    ...mod.recipes.filter((r) => r.grid.includes(itemId)).map((r) => r.result.itemId),
    ...(mod.processes ?? [])
      .filter(
        (p) =>
          p.stationItemId === itemId ||
          p.inputs.some((i) => i.itemId === itemId) ||
          p.altInputIds?.includes(itemId)
      )
      .map((p) => p.result.itemId),
  ]);
  return [...new Set(results)].filter((id) => id !== itemId);
}
