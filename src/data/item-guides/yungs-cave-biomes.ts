import type { ItemGuide, ProcessRecipe } from '../../types/guide';

export const yungsCaveBiomesProcesses: ProcessRecipe[] = [];

export const yungsCaveBiomesItemGuides: ItemGuide[] = [
  {
    itemId: 'yungscavebiomes:prickly_peach',
    groupTh: 'ของจากถ้ำโบราณ',
    whatTh: 'ให้ Sand Snapper กิน แล้วมันจะเป็นมิตร 3 นาทีและขุดของมาให้ 1 ชิ้น',
    obtain: [{ method: 'gather', textTh: 'เก็บจากกระบองเพชร Prickly Peach ในถ้ำโบราณ (Lost Caves)' }],
    usageTh: [
      'ถือไว้ รอให้ Sand Snapper โผล่ขึ้นจากทราย แล้วคลิกขวาป้อน อย่าโยนลงพื้นให้กิน แบบนั้นมันไม่ขุดของให้',
      'ป้อน 1 ลูกได้ของ 1 ชิ้น ป้อนซ้ำได้ทุก 1 นาที',
      'อย่าคลิกขวามันด้วยของอื่น เช่น ดาบ มันจะเอาไปฝังทราย 1 ชิ้น ตามไปดูว่าฝังตรงไหนแล้วใช้แปรง (Brush) ปัดเอาคืน ถ้าทุบบล็อกนั้นของจะหาย',
    ],
  },
  {
    itemId: 'yungscavebiomes:ancient_sand',
    groupTh: 'ของจากถ้ำโบราณ',
    whatTh: 'ใช้ทำหินทรายโบราณ',
    obtain: [{ method: 'gather', textTh: 'ขุดจากพื้นในถ้ำโบราณ (Lost Caves)' }],
  },
  {
    itemId: 'yungscavebiomes:ancient_sandstone',
    groupTh: 'ของจากถ้ำโบราณ',
    whatTh: 'ใช้คัดลอกแผ่นลายเกราะ Ancient',
    obtain: [{ method: 'craft', textTh: 'ทรายโบราณ 4 ก้อน', recipeId: 'ancient-sandstone' }],
  },
  {
    itemId: 'yungscavebiomes:ancient_armor_trim_smithing_template',
    groupTh: 'ของจากถ้ำโบราณ',
    whatTh: 'ใส่ลาย Ancient บนเกราะที่โต๊ะตีเหล็ก',
    obtain: [
      { method: 'mob', textTh: 'Sand Snapper ที่เป็นมิตรมีโอกาสขุดมาให้' },
      { method: 'craft', textTh: 'มีแผ่นแรกแล้วคัดลอกเพิ่มได้ ใช้เพชร 7 เม็ด', recipeId: 'ancient-armor-trim' },
    ],
  },
];
