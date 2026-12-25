# วิธีเพิ่มม็อดใหม่เข้าเว็บคู่มือ

ม็อดใหม่เพิ่มด้วยไฟล์ข้อมูลอย่างเดียว ไม่ต้องแก้หน้าเว็บ หน้าม็อด หน้าไอเทม การ์ดหน้าแรก และช่องค้นหาสร้างจากข้อมูลให้เอง

ตัวอย่างข้างล่างใช้ม็อดสมมติ `my-mod` คัดลอกไปแล้วเปลี่ยนชื่อได้เลย

## 1. ลงทะเบียนไอเทม ใน `src/data/items.ts`

```ts
  'mymod:magic_dust': {
    id: 'mymod:magic_dust',
    nameTh: 'ผงเวท',
    nameEn: 'Magic Dust',
    modName: 'My Mod',
  },
```

- ใส่ `icon: './assets/items/mymod/magic_dust.png'` เมื่อมีภาพ ไม่ใส่จะแสดงเป็นตัวย่อ
- ก่อนคัดลอกภาพจากไฟล์ม็อดเข้า repo ต้องถามเจ้าของเว็บก่อน

## 2. สร้าง `src/data/mods/my-mod.ts`

```ts
import type { ModGuide } from '../../types/guide';

export const myModGuide: ModGuide = {
  slug: 'my-mod',
  status: 'planned', // อยู่ในแพ็กแล้วใช้ 'installed' และใส่ packwizFile กับ version
  name: 'My Mod',
  thaiSubtitle: 'ม็อดตัวอย่าง',
  taglineTh: 'บอกใน 1 บรรทัดว่าม็อดนี้ทำอะไร', // ไม่เกิน 50 ตัวอักษร
  iconItemId: 'mymod:magic_dust',
  category: 'magic',
  badges: [],
  summaryTh: 'ย่อหน้าแนะนำม็อด',
  highlightsTh: ['จุดเด่นข้อแรก'],
  overrides: [],
  interactiveGuides: [],
  recipes: [
    {
      id: 'magic-dust',
      titleTh: 'ผงเวท (Magic Dust)',
      station: 'crafting_3x3',
      grid: ['minecraft:book', null, null, null, null, null, null, null, null],
      result: { itemId: 'mymod:magic_dust', count: 1 },
    },
  ],
  itemGuides: [
    {
      itemId: 'mymod:magic_dust',
      groupTh: 'วัตถุดิบ',
      whatTh: 'บอกใน 1 ประโยคว่าชิ้นนี้เอาไว้ทำอะไร',
      obtain: [{ method: 'craft', textTh: 'คราฟต์จากหนังสือ 1 เล่ม', recipeId: 'magic-dust' }],
    },
  ],
};
```

## 3. เพิ่มเข้ารายการ ใน `src/data/mods/index.ts`

```ts
import { myModGuide } from './my-mod';

export const ALL_MODS: ModGuide[] = [
  // ...ม็อดเดิม
  myModGuide,
];
```

## 4. ตรวจก่อน commit

```powershell
npm run build        # ต้องไม่มี error และไม่มีคำเตือนเรื่องขนาดไฟล์
npm run data:check   # สูตร ไอเทม ลิงก์ ต้องครบ
npm run sync:check   # เทียบรุ่นม็อดกับแพ็ก (ใช้ในเครื่องที่มี repo แพ็ก)
```

## ส่วนที่เพิ่มได้ภายหลัง

หน้าม็อดแสดงเฉพาะส่วนที่มีข้อมูล

| ช่องใน `ModGuide` | ได้อะไร |
|---|---|
| `progressionSteps` | เส้นทางเล่นทีละขั้น |
| `itemGuides`, `processes` | หน้าไอเทม และวิธีทำที่ไม่ใช่โต๊ะคราฟต์ |
| `places` | สถานที่น่าไป (`id` ต้องตรงกับที่ใช้ใน `/locate`) |
| `spellCombos` | คาถาแนะนำ |
| `interactiveGuides`, `tierShowcases` | แผนภาพ |
| `overrides` | จุดที่แพ็กปรับ (`effectTh` บอกผลที่ผู้เล่นเจอ) |
| `commands`, `coopTipsTh` | คำสั่งและทิป |

ถ้ามีไอเทมหลายชิ้น ให้แยกไปไว้ที่ `src/data/item-guides/<slug>.ts` แบบเดียวกับม็อดอื่น

ไฟล์อื่นที่แก้เมื่อต้องการ

- `src/data/chapters.ts` บทในเส้นทางเล่นหน้าแรก (ตัวแรกคือการติดตั้ง ไม่นับเป็นบท อย่าย้ายลำดับ) บทที่พูดถึงม็อดที่ยังไม่อยู่ในแพ็กต้องมี `planned: true`
- `src/data/placeImages.ts` ภาพสถานที่ ทุกภาพต้องมีเครดิตและลิงก์

ฉากเคลื่อนไหวใหม่เป็นอย่างเดียวที่ต้องเขียนโค้ด: สร้างคอมโพเนนต์ใน `src/components/progression/` เพิ่มชื่อใน `SceneId` ที่ `src/types/guide.ts` แล้วผูกใน `SceneView.tsx`
