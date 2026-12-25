import type { PackChapter } from '../types/guide';

/** ลำดับแนะนำของทั้งแพ็ก เล่นข้ามบทได้ */
export const PACK_CHAPTERS: PackChapter[] = [
  {
    id: 'start',
    titleTh: 'ออกเดินทาง',
    iconItemId: 'yggdrasil:expedition_map',
    introTh: 'แผ่นดินในแพ็กนี้สูงและกว้างกว่าปกติ หาหมู่บ้านที่มีกำแพงเป็นที่พักแรก แล้วพกเรือไว้ข้ามภูเขาทางแม่น้ำใต้ดิน',
    tasks: [
      { labelTh: 'หาหมู่บ้านมีกำแพงในทุ่งราบ', to: '#/mod/terralith/places' },
      { labelTh: 'รู้จักแม่น้ำใต้ดิน', to: '#/mod/tectonic' },
    ],
  },
  {
    id: 'biomes',
    titleTh: 'เสบียงและหมู่บ้าน',
    iconItemId: 'biomeswevegone:blueberry_pie',
    introTh: 'ไบโอมใหม่มีพืช อาหาร และหมู่บ้าน 6 สไตล์ เก็บเสบียงไว้ก่อนลงถ้ำ ระวังทรายดูดในพื้นที่ทราย',
    tasks: [
      { labelTh: 'ทำพายบลูเบอร์รี', to: '#/mod/oh-the-biomes-weve-gone/item/blueberry_pie' },
      { labelTh: 'ตามหาหมู่บ้าน 6 สไตล์', to: '#/mod/oh-the-biomes-weve-gone/places' },
    ],
  },
  {
    id: 'caves',
    titleTh: 'ลงถ้ำ',
    iconItemId: 'yungscavebiomes:prickly_peach',
    introTh: 'ใต้พื้นที่หนาวมีถ้ำน้ำแข็ง ใต้พื้นที่ร้อนมีถ้ำโบราณที่มีพายุทราย ในนั้นมี Sand Snapper ที่ช่วยขุดของให้ได้',
    tasks: [
      { labelTh: 'ผูกมิตรกับ Sand Snapper', to: '#/mod/yungs-cave-biomes/item/prickly_peach' },
      { labelTh: 'ดูถ้ำทั้งสองแบบ', to: '#/mod/yungs-cave-biomes/places' },
    ],
  },
  {
    id: 'basin',
    titleTh: 'ตามหาต้นไม้โลก',
    iconItemId: 'yggdrasil:yggdrasil_wood',
    introTh: 'หาแผนที่จากนักทำแผนที่แล้วออกตามหาแอ่งต้นไม้โลก ถ้าแอ่งนั้นมีเมืองท่า Rootbank ให้แวะอ่านสมุดคนเรือ อาจได้กุญแจดอกแรกจากท่าเรือเก่า',
    tasks: [
      { labelTh: 'หาแผนที่และแอ่งต้นไม้โลก', to: '#/mod/yggdrasil-basin/step/1' },
      { labelTh: 'พายเรือไปท่าเรือเก่า', to: '#/mod/yggdrasil-basin/step/2' },
    ],
  },
  {
    id: 'heartwood',
    titleTh: 'บุก Heartwood',
    iconItemId: 'yggdrasil:root_key',
    introTh: 'ดันเจี้ยน 10 ชั้นในลำต้น สู้ผ่าน 8 ห้อง เก็บกุญแจให้ครบทีม แล้วฝ่าตัวเฝ้าห้องสมบัติชั้นล่างสุดไปเปิดตู้ได้คนละครั้ง',
    tasks: [
      { labelTh: 'หาทางเข้าลำต้น', to: '#/mod/yggdrasil-basin/step/4' },
      { labelTh: 'เก็บกุญแจให้ครบทีม', to: '#/mod/yggdrasil-basin/item/root_key' },
      { labelTh: 'เปิดตู้สมบัติ Root Vault', to: '#/mod/yggdrasil-basin/step/5' },
    ],
  },
  {
    id: 'magic',
    titleTh: 'เรียนเวทมนตร์',
    iconItemId: 'ars_nouveau:novice_spell_book',
    planned: true,
    introTh: 'ทำสมุดเวทเล่มแรก กลั่น Source Gem แล้วเรียนคาถาใหม่ทีละอัน',
    tasks: [
      { labelTh: 'ทำสมุดเวทเล่มแรก', to: '#/mod/ars-nouveau/item/novice_spell_book' },
      { labelTh: 'กลั่น Source Gem', to: '#/mod/ars-nouveau/item/source_gem' },
      { labelTh: 'ตั้งโต๊ะเรียนคาถา', to: '#/mod/ars-nouveau/step/3' },
    ],
  },
];
