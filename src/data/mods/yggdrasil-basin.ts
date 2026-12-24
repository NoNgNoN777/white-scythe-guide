import type { ModGuide } from '../../types/guide';
import { yggdrasilBasinItemGuides, yggdrasilBasinProcesses } from '../item-guides/yggdrasil-basin';

export const yggdrasilBasinGuide: ModGuide = {
  slug: 'yggdrasil-basin',
  status: 'installed',
  tabLabelsTh: { gui: 'แผนที่ดันเจี้ยน & ระดับชั้น' },
  packwizFile: 'mods/yggdrasil-basin.pw.toml',
  version: '1.2.0',
  name: 'Yggdrasil Basin',
  thaiSubtitle: 'แอ่งต้นไม้โลก • เขาวงกตแก่นไม้ 10 ชั้น • เมืองท่า Rootbank',
  taglineTh: 'ต้นไม้โลกยักษ์ มีเมืองท่าและดันเจี้ยนในลำต้น',
  iconItemId: 'yggdrasil:root_key',
  category: 'worldgen-temples',
  badges: ['custom-mod'],
  summaryTh:
    'ม็อด Worldgen ของทีมผู้สร้างแพ็กเองที่แกะสลักแอ่งหุบเขาขนาดใหญ่ใต้ต้นไม้โลกอิกดราซิล พร้อมรากไม้เรืองแสง น้ำตกหน้าผา เมืองท่าแม่น้ำ Rootbank และดันเจี้ยนเขาวงกตแก่นไม้ (Heartwood) 10 ชั้นที่ซ่อนอยู่ภายในลำต้นยักษ์',
  highlightsTh: [
    'แอ่งต้นไม้โลก 28 รูปแบบ พร้อมเรือนยอด 3 สไตล์ น้ำตกริมผากว้างสุด 40–96 บล็อก และสะพาน Canopy Walk ขึ้นไปจุดชมวิว 6×6',
    'ดันเจี้ยน Heartwood 10 ชั้นในลำต้น: ทางเดินวงปี, หีบกุญแจ 3 ใบ, ห้องต่อสู้ Trial Spawner 8 ห้อง และห้องลับหลังม่านรากโกงกาง 3 ห้อง',
    'ออกแบบเพื่อการเล่น Co-op 2–6 คน: ตู้สมบัติ Root Vault ชั้นล่างสุดเปิดได้คนละ 1 ครั้ง (Per-player loot) เพื่อนที่มาทีหลังไม่เสียสิทธิ์',
    'เมืองท่า Rootbank ริมลำธาร พร้อมธงสมาคมเรือ โกดัง/หอจดหมายเหตุ และสมุดตำนานสองภาษา (ไทย/อังกฤษ) เช่น สมุดคนเรือ และบันทึกผู้เฝ้าราก',
    'ไม้อิกดราซิลติดไฟช้าและลามยาก (แต่ไม่กันไฟ) และม็อดตัดไม้ทั้งต้นจะไม่โค่นต้นไม้โลก',
  ],
  featuredItems: [
    'yggdrasil:root_key',
    'yggdrasil:root_splitter',
    'yggdrasil:sapwood_bow',
    'yggdrasil:boatman_boots',
    'yggdrasil:expedition_map',
  ],
  overrides: [],
  itemGuides: yggdrasilBasinItemGuides,
  processes: yggdrasilBasinProcesses,
  recipes: [
    {
      id: 'yggdrasil-planks',
      titleTh: 'แผ่นไม้อิกดราซิล (Yggdrasil Planks)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ / ช่องคราฟต์ 2×2 (Shapeless)',
      calloutTh: 'ใช้ไม้อิกดราซิล ×1 → แผ่นไม้อิกดราซิล ×4',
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
      calloutTh: 'ใช้แผ่นไม้อิกดราซิล ×6 → บันไดไม้อิกดราซิล ×4',
      grid: [
        'yggdrasil:yggdrasil_planks', null, null,
        'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks', null,
        'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks', 'yggdrasil:yggdrasil_planks',
      ],
      result: { itemId: 'yggdrasil:yggdrasil_stairs', count: 4 },
    },
  ],
  progressionSteps: [
    {
      step: 1,
      shortTh: 'หาแอ่งต้นไม้โลก',
      iconItemId: 'yggdrasil:expedition_map',
      stage: 'early',
      titleTh: 'ตามหาแอ่งอิกดราซิล & สะพาน Canopy Walk',
      summaryTh:
        'เริ่มต้นการผจญภัยด้วยการแลกแผนที่สู่อิกดราซิล (Map to Yggdrasil) จากนักทำแผนที่ระดับ Journeyman หรือออกสำรวจตามชายฝั่งเพื่อพบแอ่งต้นไม้โลก 1 ใน 28 รูปแบบ',
      bulletsTh: [
        'มองหาต้นไม้ยักษ์สูงตระหง่านเหนือหุบเขาและน้ำตกหน้าผากว้าง 40–96 บล็อก',
        'ไต่สะพาน Canopy Walk ที่ประดับโคมไฟรอบลำต้นขึ้นไปจุดชมวิว 6×6 เพื่อส่องพิกัดเมืองท่า Rootbank',
        'แอ่งอิกดราซิลเกิดเฉพาะโลก Overworld แบบปกติ (Noise-based) ที่มี Generate Structures เปิดไว้เท่านั้น',
      ],
      tipTh: 'หากทีมหลงทางหรืออยากทดสอบ แอดมินใช้คำสั่ง /yggdrasil locate เพื่อดูพิกัดต้นไม้โลกที่ใกล้ที่สุดได้ทันที',
    },
    {
      step: 2,
      shortTh: 'เมืองท่า Rootbank',
      iconItemId: 'minecraft:book',
      stage: 'early',
      titleTh: 'สำรวจเมืองท่า Rootbank & ตามรอยสมุดคนเรือ',
      summaryTh:
        'ริมลำน้ำใต้รากไม้มีเมืองท่า Rootbank (ตลาด, ช่างฝีมือ, ท่าเรือ) พร้อมสมุดคนเรือ (River Pilot’s Log) ที่ใบ้ทางพายเรือไปยังท่าเรือเก่าซึ่งซ่อนกุญแจรากไม้ไว้',
      structureDiagram: 'rootbank-dock',
      bulletsTh: [
        'สังเกตธงสีเขียวคู่ของสมาคมเรือ Rootbank และโคมไฟสีอำพันริมตลิ่งเป็นจุดสังเกตทางแยก',
        'ในหีบของเมืองท่าและหอจดหมายเหตุมีสมุดตำนานสองภาษา (ไทย/อังกฤษ) ให้เก็บรวบรวม',
        'พายเรือตามคำใบ้ในสมุดคนเรือไปถึงท่าเรือเก่า (Old Landing) เพื่อชิง Root Key ดอกแรกก่อนเข้าดันเจี้ยน!',
      ],
      tipTh: 'แบ่งเพื่อนในปาร์ตี้ 2–6 คนช่วยกันอ่านคำใบ้และพายเรือสำรวจท่าเรือทั้ง 2 ฝั่งจะหาเจอไวขึ้นมาก',
    },
    {
      step: 3,
      shortTh: 'ไม้อิกดราซิล',
      iconItemId: 'yggdrasil:yggdrasil_wood',
      stage: 'early',
      titleTh: 'เก็บ & แปรรูปไม้อิกดราซิล',
      summaryTh:
        'ลำต้นของต้นไม้โลกสร้างจากไม้อิกดราซิล ติดไฟช้าและลามยากแต่ยังไหม้ได้ ใช้เป็นเชื้อเพลิงเตาหรือเผาเป็นถ่านได้เหมือนไม้ทั่วไป',
      bulletsTh: [
        'นำกิ่งที่ร่วงหรือส่วนที่ไม่ใช่โครงสร้างหลักมาแปรรูปเป็นแผ่นไม้และบันไดอิกดราซิล',
        'คำเตือนสำคัญ: ห้ามถอดม็อด Yggdrasil Basin ออกจากโลกที่สร้างแล้ว เพราะลำต้นต้นไม้โลกจะหายไปทันที',
      ],
      tipTh: 'ใช้แผ่นไม้อิกดราซิลตกแต่งฐานทีมร่วมกับแสงคริสตัลหรือโคมไฟจะได้บรรยากาศ Dark Fantasy สุดเข้ากัน',
      recipeIds: ['yggdrasil-planks', 'yggdrasil-stairs'],
    },
    {
      step: 4,
      shortTh: 'เข้า Heartwood',
      iconItemId: 'yggdrasil:yggdrasil_stairs',
      stage: 'mid',
      titleTh: 'หาทางเข้า & บุกเขาวงกต Heartwood 10 ชั้น',
      summaryTh:
        'ภายในลำต้นยักษ์ซ่อนดันเจี้ยนวงปี 10 ชั้น (Heartwood) เริ่มจากชั้น 1 ด้านบนแล้วไล่ลงไปผ่านโซน Dry, Sap และ Subroot จนถึงห้องสมบัติชั้น 10',
      structureDiagram: 'heartwood-door',
      bulletsTh: [
        'ต้นที่มีสะพาน Canopy Walk: เข้าจากจุดชมวิวด้านบน ประตูลับที่โคนต้นแบบนี้ไม่มีปุ่มด้านนอก',
        'ต้นที่ไม่มีสะพาน: หาปุ่มไม้ลับที่โคนต้น เปิดประตู 1×2 เข้าโถงราก (ชั้น 7) แล้วขึ้นลิฟต์ฟองอากาศกลางลำต้นไปเริ่มที่ชั้นบน',
        'เปิดหีบกุญแจบนทางเดินให้ครบ 3 ใบ โซนละ 1 ใบ (Dry, Sap, Subroot)',
        'ทุบม่านรากโกงกาง (Mangrove Roots) เพื่อหาห้องลับโซนละ 1 ห้อง ข้างในมีหนังสือเอนแชนต์ มรกต และบันทึกผู้เฝ้ารากคนละตอน แต่ไม่มีกุญแจ',
      ],
      tipTh: 'ในโถงราก (ชั้น 7) มีบันทึกผู้เฝ้ารากวางไว้ อ่านก่อนลงโซน Subroot จะได้คำใบ้',
    },
    {
      step: 5,
      shortTh: 'เปิด Root Vault',
      iconItemId: 'yggdrasil:root_key',
      stage: 'mid',
      titleTh: 'สะสม Root Key, พิชิต Root Vault Co-op & ขึ้นลิฟต์ฟองอากาศ',
      summaryTh:
        'ห้องต่อสู้ Trial Spawner ทั้ง 8 ห้องจะมอบ Root Key ให้ผู้เล่นแต่ละคนที่ช่วยปราบศัตรู เพื่อนำไปเปิดตู้สมบัติ Root Vault ชั้นล่างสุดที่รองรับการเล่น Co-op อย่างยุติธรรม',
      structureDiagram: 'root-vault',
      bulletsTh: [
        'Root Vault ใช้กุญแจ 1 ดอก เปิดได้คนละ 1 ครั้ง ของแต่ละคนแยกกัน',
        'ทุกครั้งได้เพชร 2–4, มรกต 6–12 และธง Rootbank พร้อมสุ่มของหายาก 1 ใน 4 อย่าง',
        'หลังเก็บสมบัติเสร็จ ให้ขึ้นลิฟต์ฟองอากาศ (Root Lift) ในห้อง Vault กลับไปโถงราก (ชั้น 7)',
        'ต้นที่อยู่ใกล้ Stronghold เกินไปจะไม่มี Heartwood และสะพาน ถ้าหาทางเข้าไม่เจอให้ไปต้นอื่น',
      ],
      tipTh: 'ห้องต่อสู้อยู่ชั้น 1–6, 8 และ 9 ชั้นละ 1 ห้อง พกยาฟื้นพลังไปให้พอทั้งทีม',
    },
    {
      step: 6,
      shortTh: 'เตรียมลุย',
      iconItemId: 'yggdrasil:root_splitter',
      stage: 'mid',
      titleTh: 'เช็กลิสต์เตรียมลุย & ขุมสมบัติประจำดันเจี้ยน',
      summaryTh:
        'เตรียมความพร้อมให้ครบทั้ง 4 ข้อก่อนพากันบุกลงชั้นล่างสุดของ Heartwood เพื่อคว้าอาวุธและอุปกรณ์เฉพาะทางจาก Root Vault',
      checklistTh: [
        { titleTh: '1. เตรียมชุดเกราะ อาวุธ และโล่', detailTh: 'ทางเดินมีไฟอยู่แล้ว ของที่ต้องใช้จริงคืออุปกรณ์สำหรับห้องต่อสู้ 8 ห้อง' },
        { titleTh: '2. สะสม Root Key คนละ 1+ ดอก', detailTh: 'เก็บได้จากหีบกุญแจ 3 ใบ, ห้อง Trial Spawner 8 ห้อง และหีบที่ Old Landing' },
        { titleTh: '3. เตรียมเรือและอาหารสำรอง', detailTh: 'ใช้ล่องคลอง Rootbank และฟื้นพลังหลังสู้เวฟ Trial Spawner' },
        { titleTh: '4. เข้าทีมลุยพร้อมกัน', detailTh: 'Trial Spawner และ Root Vault ออกแบบให้ปาร์ตี้ 2–6 คนได้รางวัลครบทุกคน' },
      ],
      companionsTitleTh: 'ของหายากจาก Root Vault (สุ่มได้ 1 ใน 4 อย่าง อีกอย่างคือหนังสือ Mending)',
      companions: [
        {
          name: 'Root-Splitter',
          roleTh: 'ขวานผ่ารากระดับ Epic',
          itemId: 'yggdrasil:root_splitter',
          descTh: 'ขวานเพชร Efficiency V และ Unbreaking III',
        },
        {
          name: 'Sapwood Bow',
          roleTh: 'คันธนูยางไม้ระดับ Rare',
          itemId: 'yggdrasil:sapwood_bow',
          descTh: 'คันธนู Power IV และ Flame I',
        },
        {
          name: "Boatman's Boots",
          roleTh: 'รองเท้าคนเรือระดับ Rare',
          itemId: 'yggdrasil:boatman_boots',
          descTh: 'รองเท้าเพชร Depth Strider III และ Feather Falling IV ได้จาก Root Vault เท่านั้น',
        },
      ],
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
      ],
      rows: [
        {
          id: 'hw-dry',
          badgeLabel: 'F1–3',
          titleTh: 'โซน Dry (แก่นไม้แห้ง)',
          subtitleTh: 'ห้องต่อสู้ 3 ห้อง • หีบกุญแจ 1 • ห้องลับ 1',
          calloutTh: 'ชั้น 1–3: จุดเริ่มของดันเจี้ยน หาหีบกุญแจใบแรกบนทางเดิน',
          previewItemId: 'yggdrasil:root_key',
          previewIngredients: [{ itemId: 'yggdrasil:root_key', count: 1 }],
        },
        {
          id: 'hw-sap',
          badgeLabel: 'F4–6',
          titleTh: 'โซน Sap (ยางไม้)',
          subtitleTh: 'ห้องต่อสู้ 3 ห้อง • หีบกุญแจ 1 • ห้องลับ 1',
          calloutTh: 'ชั้น 4–6: ชนะห้อง Trial Spawner แล้วทุกคนที่ร่วมสู้ได้ Root Key',
          previewItemId: 'yggdrasil:root_key',
          previewIngredients: [{ itemId: 'yggdrasil:root_key', count: 1 }],
        },
        {
          id: 'hw-root-hall',
          badgeLabel: 'F7',
          titleTh: 'โถงราก (Root Hall)',
          subtitleTh: 'ประตูลับ 1×2 • บันทึกผู้เฝ้าราก • ปลายทางลิฟต์',
          calloutTh: 'ชั้น 7: ไม่มีห้องต่อสู้ ใช้เป็นจุดพักและทางออก',
          previewItemId: 'yggdrasil:yggdrasil_wood',
          previewIngredients: [{ itemId: 'minecraft:book', count: 1 }],
        },
        {
          id: 'hw-subroot',
          badgeLabel: 'F8–10',
          titleTh: 'โซน Subroot & Root Vault',
          subtitleTh: 'ห้องต่อสู้ 2 ห้อง • หีบกุญแจ 1 • ห้องลับ 1 • ห้องสมบัติ',
          calloutTh: 'ชั้น 8–10: ใช้ Root Key 1 ดอกเปิด Root Vault ที่ชั้น 10 คนละ 1 ครั้ง',
          previewItemId: 'yggdrasil:root_splitter',
          previewIngredients: [
            { itemId: 'yggdrasil:root_key', count: 1 },
            { itemId: 'minecraft:diamond', count: 2 },
            { itemId: 'minecraft:emerald', count: 6 },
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
            'ทางเดินไม้ประดับโคมไฟไต่จากรากขึ้นรอบลำต้นยักษ์ไปจนถึงจุดชมวิว 6×6 เหนือแอ่ง ต้นที่มีสะพานนี้จะเข้า Heartwood จากจุดชมวิว',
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
          x: 36,
          y: 55,
          titleTh: 'ประตูลับที่โคนต้น (ชั้น 7)',
          descriptionTh:
            'ประตูลูกสูบ 1×2 ที่เปิดเข้าโถงราก ต้นที่ไม่มีสะพานจะมีปุ่มไม้ลับอยู่ด้านนอก ส่วนต้นที่มีสะพานเปิดได้จากด้านในเท่านั้น',
          highlightArea: { x: 33, y: 51, w: 6, h: 9 },
        },
        {
          id: 'hw-rings',
          step: 4,
          x: 50,
          y: 52,
          titleTh: 'เขาวงกตวงปี 10 ชั้น & Trial Spawner',
          descriptionTh:
            'ทางเดินวนตามวงปีต้นไม้ 10 ชั้น มีห้องต่อสู้ Trial Spawner 8 ห้องและหีบกุญแจ 3 ใบ เป็นแหล่งกุญแจรากไม้ (Root Key) หลักของดันเจี้ยน',
          highlightArea: { x: 41, y: 40, w: 18, h: 24 },
        },
        {
          id: 'hw-secret',
          step: 5,
          x: 62,
          y: 51,
          titleTh: 'ห้องลับหลังม่านราก (Secret Rooms ×3)',
          descriptionTh:
            'ซ่อนอยู่หลังม่านรากโกงกาง โซนละ 1 ห้อง ข้างในมีหนังสือเอนแชนต์ มรกต และบันทึกผู้เฝ้ารากตอนที่ 1–3 แต่ไม่มีกุญแจ',
          highlightArea: { x: 54, y: 42, w: 5, h: 21 },
        },
        {
          id: 'hw-vault',
          step: 6,
          x: 62,
          y: 84,
          titleTh: 'Root Vault (ชั้น 10) & ลิฟต์ฟองอากาศ',
          descriptionTh:
            'ห้องสมบัติใต้รากชั้นล่างสุด ใช้ Root Key เปิดตู้สมบัติเพื่อรับของรางวัลระดับสูง (เช่น ขวานผ่าราก/คันธนูยางไม้) โดยเปิดได้คนละ 1 ครั้ง จากนั้นขึ้นลิฟต์ฟองอากาศกลับโถงราก (ชั้น 7)',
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
