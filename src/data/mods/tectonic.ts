import type { ModGuide } from '../../types/guide';

export const tectonicGuide: ModGuide = {
  slug: 'tectonic',
  status: 'installed',
  packwizFile: 'mods/tectonic.pw.toml',
  version: '3.0.28',
  name: 'Tectonic',
  thaiSubtitle: 'ภูเขาสูงใหญ่ • แม่น้ำใต้ดินพายเรือผ่านได้ • อุโมงค์ลาวา',
  taglineTh: 'ภูเขาสูงขึ้น แม่น้ำลอดใต้ภูเขา',
  iconItemId: 'minecraft:stone',
  category: 'worldgen-temples',
  badges: ['config-changed'],
  summaryTh:
    'เปลี่ยนรูปร่างแผ่นดินทั้งโลก ให้มีเทือกเขาสูง ทวีปใหญ่ และแม่น้ำที่ไหลลอดใต้ภูเขา ไม่ได้เพิ่มไบโอมหรือไอเทม แต่เป็นโครงของโลกที่ม็อดไบโอมตัวอื่นวางอยู่บนนั้น',
  highlightsTh: [
    'แม่น้ำใต้ดินไหลต่อเนื่องใต้เทือกเขา นั่งเรือลอดไปอีกฝั่งได้โดยไม่ต้องปีน',
    'บางช่วงของแม่น้ำใต้ดินมีโคมไฟแขวน ใช้เป็นจุดสังเกตได้',
    'ก้นโลกมีอุโมงค์ลาวา ขุดลึกแล้วควรเปิดทางทีละช่อง',
    'มีเสาหินสูงในป่าดิบ เนินทุ่งหญ้า และเกาะกลางทะเล',
  ],
  overrides: [
    {
      type: 'config',
      filePath: 'config/tectonic.json',
      titleTh: 'ความสูงของแผ่นดิน',
      beforeTh: 'vertical_scale = 1.125',
      afterTh: 'vertical_scale = 1.3',
      effectTh: 'พื้นดินเหนือระดับน้ำทะเลสูงขึ้นราว 16% เช่น เนินสูง 100 บล็อกกลายเป็นราว 116 บล็อก',
    },
    {
      type: 'config',
      filePath: 'config/tectonic.json',
      titleTh: 'ความสูงเสริมของภูเขา',
      beforeTh: 'elevation_boost = 0',
      afterTh: 'elevation_boost = 0.1',
      effectTh: 'ภูเขาและที่ราบสูงถูกยืดขึ้นมากกว่าที่ราบ',
    },
    {
      type: 'config',
      filePath: 'config/tectonic.json',
      titleTh: 'สัดส่วนทะเลกับแผ่นดิน',
      beforeTh: 'ocean_offset = -0.8',
      afterTh: 'ocean_offset = -0.6',
      effectTh: 'ทะเลน้อยลงและแผ่นดินมากขึ้น ทะเลลึกยังมีอยู่',
    },
  ],
  recipes: [],
  interactiveGuides: [],
  coopTipsTh: [
    'พกเรือติดตัวคนละลำ เจอแม่น้ำใต้ดินแล้วใช้เป็นทางลัดข้ามเทือกเขาได้ทั้งทีม',
    'จดพิกัดปากแม่น้ำทั้งสองฝั่งไว้ ใช้เป็นเส้นทางประจำระหว่างฐานได้',
  ],
};
