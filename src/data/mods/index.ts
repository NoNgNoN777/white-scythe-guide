import type { ModGuide } from '../../types/guide';
import { yggdrasilBasinGuide } from './yggdrasil-basin';
import { terralithGuide } from './terralith';
import { ohTheBiomesWeveGoneGuide } from './oh-the-biomes-weve-gone';
import { yungsCaveBiomesGuide } from './yungs-cave-biomes';
import { tectonicGuide } from './tectonic';
import { geophilicGuide } from './geophilic';
import { arsNouveauGuide } from './ars-nouveau';

export const ALL_MODS: ModGuide[] = [
  yggdrasilBasinGuide,
  terralithGuide,
  ohTheBiomesWeveGoneGuide,
  yungsCaveBiomesGuide,
  tectonicGuide,
  geophilicGuide,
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
