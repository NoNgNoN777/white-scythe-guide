import type { ItemGuide, ProcessRecipe } from '../../types/guide';

export const yggdrasilBasinProcesses: ProcessRecipe[] = [];

const FROM_VAULT = 'สุ่มได้จาก Root Vault ชั้น 10 ของ Heartwood';

export const yggdrasilBasinItemGuides: ItemGuide[] = [
  {
    itemId: 'yggdrasil:root_key',
    groupTh: 'ของสำคัญ',
    whatTh: 'กุญแจเปิดตู้สมบัติ Root Vault ใช้ 1 ดอกต่อคน',
    obtain: [
      { method: 'loot', textTh: 'หีบกุญแจ 3 ใบใน Heartwood โซนละ 1 ใบ' },
      { method: 'mob', textTh: 'ชนะ Trial Spawner ได้คนละ 1 ดอกต่อจุด มีห้องต่อสู้ 8 ห้อง และอีก 2 จุดในห้องสมบัติชั้น 10' },
      { method: 'loot', textTh: 'หีบที่ท่าเรือเก่า (Old Landing) มีราว 3 ใน 10 แอ่ง ส่วนท่าเรือร้างไม่มีกุญแจ' },
    ],
    usageTh: ['ลงไปชั้น 10 ของ Heartwood', 'ใช้กุญแจกับ Root Vault เปิดได้คนละ 1 ครั้ง'],
    sceneId: 'root-vault',
    step: 5,
  },
  {
    itemId: 'yggdrasil:expedition_map',
    groupTh: 'ของสำคัญ',
    whatTh: 'แผนที่พาไปหาต้นไม้โลกที่ใกล้คนขายที่สุด',
    obtain: [{ method: 'trade', textTh: 'ซื้อจากนักทำแผนที่ระดับ 3 (Journeyman) ด้วยมรกต 14 เม็ดกับเข็มทิศ 1 อัน บางคนไม่มีขาย' }],
    step: 1,
  },
  {
    itemId: 'yggdrasil:root_splitter',
    groupTh: 'ของหายาก',
    whatTh: 'ขวานเพชร Efficiency V และ Unbreaking III',
    obtain: [{ method: 'loot', textTh: FROM_VAULT }],
    sceneId: 'root-vault',
    step: 6,
  },
  {
    itemId: 'yggdrasil:sapwood_bow',
    groupTh: 'ของหายาก',
    whatTh: 'คันธนู Power IV และ Flame I',
    obtain: [{ method: 'loot', textTh: FROM_VAULT }],
    sceneId: 'root-vault',
    step: 6,
  },
  {
    itemId: 'yggdrasil:boatman_boots',
    groupTh: 'ของหายาก',
    whatTh: 'รองเท้าเพชร Depth Strider III และ Feather Falling IV',
    obtain: [{ method: 'loot', textTh: FROM_VAULT }],
    sceneId: 'root-vault',
    step: 6,
  },
  {
    itemId: 'yggdrasil:yggdrasil_wood',
    groupTh: 'ไม้อิกดราซิล',
    whatTh: 'ไม้จากต้นไม้โลก ติดไฟช้าแต่ไม่กันไฟ ใช้ทำแผ่นไม้ เชื้อเพลิง หรือเผาเป็นถ่าน',
    obtain: [{ method: 'gather', textTh: 'ตัดจากลำต้น ราก หรือกิ่งที่ยังติดกับต้นไม้โลก กิ่งใหญ่ที่หล่นบนพื้นเป็นไม้ Dark Oak' }],
    step: 3,
  },
  {
    itemId: 'yggdrasil:yggdrasil_planks',
    groupTh: 'ไม้อิกดราซิล',
    whatTh: 'แผ่นไม้สีเข้มสำหรับก่อสร้าง',
    obtain: [{ method: 'craft', textTh: 'ไม้อิกดราซิล 1 ท่อน ได้ 4 แผ่น', recipeId: 'yggdrasil-planks' }],
    step: 3,
  },
  {
    itemId: 'yggdrasil:yggdrasil_stairs',
    groupTh: 'ไม้อิกดราซิล',
    whatTh: 'บันไดเข้าชุดกับแผ่นไม้',
    obtain: [{ method: 'craft', textTh: 'แผ่นไม้อิกดราซิล 6 แผ่น ได้ 4 ชิ้น', recipeId: 'yggdrasil-stairs' }],
    step: 3,
  },
];
