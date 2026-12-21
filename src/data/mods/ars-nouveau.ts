import type { ModGuide } from '../../types/guide';

export const arsNouveauGuide: ModGuide = {
  slug: 'ars-nouveau',
  version: 'ตัวอย่าง MVP (รอเพิ่มใน packwiz)',
  name: 'Ars Nouveau',
  thaiSubtitle: 'คู่มือต้นเกม → กลางเกม • สร้างคาถาเอง • ระบบพลังงาน Source',
  category: 'magic',
  badges: ['config-changed'],
  summaryTh:
    'ม็อดเวทมนตร์หลักของแพ็ก ให้ผู้เล่นประกอบคาถาเองจาก Glyph (Form → Effect → Augment) พร้อมระบบผลิตพลังงาน Source และคู่หูช่วยงานในฐาน ตอนนี้ใส่เป็นสูตรต้นฉบับของม็อดไว้ก่อน — เมื่อทีมปรับสูตรผ่าน KubeJS ทีหลัง สามารถเปิดป้าย Override และเทียบก่อน-หลังได้ทันที',
  highlightsTh: [
    'ต้นเกม: คราฟต์ Novice Spell Book → กลั่น Source Gem ใน Imbuement Chamber → ปลดล็อก Glyph ผ่าน Scribes’ Table',
    'กลางเกม: ตั้ง Sourcelink + Source Jar → ประกอบแท่น Enchanting Apparatus อัปเกรดสมุด Tier 2 และชุด Mage Armor',
    'มีสูตรคาถาแนะนำครบทั้งสายขุดแร่ สำรวจวิหาร ต่อสู้ และฮีลช่วยเพื่อนในทีม Co-op 2–6 คน',
    'สูตรคราฟต์ทั้งหมดในหน้านี้เป็นสูตรต้นฉบับของ Ars Nouveau พร้อมให้สลับเป็น KubeJS Override เมื่อทีมล็อกสูตรจริง',
  ],
  featuredItems: [
    'ars_nouveau:novice_spell_book',
    'ars_nouveau:apprentice_spell_book',
    'ars_nouveau:archmage_spell_book',
    'ars_nouveau:source_gem',
    'ars_nouveau:dominion_wand',
  ],
  overrides: [
    {
      type: 'config',
      filePath: 'config/ars_nouveau-server.toml',
      titleTh: 'แนวทางปรับสมดุล Mana สำหรับทีม Co-op 2–6 คน (ตัวอย่างวางแผน)',
      beforeTh:
        'ค่าเริ่มต้นต้นฉบับ: Max Mana เริ่มต้น 100, Regen 4/วินาที',
      afterTh:
        'แนวทางแพ็กนี้: เพิ่ม Max Mana เริ่มต้นเป็น 120 เพื่อร่ายคาถาสำรวจคล่องขึ้น และค่อยบาลานซ์ดาเมจ Tier 1–2 หลังเทสต์บอสจริง',
      reasonTh:
        'ช่วยให้สายเวทใช้งานสะดวกช่วงต้นเกมโดยไม่ทำให้บอสละลายเร็วเกินไปเมื่อเล่นหลายคน (ยังไม่ได้แก้ไฟล์สูตรจริง — จะอัปเดตเมื่อทีมเพิ่ม Ars Nouveau เข้า packwiz)',
    },
  ],
  recipes: [
    {
      id: 'novice-spell-book',
      titleTh: 'หนังสือเวทมนตร์ฝึกหัด (Novice Spell Book)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3 • สูตรต้นฉบับ (Shapeless)',
      calloutTh: 'ใช้ Book ×1 + เครื่องมือเหล็กครบ 4 ชิ้น (ดาบ, พลั่วขุด, ขวาน, พลั่วตักดิน)',
      grid: [
        null, 'minecraft:iron_sword', null,
        'minecraft:iron_pickaxe', 'minecraft:book', 'minecraft:iron_axe',
        null, 'minecraft:iron_shovel', null,
      ],
      result: { itemId: 'ars_nouveau:novice_spell_book', count: 1 },
    },
    {
      id: 'imbuement-chamber',
      titleTh: 'ห้องอัดพลังเวท (Imbuement Chamber)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3 • สูตรต้นฉบับ',
      calloutTh: 'ใช้ Archwood Planks ×6 (บน-ล่าง) + Gold Ingot ×2 (ซ้าย-ขวา)',
      grid: [
        'ars_nouveau:archwood_planks', 'ars_nouveau:archwood_planks', 'ars_nouveau:archwood_planks',
        'minecraft:gold_ingot', null, 'minecraft:gold_ingot',
        'ars_nouveau:archwood_planks', 'ars_nouveau:archwood_planks', 'ars_nouveau:archwood_planks',
      ],
      result: { itemId: 'ars_nouveau:imbuement_chamber', count: 1 },
    },
    {
      id: 'scribes-table',
      titleTh: "โต๊ะจารึกคาถา (Scribes' Table)",
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3 • สูตรต้นฉบับ',
      calloutTh: 'ใช้ Archwood Slab ×3 · Gold Nugget ×2 · Stick ×2 · Archwood Planks ×1',
      grid: [
        'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab',
        'minecraft:gold_nugget', null, 'minecraft:gold_nugget',
        'minecraft:stick', 'ars_nouveau:archwood_planks', 'minecraft:stick',
      ],
      result: { itemId: 'ars_nouveau:scribes_table', count: 1 },
    },
    {
      id: 'source-jar',
      titleTh: 'โถเก็บซอร์ส (Source Jar)',
      station: 'crafting_3x3',
      stationLabelTh: 'โต๊ะคราฟต์ 3×3 • สูตรต้นฉบับ',
      calloutTh: 'ใช้ Archwood Slab ×6 (บน-ล่าง) + Glass ×3 (แถวกลาง)',
      grid: [
        'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab',
        'minecraft:glass', 'minecraft:glass', 'minecraft:glass',
        'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab', 'ars_nouveau:archwood_slab',
      ],
      result: { itemId: 'ars_nouveau:source_jar', count: 1 },
    },
  ],
  progressionSteps: [
    {
      step: 1,
      stage: 'early',
      titleTh: 'คราฟต์ Novice Spell Book (เริ่มร่ายเวทครั้งแรก)',
      summaryTh:
        'หนังสือเล่มแรกใช้เครื่องมือเหล็กครบชุดกับหนังสือ 1 เล่ม มีคาถาพื้นฐานมาให้พร้อมใช้ทันที สามารถกดปรับแต่งคาถาได้สูงสุด 10 ช่อง',
      bulletsTh: [
        'กดปุ่ม C เพื่อเปิดหน้าประกอบคาถา (หรือคลิกขวาตอนถือหนังสือเพื่อร่ายคาถา)',
        'กดปุ่ม V ค้างเพื่อเปิดวงล้อสลับช่องคาถาอย่างรวดเร็วตอนต่อสู้',
        'หนังสือจะดึงพลังงานจาก Mana ส่วนตัวซึ่งฟื้นฟูอัตโนมัติตลอดเวลา',
      ],
      tipTh: 'สูตรนี้ยังเป็นสูตรต้นฉบับ หากทีมตัดสินใจล็อก Progression ด้วย Source Gem ทีหลัง มาแก้ได้ใน src/data/mods/ars-nouveau.ts',
      recipeId: 'novice-spell-book',
    },
    {
      step: 2,
      stage: 'early',
      titleTh: 'กลั่น Source Gem ด้วย Imbuement Chamber',
      summaryTh:
        'วัตถุดิบหลักเกือบทุกอย่างของ Ars Nouveau ต้องใช้ Source Gem ซึ่งไม่ได้คราฟต์บนโต๊ะ 3×3 แต่ต้องนำไปกลั่นใน Imbuement Chamber',
      structureDiagram: 'imbuement-chamber',
      bulletsTh: [
        'ช่วงต้นเกมยังไม่ต้องต่อพลังงาน Source เครื่องก็ทำงานให้ได้เอง (ช้ากว่านิดหน่อย)',
        'ถ้าวาง Source Jar ที่มีพลังงานอยู่ข้างๆ จะเร่งความเร็วการกลั่นได้ไวขึ้นมาก',
      ],
      tipTh: 'แนะนำให้ทำ Amethyst Farm หรือจำพิกัด Geode ใกล้ฐานไว้ เพราะต้องใช้ Source Gem จำนวนมากตลอดทั้งม็อด',
      recipeId: 'imbuement-chamber',
    },
    {
      step: 3,
      stage: 'early',
      titleTh: "หาเวทมนตร์เพิ่ม (Glyphs) ด้วย Scribes' Table",
      summaryTh:
        "คาถาใหม่ๆ ทั้งหมด (เช่น Heal, Break, Leap, Amplify) ต้องปลดล็อกเป็นไอเทม Glyph จาก Scribes' Table ก่อน แล้วกดเรียนรู้ติดตัวถาวร",
      flow: [
        { labelTh: 'เลือก Glyph', subTh: 'ถือ Spell Book กดใช้โต๊ะ', itemId: 'ars_nouveau:novice_spell_book' },
        { labelTh: 'โยนของ + ใช้ XP', subTh: 'หรือวางหีบติดโต๊ะ', itemId: 'ars_nouveau:scribes_table' },
        { labelTh: 'คลิกขวาเรียนรู้', subTh: 'จำถาวร + เพิ่ม Max Mana!', itemId: 'ars_nouveau:source_gem' },
      ],
      bulletsTh: [
        'วางหีบใส่ของไว้ข้างโต๊ะได้ ระบบจะดึงวัตถุดิบที่ต้องใช้ให้เองอัตโนมัติ',
        'Glyph ที่เรียนแล้วจะติดตัวถาวร ตายของตกก็ไม่ต้องปลดล็อกซ้ำ',
        'ทุกครั้งที่เรียน Glyph ใหม่ จะช่วยเพิ่ม Max Mana และอัตราฟื้นฟูให้ตัวละครด้วย!',
      ],
      tipTh: "แนะนำให้ตั้ง Scribes' Table ไว้กลางฐานทีม 1 โต๊ะเพื่อให้เพื่อนทุกคนมาเรียน Glyph ด้วยกัน",
      recipeId: 'scribes-table',
    },
    {
      step: 4,
      stage: 'mid',
      titleTh: 'ตั้งระบบผลิต & เก็บพลังงาน Source',
      summaryTh:
        'เมื่อเข้ากลางเกม เครื่องจักรและแท่นประดิษฐ์มนตราจะเริ่มต้องการพลังงาน Source จาก Sourcelink และเก็บไว้ใน Source Jar (ความจุ 10,000)',
      structureDiagram: 'source-network',
      bulletsTh: [
        'Agronomic Sourcelink: แนะนำที่สุด! วางข้างแปลงผัก/ต้นไม้ ผลิต Source ให้ฟรีเรื่อยๆ เมื่อพืชโต',
        'Volcanic Sourcelink: กินไม้หรือถ่านเพื่อเร่งผลิต Source ก้อนใหญ่ตอนรีบใช้',
        'ถ้าต้องการส่ง Source ไปไกลกว่า 5 บล็อก ให้ใช้ Source Relay คู่กับ Dominion Wand คลิกเชื่อมต้นทาง → ปลายทาง',
      ],
      recipeId: 'source-jar',
    },
    {
      step: 5,
      stage: 'mid',
      titleTh: 'ประกอบแท่น Enchanting Apparatus (คราฟต์ของกลางเกม)',
      summaryTh:
        'หัวใจของ Ars Nouveau ช่วงกลางเกม ใช้สร้าง Apprentice Spell Book (Tier 2), ชุดเกราะ Mage Armor, แหวนลดการใช้ Mana และ Enchant อาวุธระดับสูง',
      structureDiagram: 'enchanting-apparatus',
      bulletsTh: [
        'วาง Arcane Core ด้านล่าง แล้ววาง Enchanting Apparatus ซ้อนด้านบน (ห้ามวาง Apparatus ลอยเดี่ยว)',
        'วาง Arcane Pedestal ล้อมรอบห่างไม่เกิน 3 บล็อก (ปกติใช้ 4–8 แท่น)',
        'วาง Source Jar ที่มีพลังงานไว้ใกล้ๆ เพื่อป้อนพลังงานตอนประดิษฐ์ของ',
      ],
      tipTh: 'ของชิ้นแรกที่ควรทำจากแท่นนี้คือ Apprentice Spell Book (Tier 2) และ Ring of Discount เพื่อลดค่า Mana ของทุกคาถา',
    },
    {
      step: 6,
      stage: 'mid',
      titleTh: 'เพิ่ม Max Mana & คู่หูช่วยงานในฐาน',
      summaryTh:
        'ถ้าพลังงานเวทหมดไวในดันเจี้ยน Heartwood ให้เก็บครบทั้ง 4 ช่องนี้ และสามารถเรียกคู่หูเวทมนตร์มาช่วยดูแลฐานทีมได้ด้วย',
      checklistTh: [
        { titleTh: '1. ปลดล็อก Glyph ให้เยอะขึ้น', detailTh: 'ยิ่งเรียน Glyph เยอะ Max Mana ยิ่งสูงขึ้นถาวร' },
        { titleTh: '2. อัปเกรดสมุด Tier 2–3', detailTh: 'ปลดล็อก Glyph แรงขึ้นและเพิ่มโบนัส Mana โดยตรง' },
        { titleTh: '3. ใส่ชุด Mage Armor + Threads', detailTh: 'ชุดเกราะสายเวทเพิ่ม Max Mana / Regen และใส่ Thread เสริมความสามารถได้' },
        { titleTh: '4. สวมแหวน & สร้อยเวท', detailTh: 'เช่น Ring of Discount (ลด Mana ที่ใช้) และ Amulet of Mana Boost' },
      ],
      companions: [
        {
          name: 'Starbuncle',
          roleTh: 'พนักงานขนของอัตโนมัติ',
          itemId: 'ars_nouveau:starbuncle_charm',
          descTh: 'เก็บไอเทมตกพื้นและขนของระหว่างหีบในฐาน ใช้ Dominion Wand กำหนดจุดรับ-ส่ง',
        },
        {
          name: 'Whirlisprig',
          roleTh: 'ผู้ดูแลสวน & ไม้',
          itemId: 'ars_nouveau:whirlisprig_charm',
          descTh: 'ผลิตพืช ผัก ไม้ และดอกไม้รอบบ้านให้โดยไม่ต้องคอยปลูกใหม่',
        },
        {
          name: 'Drygmy',
          roleTh: 'ฟาร์มดรอปมอนสเตอร์',
          itemId: 'ars_nouveau:drygmy_charm',
          descTh: 'เก็บไอเทมดรอปจากสัตว์/มอนสเตอร์ใกล้เคียงโดยไม่ต้องฆ่า เหมาะกับสาย Tame ในแพ็กนี้',
        },
      ],
    },
  ],
  spellCombos: [
    {
      id: 'combo-mine',
      nameTh: 'คาถาขุดแร่ระยะไกล',
      category: 'mining',
      tierLabel: 'ต้นเกม',
      glyphs: [
        { name: 'Projectile', role: 'Form', iconPath: './assets/items/ars_nouveau/glyphs/projectile.png' },
        { name: 'Break', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/break.png' },
      ],
      descriptionTh: 'ยิงลำแสงออกไปทุบบล็อกหรือขุดแร่จากระยะไกล ไม่เสียความทนทานพลั่ว',
      upgradeTipTh: 'กลางเกมเติม AOE (ขุด 3×3) หรือ Fortune หลัง Break เพื่อคุ้มค่าขึ้นมาก',
    },
    {
      id: 'combo-light',
      nameTh: 'ปักไฟสำรวจวิหารฟรี',
      category: 'explore',
      tierLabel: 'ต้นเกม',
      glyphs: [
        { name: 'Projectile', role: 'Form', iconPath: './assets/items/ars_nouveau/glyphs/projectile.png' },
        { name: 'Light', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/light.png' },
      ],
      descriptionTh: 'ยิงดวงไฟเวทไปแปะผนังถ้ำหรือเพดาน Heartwood ไม่ต้องพก Torch เต็มกระเป๋า',
      upgradeTipTh: 'เปลี่ยนสีดวงไฟในแท็บ Color ของหนังสือเวทให้เข้ากับธีมทีมได้',
    },
    {
      id: 'combo-leap',
      nameTh: 'พุ่งข้ามเหว & แก้ Puzzle',
      category: 'explore',
      tierLabel: 'ต้น–กลางเกม',
      glyphs: [
        { name: 'Self', role: 'Form', iconPath: './assets/items/ars_nouveau/glyphs/self.png' },
        { name: 'Leap', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/leap.png' },
        { name: 'Slowfall', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/slowfall.png' },
      ],
      descriptionTh: 'ดีดตัวเองขึ้นสูงหรือพุ่งไปข้างหน้าแล้วร่อนลงพื้นอย่างปลอดภัย ไม่ตายจาก Fall Damage',
      upgradeTipTh: 'เติม Amplify หลัง Leap เพื่อกระโดดสูงขึ้นอีกขั้นตอนสำรวจ Canopy Walk',
    },
    {
      id: 'combo-bolt',
      nameTh: 'ศรเวทโจมตีพื้นฐาน',
      category: 'combat',
      tierLabel: 'ต้น–กลางเกม',
      glyphs: [
        { name: 'Projectile', role: 'Form', iconPath: './assets/items/ars_nouveau/glyphs/projectile.png' },
        { name: 'Harm', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/harm.png' },
        { name: 'Amplify', role: 'Augment', iconPath: './assets/items/ars_nouveau/glyphs/amplify.png' },
      ],
      descriptionTh: 'คาถาโจมตีระยะไกลหลักสำหรับลุย Trial Spawner ของ Heartwood ใช้ Mana คุ้มค่า',
      upgradeTipTh: 'เมื่อมีสมุด Tier 2–3 สามารถซ้อน Amplify เพิ่มหรือเติม Ignite / Freeze ต่อท้าย',
    },
    {
      id: 'combo-heal',
      nameTh: 'ฮีลเพื่อนในทีม (Co-op)',
      category: 'coop',
      tierLabel: 'กลางเกม',
      glyphs: [
        { name: 'Touch', role: 'Form', iconPath: './assets/items/ars_nouveau/glyphs/touch.png' },
        { name: 'Heal', role: 'Effect', iconPath: './assets/items/ars_nouveau/glyphs/heal.png' },
        { name: 'Amplify', role: 'Augment', iconPath: './assets/items/ars_nouveau/glyphs/amplify.png' },
      ],
      descriptionTh: 'เข้าไปแตะเพื่อนที่เลือดน้อยเพื่อฟื้นพลังชีวิตทันที หรือเปลี่ยน Touch เป็น Self เพื่อฮีลตัวเอง',
      upgradeTipTh: 'เหมาะมากสำหรับปาร์ตี้ 2–6 คนตอนลุยดันเจี้ยนและบอสในแพ็ก',
    },
  ],
  tierShowcases: [
    {
      id: 'ars-spellbook-tiers',
      titleTh: 'ระดับหนังสือเวทมนตร์ (Tier 1 → 2 → 3)',
      subtitleTh: 'คลิกเลือกแต่ละระดับเพื่อดูขอบเขต Glyph, ค่า Mana และวัตถุดิบหลัก',
      previewItemId: 'ars_nouveau:novice_spell_book',
      previewIngredients: [
        { itemId: 'ars_nouveau:source_gem', count: 2 },
        { itemId: 'minecraft:amethyst_shard', count: 2 },
      ],
      rows: [
        {
          id: 'tier-1',
          badgeLabel: 'T1',
          titleTh: 'Novice Spell Book',
          subtitleTh: 'ปลดล็อก Glyph ขั้นต้น • คราฟต์ได้ตั้งแต่ต้นเกม',
          calloutTh: 'ขั้นที่ 1: เหมาะสำหรับช่วงต้นเกม ขุดแร่ จุดแสง และโจมตีระยะไกลพื้นฐาน',
          previewItemId: 'ars_nouveau:novice_spell_book',
          previewIngredients: [
            { itemId: 'minecraft:book', count: 1 },
            { itemId: 'minecraft:iron_sword', count: 1 },
          ],
        },
        {
          id: 'tier-2',
          badgeLabel: 'T2',
          titleTh: 'Apprentice Spell Book',
          subtitleTh: 'ปลดล็อก Glyph ขั้นกลาง + Augment หนัก (ทำจากแท่น Apparatus)',
          calloutTh: 'ขั้นที่ 2: เสริมคอมโบ AOE, Heal และเคลื่อนที่เร็วขึ้นสำหรับลง Heartwood',
          previewItemId: 'ars_nouveau:apprentice_spell_book',
          previewIngredients: [
            { itemId: 'minecraft:obsidian', count: 1 },
            { itemId: 'minecraft:emerald', count: 2 },
          ],
        },
        {
          id: 'tier-3',
          badgeLabel: 'T3',
          titleTh: 'Archmage Spell Book',
          subtitleTh: 'ปลดล็อกทุก Glyph + โจมตีบอสเต็มรูปแบบ (Endgame)',
          calloutTh: 'ขั้นที่ 3: ยิ่งระดับสูงยิ่งแรงและยืดหยุ่น — ปิดท้ายด้วยคอมโบ Co-op ล่าบอส',
          previewItemId: 'ars_nouveau:archmage_spell_book',
          previewIngredients: [
            { itemId: 'minecraft:blaze_rod', count: 2 },
            { itemId: 'minecraft:diamond', count: 2 },
          ],
        },
      ],
    },
  ],
  interactiveGuides: [
    {
      id: 'spellbook-ui',
      titleTh: 'เจาะลึกหน้าจอ Spell Book (Texture จริงจาก Ars Nouveau)',
      subtitleTh: 'คลิกที่จุดตัวเลขหรือกดเล่น Step-by-Step เพื่อเข้าใจหน้าที่ของแต่ละส่วนในหนังสือเวท',
      mockupId: 'ars-spellbook-gui',
      aspectRatio: '290/188',
      hotspots: [
        {
          id: 'sb-tabs',
          step: 1,
          x: 93,
          y: 12,
          titleTh: 'แท็บช่องเก็บคาถา (10 Slots)',
          descriptionTh:
            'บันทึกคาถาแยกกันได้สูงสุด 10 บท เช่น ช่อง 1 สำหรับขุดแร่ ช่อง 2 สำหรับฮีลเพื่อน ช่อง 3 สำหรับโจมตีบอส สลับได้ด้วยปุ่มคีย์ลัด V หรือวงล้อคาถา',
          highlightArea: { x: 88, y: 12, w: 10, h: 70 },
        },
        {
          id: 'sb-strip',
          step: 2,
          x: 83,
          y: 76,
          titleTh: 'แถบเรียงคาถา (Form → Effect → Augment)',
          descriptionTh:
            'หัวใจของการสร้างเวท! ช่องแรกต้องเป็น Form เสมอ (เช่น Projectile หรือ Self) ตามด้วย Effect (เช่น Harm, Heal, Break) และปิดท้ายด้วย Augment เพื่อเสริมพลัง',
          highlightArea: { x: 11, y: 69, w: 73, h: 15 },
        },
        {
          id: 'sb-glyphs',
          step: 3,
          x: 49,
          y: 12,
          titleTh: 'คลัง Glyph (หน้าซ้าย–ขวา)',
          descriptionTh:
            'เลือกไอคอน Glyph จริงที่ปลดล็อกผ่าน Scribes’ Table — คลิกเพื่อเพิ่มเข้าแถบคาถาด้านล่าง (หน้าซ้าย: Form & Effect / หน้าขวา: Augment เสริมพลัง)',
          highlightArea: { x: 9, y: 11, w: 78, h: 52 },
        },
        {
          id: 'sb-mana',
          step: 4,
          x: 9,
          y: 94,
          titleTh: 'ชื่อคาถา & แถบการใช้ Mana',
          descriptionTh:
            'ตั้งชื่อคาถาเป็นภาษาไทย/อังกฤษให้จำง่าย พร้อมดูค่า Mana ที่ใช้ต่อการร่าย 1 ครั้งเทียบกับ Max Mana ปัจจุบัน',
          highlightArea: { x: 11, y: 84, w: 41, h: 11 },
        },
        {
          id: 'sb-create',
          step: 5,
          x: 79,
          y: 89,
          titleTh: 'ปุ่ม Create (บันทึกคาถา)',
          descriptionTh:
            'เมื่อจัดลำดับ Glyph ถูกต้องแล้วกด Create เพื่อบันทึกคาถาลงแท็บที่เลือก จากนั้นปิดหน้าต่างแล้วคลิกขวาเพื่อร่ายเวทได้ทันที!',
          highlightArea: { x: 56, y: 84, w: 23, h: 11 },
        },
      ],
    },
  ],
  commands: [
    {
      command: '/ars-nouveau toggle-light',
      descriptionTh: 'เปิด/ปิดเอฟเฟกต์แสงเวทบางส่วนหากเครื่องเพื่อนในทีมกระตุกตอนต่อสู้พร้อมกันหลายคน',
    },
  ],
  coopTipsTh: [
    "สร้าง Scribes' Table ไว้กลางฐานบ้านหนึ่งโต๊ะแล้วแบ่งกันคราฟต์ Glyph เพื่อลดการฟาร์มซ้ำซ้อน",
    'สายสนับสนุนในปาร์ตี้ 2–6 คนควรเตรียมคาถา Touch + Heal + Amplify ไว้ช่วยเพื่อนในห้อง Trial Spawner ของ Heartwood',
    'หากทีมปรับสูตร KubeJS ในอนาคต แค่เปิด isKubeJsModified: true และใส่ originalGrid ในไฟล์ ars-nouveau.ts ป้ายและปุ่มเทียบสูตรจะแสดงให้เองทันที',
  ],
};
