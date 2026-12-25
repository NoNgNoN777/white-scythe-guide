import type { ItemGuide, ProcessRecipe } from '../../types/guide';

export const ohTheBiomesWeveGoneProcesses: ProcessRecipe[] = [
  {
    id: 'cooked-oddion-bulb',
    stationTh: 'ย่างในเตาเผา เตารมควัน หรือกองไฟ',
    inputs: [{ itemId: 'biomeswevegone:oddion_bulb', count: 1 }],
    result: { itemId: 'biomeswevegone:cooked_oddion_bulb', count: 1 },
  },
];

export const ohTheBiomesWeveGoneItemGuides: ItemGuide[] = [
  {
    itemId: 'biomeswevegone:blueberry_pie',
    groupTh: 'อาหาร',
    whatTh: 'ของกินทำง่าย ใช้ช่องคราฟต์ในกระเป๋าได้เลย',
    obtain: [{ method: 'craft', textTh: 'บลูเบอร์รี น้ำตาล และไข่ วางตรงไหนก็ได้', recipeId: 'blueberry-pie' }],
  },
  {
    itemId: 'biomeswevegone:green_apple_pie',
    groupTh: 'อาหาร',
    whatTh: 'ของกินทำง่าย ใช้ช่องคราฟต์ในกระเป๋าได้เลย',
    obtain: [{ method: 'craft', textTh: 'แอปเปิลเขียว น้ำตาล และไข่ วางตรงไหนก็ได้', recipeId: 'green-apple-pie' }],
  },
  {
    itemId: 'biomeswevegone:allium_oddion_soup',
    groupTh: 'อาหาร',
    whatTh: 'ซุปจากหัวออดเดียนย่าง',
    obtain: [{ method: 'craft', textTh: 'หัวออดเดียนสุก 2 หัวกับชาม 1 ใบ', recipeId: 'allium-oddion-soup' }],
  },
  {
    itemId: 'biomeswevegone:blueberries',
    groupTh: 'วัตถุดิบ',
    whatTh: 'ใช้ทำพายบลูเบอร์รี',
    obtain: [{ method: 'gather', textTh: 'เก็บจากพุ่มบลูเบอร์รี ขึ้นในหลายไบโอม เช่น ป่าแม่มดร่ำไห้ และป่าซิกา' }],
  },
  {
    itemId: 'biomeswevegone:green_apple',
    groupTh: 'วัตถุดิบ',
    whatTh: 'ใช้ทำพายแอปเปิลเขียว',
    obtain: [{ method: 'gather', textTh: 'เก็บจากต้นสกายริสในหุบเขาสกายริส (Skyris Vale)' }],
  },
  {
    itemId: 'biomeswevegone:oddion_bulb',
    groupTh: 'วัตถุดิบ',
    whatTh: 'ย่างแล้วใช้ทำซุปออดเดียน',
    obtain: [{ method: 'mob', textTh: 'ล้มออดเดียน (Oddion) ได้ตัวละ 1–2 หัว พบเฉพาะไบโอม Allium Shrubland' }],
  },
  {
    itemId: 'biomeswevegone:cooked_oddion_bulb',
    groupTh: 'วัตถุดิบ',
    whatTh: 'ใช้ทำซุปออดเดียน',
    obtain: [{ method: 'process', textTh: 'ย่างหัวออดเดียนดิบ', processId: 'cooked-oddion-bulb' }],
  },
];
