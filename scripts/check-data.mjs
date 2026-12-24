// ตรวจข้อมูลคู่มือ: ลิงก์ สูตร ไอเทม และฉากที่อ้างถึงต้องมีจริง
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false } });
const load = (p) => server.ssrLoadModule(p);
const errors = [];
const err = (m) => errors.push(m);

try {
  const { ALL_MODS } = await load('/src/data/mods/index.ts');
  const { ITEMS } = await load('/src/data/items.ts');
  const { PLACE_IMAGES } = await load('/src/data/placeImages.ts');
  const { PACK_CHAPTERS } = await load('/src/data/chapters.ts');
  const itemOwner = new Map();
  const short = (id) => id.split(':')[1];
  const needItem = (id, where) => ITEMS[id] || err(`${where}: ไม่มีไอเทม ${id} ใน items.ts`);

  for (const item of Object.values(ITEMS)) {
    if (item.icon && !fs.existsSync(path.join('public', item.icon))) err(`${item.id}: ไม่พบไฟล์ภาพ ${item.icon}`);
  }

  for (const mod of ALL_MODS) {
    const m = mod.slug;
    const recipes = new Map(mod.recipes.map((r) => [r.id, r]));
    const processes = new Map((mod.processes ?? []).map((p) => [p.id, p]));
    const guides = mod.itemGuides ?? [];
    const guideIds = new Set(guides.map((g) => g.itemId));
    const steps = new Set((mod.progressionSteps ?? []).map((s) => s.step));

    needItem(mod.iconItemId, `${m} iconItemId`);
    if ([...mod.taglineTh].length > 50) err(`${m}: taglineTh ยาวเกิน 50`);
    if (mod.coverPlaceId && !PLACE_IMAGES[mod.coverPlaceId]) err(`${m}: ไม่มีภาพ ${mod.coverPlaceId}`);
    if (recipes.size !== mod.recipes.length) err(`${m}: รหัสสูตรซ้ำ`);
    if (guideIds.size !== guides.length) err(`${m}: หน้าไอเทมซ้ำ`);
    if (new Set(guides.map((g) => short(g.itemId))).size !== guides.length) err(`${m}: ชื่อท้ายรหัสไอเทมซ้ำ ลิงก์จะชนกัน`);

    for (const r of mod.recipes) {
      if (r.grid.length !== 9) err(`${m}/${r.id}: ตารางต้องมี 9 ช่อง`);
      r.grid.forEach((id) => id && needItem(id, `${m}/${r.id}`));
      needItem(r.result.itemId, `${m}/${r.id}`);
      if (!guideIds.has(r.result.itemId)) err(`${m}/${r.id}: ผลลัพธ์ไม่มีหน้าไอเทม`);
    }
    for (const p of processes.values()) {
      [p.stationItemId, ...(p.altInputIds ?? []), ...p.inputs.map((i) => i.itemId), p.result.itemId]
        .forEach((id) => id && needItem(id, `${m}/${p.id}`));
      if (!guideIds.has(p.result.itemId)) err(`${m}/${p.id}: ผลลัพธ์ไม่มีหน้าไอเทม`);
    }
    for (const g of guides) {
      const w = `${m}/${g.itemId}`;
      needItem(g.itemId, w);
      if (itemOwner.has(g.itemId)) err(`${w}: มีหน้าอยู่แล้วใน ${itemOwner.get(g.itemId)}`);
      itemOwner.set(g.itemId, m);
      if (!g.obtain.length) err(`${w}: ไม่บอกว่าได้มาจากไหน`);
      for (const o of g.obtain) {
        const target = o.method === 'craft' ? recipes.get(o.recipeId) : o.method === 'process' ? processes.get(o.processId) : undefined;
        if ((o.method === 'craft' || o.method === 'process') && target?.result.itemId !== g.itemId) err(`${w}: สูตรที่อ้างไม่มีหรือไม่ได้ของชิ้นนี้`);
      }
      if (g.step && !steps.has(g.step)) err(`${w}: ไม่มีขั้น ${g.step}`);
    }
    for (const s of mod.progressionSteps ?? []) {
      needItem(s.iconItemId, `${m} ขั้น ${s.step}`);
      if ([...s.shortTh].length > 20) err(`${m} ขั้น ${s.step}: shortTh ยาวเกิน 20`);
      (s.recipeIds ?? []).forEach((id) => recipes.has(id) || err(`${m} ขั้น ${s.step}: ไม่มีสูตร ${id}`));
    }
  }

  const { parseRoute } = await load('/src/lib/routes.ts');
  for (const c of PACK_CHAPTERS) {
    needItem(c.iconItemId, `บท ${c.id}`);
    for (const t of c.tasks) {
      const route = parseRoute(t.to);
      const slug = route.slug;
      const mod = ALL_MODS.find((x) => x.slug === slug);
      const ok = mod && (route.page === 'item' ? mod.itemGuides?.some((g) => short(g.itemId) === route.itemName)
        : route.step !== undefined ? mod.progressionSteps?.some((s) => s.step === route.step)
        : route.section !== 'places' || mod.places?.length);
      if (!ok) err(`บท ${c.id}: ลิงก์เสีย ${t.to}`);
      if (mod && Boolean(c.planned) !== (mod.status === 'planned')) err(`บท ${c.id}: planned ไม่ตรงกับสถานะ ${slug}`);
    }
  }
  const total = ALL_MODS.reduce((n, m) => n + (m.itemGuides?.length ?? 0), 0);
  console.log(`ม็อด ${ALL_MODS.length} · หน้าไอเทม ${total} · บท ${PACK_CHAPTERS.length}`);
} finally {
  await server.close();
}
errors.forEach((e) => console.error(`❌ ${e}`));
console.log(`errors: ${errors.length}`);
process.exit(errors.length ? 1 : 0);
