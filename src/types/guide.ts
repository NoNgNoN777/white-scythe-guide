export type ModCategory =
  | 'worldgen-temples'
  | 'magic'
  | 'bosses-weapons'
  | 'taming-companions'
  | 'qol';

/** installed = อยู่ในแพ็กแล้ว, planned = ยังไม่อยู่ในแพ็ก */
export type ModStatus = 'installed' | 'planned';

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
  mockupId?: 'ars-spellbook-gui';
  /** บอกที่มาของภาพ แสดงใต้ภาพ */
  captionTh?: string;
  aspectRatio?: string;
  hotspots: HotspotPoint[];
}

export interface MechanicTierIngredient {
  itemId: string;
  count?: number;
}

/** สีประจำระดับบนแผงเลือกระดับ ใช้แยกระดับด้วยตาเท่านั้น ไม่ใช่ระดับความหายากในเกม */
export type TierAccent = 'green' | 'blue' | 'purple' | 'orange';

export interface MechanicTierRow {
  id: string;
  accent?: TierAccent;
  /** ข้อความใต้แผงเป็นเงื่อนไขที่ต้องระวัง แสดงเป็นป้ายแดง */
  isWarning?: boolean;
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

/** ฉากเคลื่อนไหวที่มีอยู่ ใช้ได้ทั้งในขั้นของเส้นทางเล่นและในหน้าไอเทม */
export type SceneId =
  | 'imbuement-chamber'
  | 'source-network'
  | 'enchanting-apparatus'
  | 'storage-lectern'
  | 'rootbank-dock'
  | 'heartwood-door'
  | 'root-vault';

export interface ProgressionStep {
  step: number;
  stage: 'early' | 'mid';
  /** ชื่อสั้นบนปุ่มเลือกขั้น ไม่เกิน 20 ตัวอักษร */
  shortTh: string;
  iconItemId: string;
  titleTh: string;
  summaryTh: string;
  bulletsTh?: string[];
  tipTh?: string;
  recipeIds?: string[];
  flow?: ProgressionFlowNode[];
  structureDiagram?: SceneId;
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
  /** ผลที่ผู้เล่นจะเจอ */
  effectTh: string;
  /** ใส่เฉพาะเมื่อทีมยืนยันเหตุผลแล้ว */
  reasonTh?: string;
}

export interface PlaceGuide {
  /** รหัสที่ใช้กับ /locate เช่น terralith:mage_tower */
  id: string;
  kind: 'biome' | 'structure';
  nameTh: string;
  nameEn: string;
  groupTh: string;
  whereTh?: string;
  descriptionTh?: string;
}

/** วิธีทำที่ไม่ใช่ตารางคราฟต์ 3×3 เช่น เตาเผา หรือแท่นของม็อด */
export interface ProcessRecipe {
  id: string;
  /** ชื่อเครื่องหรือวิธีที่ผู้เล่นเห็น */
  stationTh: string;
  /** ไอเทมของเครื่องนั้น ถ้ามีในทะเบียน */
  stationItemId?: string;
  /** ของที่ใส่ทั้งหมด ชิ้นแรกคือชิ้นหลัก */
  inputs: { itemId: string; count: number }[];
  /** ใช้แทนชิ้นแรกได้ */
  altInputIds?: string[];
  noteTh?: string;
  result: { itemId: string; count?: number };
}

export type ObtainMethod = 'craft' | 'process' | 'loot' | 'trade' | 'mob' | 'gather';

export interface ItemObtain {
  method: ObtainMethod;
  /** ประโยคเดียว บอกว่าได้มาจากไหน */
  textTh: string;
  /** ต้องมีเมื่อ method เป็น craft */
  recipeId?: string;
  /** ต้องมีเมื่อ method เป็น process */
  processId?: string;
}

/** เนื้อหาหน้าไอเทม 1 ชิ้น */
export interface ItemGuide {
  itemId: string;
  groupTh: string;
  /** ประโยคเดียว ตอบว่า "ชิ้นนี้เอาไว้ทำอะไร" */
  whatTh: string;
  obtain: ItemObtain[];
  /** วิธีใช้ทีละข้อ */
  usageTh?: string[];
  sceneId?: SceneId;
  /** ขั้นในเส้นทางเล่นของม็อดเดียวกันที่พูดถึงของชิ้นนี้ */
  step?: number;
}

/** บทในเส้นทางเล่นของทั้งแพ็ก (หน้าแรก) */
export interface PackChapter {
  id: string;
  titleTh: string;
  iconItemId: string;
  introTh: string;
  /** ใส่เมื่อบทนี้พูดถึงม็อดที่ยังไม่อยู่ในแพ็ก */
  planned?: boolean;
  tasks: { labelTh: string; to: string }[];
  /** วิธีทำทีละข้อ แยกตามโปรแกรม ใช้ในโหนดติดตั้ง */
  howTo?: { titleTh: string; stepsTh: string[] }[];
  notesTh?: string[];
}

export interface ModCommandTip {
  command: string;
  descriptionTh: string;
}

export interface ModGuide {
  slug: string;
  status: ModStatus;
  packwizFile?: string;
  version?: string;
  name: string;
  thaiSubtitle: string;
  /** บรรทัดเดียวใต้ชื่อบนการ์ด ไม่เกิน 50 ตัวอักษร */
  taglineTh: string;
  /** ไอคอนของม็อดบนการ์ดและหัวหน้า */
  iconItemId: string;
  /** รหัสสถานที่ใน PLACE_IMAGES ที่ใช้เป็นภาพหัว ถ้ามี */
  coverPlaceId?: string;
  /** ภาพหัวของม็อดที่ทีมทำเอง ใช้แทน coverPlaceId */
  coverImage?: { src: string; captionTh: string };
  category: ModCategory;
  badges: OverrideBadgeType[];
  summaryTh: string;
  highlightsTh: string[];
  overrides: PackOverrideDiff[];
  recipes: CraftingRecipeGuide[];
  processes?: ProcessRecipe[];
  itemGuides?: ItemGuide[];
  progressionSteps?: ProgressionStep[];
  spellCombos?: SpellCombo[];
  tierShowcases?: InteractiveTierShowcase[];
  interactiveGuides: InteractiveHotspotGuide[];
  places?: PlaceGuide[];
  commands?: ModCommandTip[];
  coopTipsTh?: string[];
}
