export type ModCategory =
  | 'worldgen-temples'
  | 'magic'
  | 'bosses-weapons'
  | 'taming-companions'
  | 'qol';

export type OverrideBadgeType =
  | 'custom-mod'
  | 'kubejs-recipe'
  | 'config-changed';

export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic';

export interface ItemDef {
  id: string;
  nameTh: string;
  nameEn: string;
  modName: string;
  icon?: string;
  smoothIcon?: boolean;
  rarity?: ItemRarity;
  loreTh?: string[];
}

export interface CraftingStepNote {
  slotIndices: number[];
  noteTh: string;
}

export interface CraftingRecipeGuide {
  id: string;
  titleTh: string;
  station: 'crafting_3x3' | 'enchanting_apparatus' | 'ritual' | 'custom';
  stationLabelTh?: string;
  isKubeJsModified?: boolean;
  overrideNoteTh?: string;
  /** Short bottom callout pill matching the reference video style */
  calloutTh?: string;
  /** 9-slot 3×3 grid (null = empty) */
  grid: (string | null)[];
  /** Original mod recipe for Before/After diff toggle */
  originalGrid?: (string | null)[];
  result: { itemId: string; count?: number };
  stepNotesTh?: CraftingStepNote[];
}

export interface HotspotPoint {
  id: string;
  step: number;
  x: number;
  y: number;
  titleTh: string;
  descriptionTh: string;
  highlightArea?: { x: number; y: number; w: number; h: number };
}

export interface InteractiveHotspotGuide {
  id: string;
  titleTh: string;
  subtitleTh?: string;
  image?: string;
  mockupId?: 'heartwood-cross-section' | 'ars-spellbook-gui';
  aspectRatio?: string;
  hotspots: HotspotPoint[];
}

export interface MechanicTierIngredient {
  itemId: string;
  count?: number;
}

export interface MechanicTierRow {
  id: string;
  badgeLabel: string;
  titleTh: string;
  subtitleTh: string;
  calloutTh: string;
  previewItemId?: string;
  previewIngredients?: MechanicTierIngredient[];
}

export interface InteractiveTierShowcase {
  id: string;
  titleTh: string;
  subtitleTh?: string;
  previewItemId: string;
  previewIngredients: MechanicTierIngredient[];
  rows: MechanicTierRow[];
}

export interface ProgressionFlowNode {
  labelTh: string;
  subTh?: string;
  itemId?: string;
}

export interface ProgressionCompanion {
  name: string;
  roleTh: string;
  itemId: string;
  descTh: string;
}

export interface ProgressionStep {
  step: number;
  stage: 'early' | 'mid';
  titleTh: string;
  summaryTh: string;
  bulletsTh?: string[];
  tipTh?: string;
  recipeId?: string;
  extraRecipeId?: string;
  flow?: ProgressionFlowNode[];
  structureDiagram?:
    | 'imbuement-chamber'
    | 'source-network'
    | 'enchanting-apparatus'
    | 'rootbank-dock'
    | 'heartwood-door'
    | 'root-vault';
  checklistTh?: { titleTh: string; detailTh: string }[];
  companions?: ProgressionCompanion[];
  companionsTitleTh?: string;
}

export interface SpellComboGlyph {
  name: string;
  role: 'Form' | 'Effect' | 'Augment';
  iconPath: string;
}

export interface SpellCombo {
  id: string;
  nameTh: string;
  category: 'mining' | 'explore' | 'combat' | 'coop';
  tierLabel: string;
  glyphs: SpellComboGlyph[];
  descriptionTh: string;
  upgradeTipTh?: string;
}

export interface PackOverrideDiff {
  type: 'kubejs' | 'config';
  filePath: string;
  titleTh: string;
  beforeTh: string;
  afterTh: string;
  reasonTh: string;
}

export interface ModCommandTip {
  command: string;
  descriptionTh: string;
}

export interface ModGuide {
  slug: string;
  packwizFile?: string;
  version?: string;
  name: string;
  thaiSubtitle: string;
  category: ModCategory;
  badges: OverrideBadgeType[];
  summaryTh: string;
  highlightsTh: string[];
  featuredItems?: string[];
  overrides: PackOverrideDiff[];
  recipes: CraftingRecipeGuide[];
  progressionSteps?: ProgressionStep[];
  spellCombos?: SpellCombo[];
  tierShowcases?: InteractiveTierShowcase[];
  interactiveGuides: InteractiveHotspotGuide[];
  commands?: ModCommandTip[];
  coopTipsTh?: string[];
}
