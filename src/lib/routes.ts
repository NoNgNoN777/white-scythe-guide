/** ส่วนของหน้าแรกและหน้าม็อดที่ลิงก์ตรงได้ */
export const HOME_SECTIONS = ['start', 'mods', 'places', 'pack-changes'] as const;
export const MOD_SECTIONS = [
  'about', 'steps', 'items', 'places', 'spells', 'diagrams', 'pack-changes', 'tips',
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number];
export type ModSection = (typeof MOD_SECTIONS)[number];

export type Route =
  | { page: 'home'; section?: HomeSection; chapter?: string }
  | { page: 'mod'; slug: string; section?: ModSection; step?: number }
  | { page: 'item'; slug: string; itemName: string }
  | { page: 'not-found' };

const includes = <T extends string>(list: readonly T[], value: string): value is T =>
  (list as readonly string[]).includes(value);

/** ลิงก์เดิม #/ และ #/mod/<slug> ต้องใช้ได้เหมือนเดิม */
export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#?\/?/, '').split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'home' };

  if (parts[0] === 'chapter' && parts.length === 2) {
    return { page: 'home', section: 'start', chapter: parts[1] };
  }
  if (parts.length === 1 && includes(HOME_SECTIONS, parts[0])) {
    return { page: 'home', section: parts[0] };
  }
  if (parts[0] === 'mod' && parts[1]) {
    const [, slug, kind, id] = parts;
    if (!kind) return { page: 'mod', slug };
    if (parts.length === 3 && includes(MOD_SECTIONS, kind)) return { page: 'mod', slug, section: kind };
    if (parts.length === 4 && kind === 'step' && /^\d+$/.test(id)) {
      return { page: 'mod', slug, section: 'steps', step: Number(id) };
    }
    if (parts.length === 4 && kind === 'item') return { page: 'item', slug, itemName: id };
  }
  return { page: 'not-found' };
}
