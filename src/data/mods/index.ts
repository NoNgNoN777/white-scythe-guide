import type { ModGuide } from '../../types/guide';
import { yggdrasilBasinGuide } from './yggdrasil-basin';
import { arsNouveauGuide } from './ars-nouveau';

export const ALL_MODS: ModGuide[] = [
  yggdrasilBasinGuide,
  arsNouveauGuide,
];

export function getModBySlug(slug: string): ModGuide | undefined {
  return ALL_MODS.find((mod) => mod.slug === slug);
}

export function isPackCustomizedMod(mod: ModGuide): boolean {
  return (
    mod.badges.includes('kubejs-recipe') ||
    mod.badges.includes('config-changed') ||
    mod.overrides.length > 0
  );
}
