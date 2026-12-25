import type { ModGuide } from '../../types/guide';
import { yungsCaveBiomesItemGuides, yungsCaveBiomesProcesses } from '../item-guides/yungs-cave-biomes';

export const yungsCaveBiomesGuide: ModGuide = {
  slug: 'yungs-cave-biomes',
  status: 'installed',
  packwizFile: 'mods/yungs-cave-biomes.pw.toml',
  version: '3.1.1',
  name: "YUNG's Cave Biomes",
  thaiSubtitle: 'ถ้ำน้ำแข็ง • ถ้ำทะเลทรายโบราณ • พายุทรายใต้ดิน',
  taglineTh: 'ถ้ำน้ำแข็งกับถ้ำทะเลทรายโบราณ',
  iconItemId: 'yungscavebiomes:prickly_peach',
  coverPlaceId: 'yungscavebiomes:frosted_caves',
  category: 'worldgen-temples',
  badges: ['config-changed'],
  summaryTh:
    'เพิ่มไบโอมถ้ำ 2 แบบที่มีสภาพแวดล้อมและสิ่งมีชีวิตของตัวเอง ถ้ำน้ำแข็ง (Frosted Caves) อยู่ใต้พื้นที่หนาว ส่วนถ้ำโบราณ (Lost Caves) อยู่ใต้พื้นที่ร้อนแห้งแล้งและมีพายุทราย',
  highlightsTh: [
    'Frosted Caves: ระวัง Ice Cube เลือด 32 ที่กระโจนใส่ผู้เล่น มันหนี Magma Cube และ Blaze',
    'Lost Caves: พายุทรายเกิดทุก 20–40 นาที ครั้งละ 2–10 นาที ระหว่างนั้นเดินช้าและมุมมองแคบลง',
    'Sand Snapper ไม่ใช่ศัตรู ถือ Prickly Peach คลิกขวาป้อน แล้วมันเป็นมิตร 3 นาทีและขุดของมาให้ 1 ชิ้น ป้อนซ้ำได้ทุก 1 นาที',
    'อย่าคลิกขวา Sand Snapper ด้วยของอื่น เช่น ดาบ มันจะเอาไปฝังทราย 1 ชิ้น ตามไปดูว่าฝังตรงไหนแล้วใช้แปรง (Brush) ปัดเอาคืน ถ้าทุบบล็อกนั้นของจะหาย',
    'ของที่ Sand Snapper ขุดได้คือ Hourglass Sherd, Clock Sherd, แผ่นลายเกราะ Ancient, มรกต, อิฐ หรือไม้แท่ง',
  ],
  overrides: [
    {
      type: 'config',
      filePath: 'config/yungscavebiomes-neoforge-1_21_1.toml',
      titleTh: 'อนุภาคเสริมตอนพายุทราย',
      beforeTh: 'Render Extra Particles During Sandstorms = true',
      afterTh: 'Render Extra Particles During Sandstorms = false',
      effectTh: 'พายุทรายวาดอนุภาคน้อยลง ส่วนระยะเวลาและผลต่อผู้เล่นเท่าเดิม',
    },
  ],
  itemGuides: yungsCaveBiomesItemGuides,
  processes: yungsCaveBiomesProcesses,
  recipes: [
    {
      id: 'ancient-armor-trim',
      titleTh: 'คัดลอกแผ่นลายเกราะ Ancient',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3',
      calloutTh: 'แผ่นลาย ×1 + Ancient Sandstone ×1 + เพชร ×7 → ได้แผ่นลาย 2 แผ่น',
      grid: [
        'minecraft:diamond', 'yungscavebiomes:ancient_armor_trim_smithing_template', 'minecraft:diamond',
        'minecraft:diamond', 'yungscavebiomes:ancient_sandstone', 'minecraft:diamond',
        'minecraft:diamond', 'minecraft:diamond', 'minecraft:diamond',
      ],
      result: { itemId: 'yungscavebiomes:ancient_armor_trim_smithing_template', count: 2 },
    },
    {
      id: 'ancient-sandstone',
      titleTh: 'หินทรายโบราณ (Ancient Sandstone)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ / ช่องคราฟต์ 2×2',
      calloutTh: 'ทรายโบราณ ×4 → ได้ 1 ก้อน',
      grid: [
        'yungscavebiomes:ancient_sand', 'yungscavebiomes:ancient_sand', null,
        'yungscavebiomes:ancient_sand', 'yungscavebiomes:ancient_sand', null,
        null, null, null,
      ],
      result: { itemId: 'yungscavebiomes:ancient_sandstone', count: 1 },
    },
  ],
  interactiveGuides: [],
  places: [
    { id: 'yungscavebiomes:frosted_caves', kind: 'biome', nameTh: 'ถ้ำน้ำแข็ง', nameEn: 'Frosted Caves', groupTh: 'ถ้ำ', whereTh: 'ใต้พื้นที่หนาวจัด', descriptionTh: 'มีแท่งน้ำแข็งย้อย (Icicle), Creeping Ice, Frost Lily และ Ice Cube ผลของ Frost ทำให้เดินช้าและเสียเลือดต่อเนื่อง' },
    { id: 'yungscavebiomes:lost_caves', kind: 'biome', nameTh: 'ถ้ำโบราณ', nameEn: 'Lost Caves', groupTh: 'ถ้ำ', whereTh: 'ใต้พื้นที่ร้อน แห้ง และลึกเข้าไปในแผ่นดิน', descriptionTh: 'มีทรายโบราณ กระบองเพชร Prickly Peach และ Sand Snapper ผลของ Buffeted ทำให้เดินช้าและมุมมองแคบ' },
  ],
  coopTipsTh: [
    'ให้คนหนึ่งป้อน Prickly Peach แก่ Sand Snapper ส่วนคนอื่นคอยเก็บของที่มันขุดขึ้นมา',
    'Sand Snapper ที่มุดทรายอยู่ตีไม่เข้า รอให้มันขึ้นมาเองดีกว่าไล่ขุด',
  ],
};
