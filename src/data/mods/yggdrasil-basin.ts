import type { ModGuide } from '../../types/guide';

export const yggdrasilBasinGuide: ModGuide = {
  slug: 'yggdrasil-basin',
  packwizFile: 'mods/yggdrasil-basin.pw.toml',
  version: '1.2.0',
  name: 'Yggdrasil Basin',
  thaiSubtitle: 'แอ่งต้นไม้โลก • เขาวงกตแก่นไม้ 10 ชั้น • เมืองท่า Rootbank',
  category: 'worldgen-temples',
  badges: ['custom-mod'],
  summaryTh:
    'ม็อด Worldgen ของทีมผู้สร้างแพ็กเองที่แกะสลักแอ่งหุบเขาขนาดใหญ่ใต้ต้นไม้โลกอิกดราซิล พร้อมรากไม้เรืองแสง น้ำตกหน้าผา เมืองท่าแม่น้ำ Rootbank และดันเจี้ยนเขาวงกตแก่นไม้ (Heartwood) 10 ชั้นที่ซ่อนอยู่ภายในลำต้นยักษ์',
  highlightsTh: [
    'แอ่งต้นไม้โลก 28 รูปแบบ พร้อมเรือนยอด 3 สไตล์ น้ำตกริมผากว้างสุด 40–96 บล็อก และสะพาน Canopy Walk ขึ้นไปจุดชมวิว 6×6',
    'ดันเจี้ยน Heartwood 10 ชั้นในลำต้น: ประตูลับลูกสูบเปลือกไม้ขนาด 1×2, ทางเดินวงปี, ห้องต่อสู้ Trial Spawner 8 ห้อง และห้องลับหลังม่านรากโกงกาง 3 ห้อง',
    'ออกแบบเพื่อการเล่น Co-op 2–6 คน: ตู้สมบัติ Root Vault ชั้นล่างสุดเปิดได้คนละ 1 ครั้ง (Per-player loot) เพื่อนที่มาทีหลังไม่เสียสิทธิ์',
    'เมืองท่า Rootbank ริมลำธาร พร้อมธงสมาคมเรือ โกดัง/หอจดหมายเหตุ และสมุดตำนานสองภาษา (ไทย/อังกฤษ) เช่น สมุดคนเรือ และบันทึกผู้เฝ้าราก',
    'ไม้อิกดราซิลทนไฟและถูกแยกออกจากแท็ก #minecraft:logs ป้องกันม็อดตัดไม้โค่นต้นไม้โลกทั้งต้นโดยไม่ได้ตั้งใจ',
  ],
  featuredItems: [
    'yggdrasil:root_key',
    'yggdrasil:root_splitter',
    'yggdrasil:sapwood_bow',
    'yggdrasil:boatman_boots',
    'yggdrasil:expedition_map',
  ],
  overrides: [],
  recipes: [
    {
      id: 'yggdrasil-planks',
      titleTh: 'แผ่นไม้อิกดราซิล (Yggdrasil Planks)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ / ช่องคราฟต์ 2×2 (Shapeless)',
      overrideNoteTh:
        'สูตรแท้จาก yggdrasil/recipe/yggdrasil_planks.json — ใช้แท็ก #yggdrasil:wood 1 ชิ้นได้แผ่นไม้ 4 แผ่น',
      calloutTh: 'ใช้ไม้อิกดราซิล ×1 → แผ่นไม้อิกดราซิล ×4 (ทนไฟ)',
      grid: [
        null, null, null,
        null, 'yggdrasil:yggdrasil_wood', null,
        null, null, null,
      ],
      result: { itemId: 'yggdrasil:yggdrasil_planks', count: 4 },
    },
    {
      id: 'yggdrasil-stairs',
      titleTh: 'บันไดไม้อิกดราซิล (Yggdrasil Stairs)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3 (Shaped)',
      overrideNoteTh:
        'สูตรแท้จาก yggdrasil/recipe/yggdrasil_stairs.json — ได้บันไดทนไฟ 4 ชิ้นสำหรับตกแต่งวิหารและฐานทีม',
      calloutTh: 'ใช้แผ่นไม้อิกดราซิล ×6 → บันไดไม้อิกดราซิล ×4',
      grid: [
        'yggdrasil:yggdrasil_planks', null, null,
        'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks', null,
        'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks',
      ],
      result: { itemId: 'yggdrasil:yggdrasil_stairs', count: 4 },
    },
  ],
  tierShowcases: [
    {
      id: 'heartwood-depth-tiers',
      titleTh: 'ระดับความลึกดันเจี้ยน Heartwood (ชั้น 1 → 10)',
      subtitleTh: 'คลิกเลือกแต่ละช่วงชั้นเพื่อดูความท้าทายและของรางวัลสำคัญ',
      previewItemId: 'yggdrasil:root_key',
      previewIngredients: [
        { itemId: 'yggdrasil:expedition_map', count: 1 },
        { itemId: 'yggdrasil:boatman_boots', count: 1 },
      ],
      rows: [
        {
          id: 'hw-f1-3',
          badgeLabel: 'F1–3',
          titleTh: 'เปลือกนอก & โถงผู้เฝ้าราก',
          subtitleTh: 'ประตูลับ 1×2 • บันทึกคำใบ้ • หีบเสบียง',
          calloutTh: 'ชั้น 1–3: ค้นหาประตูลับเปลือกไม้แล้วอ่านบันทึกผู้เฝ้ารากก่อนลงลึก',
          previewItemId: 'yggdrasil:expedition_map',
          previewIngredients: [
            { itemId: 'yggdrasil:boatman_boots', count: 1 },
            { itemId: 'yggdrasil:yggdrasil_planks', count: 4 },
          ],
        },
        {
          id: 'hw-f4-7',
          badgeLabel: 'F4–7',
          titleTh: 'วงปีกลาง & Trial Spawner ×8',
          subtitleTh: 'สู้เวฟศัตรู • ห้องลับหลังม่านราก ×3',
          calloutTh: 'ชั้น 4–7: ห้องต่อสู้จะมอบ Root Key ให้ทุกคนที่ช่วยปราบศัตรู',
          previewItemId: 'yggdrasil:root_key',
          previewIngredients: [
            { itemId: 'yggdrasil:sapwood_bow', count: 1 },
            { itemId: 'yggdrasil:root_key', count: 3 },
          ],
        },
        {
          id: 'hw-f8-10',
          badgeLabel: 'F8–10',
          titleTh: 'ก้นราก & Root Vault Co-op',
          subtitleTh: 'ใช้ Root Key เปิดตู้สมบัติ • ลิฟต์ฟองอากาศ',
          calloutTh: 'ชั้น 8–10: Root Vault เปิดได้คนละ 1 ครั้ง เพื่อนที่มาทีหลังได้ของครบทุกคน',
          previewItemId: 'yggdrasil:root_splitter',
          previewIngredients: [
            { itemId: 'yggdrasil:root_key', count: 1 },
            { itemId: 'yggdrasil:sapwood_bow', count: 1 },
          ],
        },
      ],
    },
  ],
  interactiveGuides: [
    {
      id: 'heartwood-exploration',
      titleTh: 'โครงสร้างผ่าตัดขวาง: แอ่งอิกดราซิล & เขาวงกต Heartwood 10 ชั้น',
      subtitleTh: 'คลิกที่จุด Hotspot หรือกดเล่นทีละขั้นเพื่อดูเส้นทางสำรวจตั้งแต่เมืองท่าจนถึง Root Vault',
      mockupId: 'heartwood-cross-section',
      aspectRatio: '16/9',
      hotspots: [
        {
          id: 'hw-canopy',
          step: 1,
          x: 50,
          y: 16,
          titleTh: 'เรือนยอด & สะพาน Canopy Walk',
          descriptionTh:
            'ทางเดินไม้ประดับโคมไฟไต่จากรากขึ้นรอบลำต้นยักษ์ไปจนถึงจุดชมวิว 6×6 เหนือแอ่ง เหมาะเป็นจุดสังเกตตำแหน่งเมืองท่าและน้ำตกหน้าผา',
          highlightArea: { x: 24, y: 6, w: 52, h: 20 },
        },
        {
          id: 'hw-rootbank',
          step: 2,
          x: 18,
          y: 44,
          titleTh: 'เมืองท่าแม่น้ำ Rootbank',
          descriptionTh:
            'หมู่บ้านตลาด/ท่าเรือริมคลองที่ขุดขยายให้พายเรือผ่านได้ มีธงสมาคมเรือ หีบรางวัล และหนังสือสมุดคนเรือ (River Pilot’s Log) ชี้ทางไปยังท่าเรือเก่าที่ซ่อนกุญแจรากไม้',
          highlightArea: { x: 6, y: 34, w: 24, h: 20 },
        },
        {
          id: 'hw-door',
          step: 3,
          x: 41,
          y: 46,
          titleTh: 'ประตูลับเปลือกไม้ (1×2 Piston Door)',
          descriptionTh:
            'ทางเข้าเขาวงกตแก่นไม้ซ่อนเรียบเนียนไปกับเปลือกไม้ของลำต้นหลัก เมื่อเปิดเข้าไปจะพบโถงผู้เฝ้ารากพร้อมบันทึกคำใบ้ของดันเจี้ยน',
          highlightArea: { x: 35, y: 40, w: 12, h: 12 },
        },
        {
          id: 'hw-rings',
          step: 4,
          x: 50,
          y: 57,
          titleTh: 'เขาวงกตวงปี 10 ชั้น & Trial Spawner',
          descriptionTh:
            'ทางเดินวนตามวงปีต้นไม้ 10 ชั้น ประกอบด้วยห้องต่อสู้ Trial Spawner 8 ห้องที่มอบกุญแจรากไม้ (Root Key) ให้ผู้เล่นแต่ละคนที่ร่วมต่อสู้',
          highlightArea: { x: 39, y: 45, w: 22, h: 25 },
        },
        {
          id: 'hw-secret',
          step: 5,
          x: 59,
          y: 63,
          titleTh: 'ห้องลับหลังม่านราก (Secret Rooms ×3)',
          descriptionTh:
            'ซ่อนอยู่หลังม่านรากโกงกางตามมุมเงียบของแก่นไม้ ทั้ง 3 ห้องบรรจุหีบเฉพาะทาง (Dry, Sap, Subroot) และกุญแจรากไม้สำรองสำหรับทีม',
          highlightArea: { x: 54, y: 57, w: 11, h: 12 },
        },
        {
          id: 'hw-vault',
          step: 6,
          x: 50,
          y: 84,
          titleTh: 'Root Vault & ลิฟต์ฟองอากาศ',
          descriptionTh:
            'ห้องสมบัติใต้รากชั้นล่างสุด ใช้ Root Key เปิดตู้สมบัติเพื่อรับของรางวัลระดับสูง (เช่น ขวานผ่าราก/คันธนูยางไม้) โดยเปิดได้คนละ 1 ครั้ง จากนั้นขึ้นลิฟต์ฟองอากาศกลับสู่โถงด้านบน',
          highlightArea: { x: 38, y: 76, w: 24, h: 16 },
        },
      ],
    },
  ],
  commands: [
    {
      command: '/yggdrasil locate',
      descriptionTh: 'ค้นหาพิกัดต้นไม้โลกอิกดราซิลและเมืองท่า Rootbank ที่ใกล้ที่สุด พร้อมปุ่มกด Teleport (ต้องใช้สิทธิ์ OP)',
    },
    {
      command: '/locate structure #yggdrasil:rootbank',
      descriptionTh: 'คำสั่งค้นหาหมู่บ้านหรือท่าเรือในเครือสมาคม Rootbank ที่ใกล้ที่สุด',
    },
  ],
  coopTipsTh: [
    'แบ่งหน้าที่ให้เพื่อนพายเรือสำรวจเมืองท่า Rootbank และแลกแผนที่จาก Journeyman Cartographer เพื่อหาแอ่งหลายๆ แห่ง',
    'Root Vault และ Trial Spawner ออกแบบให้รองรับปาร์ตี้ 2–6 คน ทุกคนสามารถรับ Root Key และเปิดตู้สมบัติของตัวเองได้ไม่แย่งกัน',
    'คำเตือน: ห้ามถอดม็อด Yggdrasil Basin ออกจากโลกที่สร้างแล้ว เพราะลำต้นต้นไม้โลกสร้างจากบล็อกไม้อิกดราซิลของม็อดนี้โดยตรง',
  ],
};
