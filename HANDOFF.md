# White Scythe Magic — Handoff Summary (2026-12-25)

## รุ่น 4: หน้าตาแบบเมนูในเกม (2026-12-25)

- **แนวหน้าตา:** ใช้หน้าตาของ Minecraft เองแทนธีมเข้มขอบทองเดิม หน้าแรกคือหน้าเปิดเกม, เส้นทางเล่นคือหน้าต่างความก้าวหน้า, รายการม็อดคือหน้าเลือกโลก, ปุ่มเป็นปุ่มหิน `.mc-btn`
- **ฟอนต์:** ชื่อเว็บ `Jacquard 24`, หัวข้อ `Noto Sans Thai` แคบหนา (`.head`), เนื้อความ `Noto Sans Thai Looped`
- **ไฟล์ใหม่:** `src/components/home/ModList.tsx`, `src/components/icons/PixelIcon.tsx`, `src/components/common/CommandLine.tsx`, พื้นผิวที่วาดเองใน `src/assets/ui/`, ภาพหัวเว็บใน `public/assets/title/`
- **ไฟล์ที่ลบเพราะไม่มีใครใช้:** `src/components/badges/`, `src/components/home/ModGrid.tsx`, `src/data/categories.ts`
- **ห้ามเติมกลับ:** แสงฟุ้ง, ไล่สี, ป้ายมนกลม, การ์ดซ้อนการ์ด, เส้นสีข้างการ์ด, อีโมจิ
- ฉาก 3 มิติทั้งหมดใช้ตำแหน่ง จังหวะ และปุ่มเดิม

### รอบแก้ข้อมูล 1 (2026-12-25)

- **ติดตั้งแพ็ก:** ช่องแรกในเส้นทางเล่น (`#/chapter/install`) มีปุ่มบนหน้าแรกและค้นเจอ ใช้ `howTo` กับ `notesTh` ใน `src/data/chapters.ts` ช่องนี้ไม่มีเลขบท หน้าเว็บจึงเปิดที่ตัวที่สองของรายการ อย่าย้ายลำดับ
- **Yggdrasil อิงม็อดรุ่น 1.2.0:** Trial Spawner 10 จุด (ห้องต่อสู้ 8 ห้อง กับตัวเฝ้าห้องสมบัติ 2 จุด), ศัตรูแต่ละชั้น, วิธีหาแผนที่, โอกาสเจอเมือง Rootbank กับท่าเรือเก่า
- **เมื่อแพ็กเปลี่ยนไปใช้ Yggdrasil Basin 1.3.0:** แก้เรื่องกิ่งบนพื้นใหม่ รุ่น 1.2.0 กิ่งใหญ่บนพื้นเป็น Dark Oak ส่วน 1.3.0 เป็นไม้อิกดราซิล (เส้นทางเล่นขั้น 3 และหน้าไอเทม `yggdrasil_wood`)
- **Ars Nouveau อิงรุ่น 5.14.0:** ถ้าเทียบกับซอร์สให้ใช้สาขา `main` สาขา `1.21.x` เป็นรุ่นเก่ากว่า
- **รูปของ Ars Nouveau 48 ไฟล์** (`public/assets/items/ars_nouveau` 40, `public/assets/gui/ars_nouveau` 8) ผู้สร้างสงวนลิขสิทธิ์ ต้องขออนุญาตก่อน ถ้าไม่ได้รับอนุญาตให้ถอดออก

## รุ่น 3: หน้าตาใหม่ (รวมเข้า `main` และขึ้นเว็บจริงแล้วเมื่อ 2026-12-24)

- **หน้าแรก:** ทางลัด 4 ช่อง, เส้นทางเล่น 6 บท, การ์ดม็อด, สถานที่เด่น 8 แห่ง, จุดที่แพ็กปรับ
- **หน้าม็อด:** หน้าเดียวยาว มีสารบัญ แสดงเฉพาะส่วนที่มีข้อมูล เส้นทางเล่นเลือกดูทีละขั้น
- **หน้าไอเทม 41 หน้า:** ได้มาจากไหน เอาไปทำอะไร วิธีทำ ภาพเคลื่อนไหว และวิธีใช้
- **ช่องค้นหาบนหัวเว็บ:** ม็อด ไอเทม สถานที่ ขั้นตอน
- **ลิงก์:** `#/mod/<slug>/item/<ชื่อ>`, `#/mod/<slug>/step/<n>`, `#/chapter/<id>` ลิงก์เดิมใช้ได้
- **คำสั่งตรวจใหม่:** `npm run data:check`
- **เพิ่มม็อดใหม่:** ดู `docs/NEW-MOD-TEMPLATE.md`
- **แผนภาพ Heartwood:** ใช้ภาพผ่าต้นไม้ของม็อด `public/assets/guides/heartwood-cutaway.webp` มีจุดกด 9 จุด
- **แผงเลือกระดับ:** ตั้งสีด้วย `accent` และป้ายเตือนสีแดงด้วย `isWarning` ในแต่ละแถวของ `tierShowcases`
- **วงแสงตอนทำสำเร็จ:** `src/components/common/SuccessBurst.tsx` ใช้ใน 6 ฉากกับแผงเลือกระดับ ส่วนตารางคราฟต์ยังเป็นภาพนิ่ง

ยังไม่ได้ตรวจ: มือถือเครื่องจริง, เบราว์เซอร์อื่นนอกจาก Chromium, ความถูกต้องของสูตรในเกม

---

# บันทึกรุ่น 2 (2026-12-23)

## สิ่งที่เปลี่ยนในรุ่น 2 (รวมเข้า `main` เมื่อ 2026-12-23)

- **หน้าใหม่ 5 หน้า:** Terralith, Oh The Biomes We've Gone, YUNG's Cave Biomes, Tectonic, Geophilic
- **แท็บ "สถานที่น่าไป":** การ์ดไบโอม/สิ่งก่อสร้าง 70 จุด คัดลอกคำสั่ง `/locate` ได้ และค้นจากหน้าแรกได้
- **ป้ายสถานะม็อด:** `installed` / `planned` (Ars Nouveau เป็น `planned` เพราะยังไม่อยู่ในแพ็ก)
- **แก้ Yggdrasil Basin:** ห้องลับไม่มี Root Key, ประตูลับอยู่โคนต้นชั้น 7, ของหายากใน Root Vault, ไม้ไม่กันไฟ
- **แก้ Ars Nouveau:** สูตรผิด 3 สูตร, เพิ่ม 7 สูตร, สมุด Tier 2 ทำบนโต๊ะคราฟต์, ฉาก Apparatus ใช้ตัวอย่าง Dominion Wand, คำสั่ง `/ars-light`
- **จุดที่แพ็กปรับ config 6 จุด:** Tectonic 3, BWG 2 (รวม TerraBlender), YUNG's 1
- **`npm run sync:check`:** ตรวจรุ่นม็อดและค่า config ล้มเมื่อไม่ตรง (ใช้ในเครื่องเท่านั้น)

## ยังค้าง

- เหตุผลที่แพ็กปรับ config (การ์ดแสดงเฉพาะผล)
- ภาพสถานที่มีแล้ว 25 จาก 70 จุด (Terralith จากวิกิ CC BY-SA 4.0, BWG/YUNG's ดึงแสดงจากแกลเลอรี Modrinth) ที่เหลือรอภาพถ่ายในเกม
- ไอคอนไอเทมของ BWG และ YUNG's มาจากไฟล์ม็อดซึ่งสงวนลิขสิทธิ์ ถ้าเจ้าของขอให้ถอด ลบ `public/assets/items/biomeswevegone` กับ `yungscavebiomes` แล้วลบบรรทัด `icon` ใน `src/data/items.ts`
- คำแนะนำปิด Use Fog Occlusion เพื่อเห็นพายุทราย รอทดสอบในเกม
- เมื่อเพิ่ม Ars Nouveau เข้าแพ็ก: ใส่ `packwizFile`, `version`, เปลี่ยน `status` และตรวจสูตรกับรุ่นจริง

---

# บันทึกเดิม (2026-12-21)

สรุปงานทั้งหมดที่ทำเสร็จในวันที่ **21 ธ.ค. 2026** สำหรับเปิดอ่านและทำต่อจากเครื่องที่บ้านครับ

---

## 🔗 ลิงก์สำคัญ
- **GitHub Repo (เว็บคู่มือ):** https://github.com/NoNgNoN777/white-scythe-guide
- **เว็บออนไลน์ (GitHub Pages):** https://nongnon777.github.io/white-scythe-guide/
  - หน้า **Ars Nouveau:** https://nongnon777.github.io/white-scythe-guide/#/mod/ars-nouveau
  - หน้า **Yggdrasil Basin:** https://nongnon777.github.io/white-scythe-guide/#/mod/yggdrasil-basin
- **Modpack Repo หลัก:** `D:\minecraft\White-Scythe-Magic` (MC `1.21.1` / `NeoForge 21.1.268`, `packwiz` + `KubeJS`)
- **Mod Source ของทีม:** `D:\minecraft\YggdrasilBasinMod`

---

## ✅ สิ่งที่ทำเสร็จแล้ววันนี้

### 1. สถาปัตยกรรมเว็บ & ธีม Dark Fantasy RPG (ธีมนี้ถูกแทนด้วยรุ่น 4 ด้านบน)
- **Tech Stack:** `Vite 6` + `React 19` + `TypeScript` + `Tailwind CSS v4` + `Framer Motion` + `lucide-react`
- **Routing:** Hash-based (`#/` และ `#/mod/<slug>`) Deploy ขึ้น GitHub Pages ฟรี 100% ผ่าน `.github/workflows/deploy.yml`
- **Data-Driven:** แยกข้อมูลเป็น `src/types/guide.ts`, `src/data/items.ts`, `src/data/mods/<slug>.ts`
- **หน้าแรก (`HomePage.tsx`):** ค้นหาชื่อม็อด/ไอเทมไทย-อังกฤษ, กรองหมวดหมู่, และสวิตช์ **"เฉพาะม็อดที่ปรับ Config/สูตร"**
- **หน้าม็อดรายตัว (`ModDetailPage.tsx`):** โครงสร้าง **4 แท็บมาตรฐาน**:
  1. `ภาพรวม & จุดปรับแต่ง` (Summary, Highlights, ไอเทมเด่น, Override Diffs, Commands, Co-op Tips)
  2. `เส้นทางเล่น (ต้น → กลางเกม)` (Stage filter `ต้นเกม` / `กลางเกม`, 6 ขั้น, ตารางคราฟต์, ฉาก Isometric 3D, เช็กลิสต์, การ์ดคู่หู/สมบัติ)
  3. `สูตรคาถาแนะนำ` (แสดงเฉพาะม็อดที่มี `spellCombos`)
  4. `GUI & ระดับอุปกรณ์` (Hotspot Viewer + Interactive Tier Showcase)
- **สคริปต์เช็กซิงก์:** `scripts/sync-packwiz.mjs` (`npm run sync:check`) เทียบ `src/data/mods/*.ts` กับ `mods/*.pw.toml` ใน `White-Scythe-Magic`

### 2. ม็อดหลักที่ทำเสร็จแล้ว (2 ม็อด)

#### ✨ `Ars Nouveau` (`src/data/mods/ars-nouveau.ts`)
- ดึงภาพ **3D Render จริงจาก `assets.ars.guide`** ครบ 14 ชิ้น (`novice/apprentice/archmage_spell_book`, `scribes_table`, `imbuement_chamber`, `source_jar`, `agronomic_sourcelink`, `volcanic_sourcelink`, `relay`, `arcane_core`, `enchanting_apparatus`, `arcane_pedestal`, `archwood_planks`, `archwood_slab`) + Glyph จริง 13 ชิ้น + GUI จริง (`spell_book_template.png` ฯลฯ)
- **สูตรต้นฉบับ 4 สูตร** (ภาพนิ่งกรอบหิน + Tooltip สไตล์ Minecraft): `Novice Spell Book`, `Imbuement Chamber`, `Scribes' Table`, `Source Jar`
- **3 ฉาก Isometric 3D เคลื่อนไหว:**
  - `ImbuementChamberDiorama.tsx` (3×3) — มีปุ่มสลับ `วางเดี่ยว (ต้นเกม)` vs `มี Source Jar`
  - `SourceNetworkDiorama.tsx` (5×5) — แปลงผัก → `Agronomic Sourcelink` → `Source Jar` → `Source Relay` + `Dominion Wand`
  - `EnchantingApparatusAnimator.tsx` (5×5) — วาง `Core` + `Apparatus` → `Pedestal ×4` + `Source Jar` → ใส่ของ → หลอมเป็น `Apprentice Spell Book`
- **สูตรคาถาแนะนำ 5 คอมโบ** (Tab 3) ใช้ไอคอน Glyph จริง
- **หน้าจอ `Spell Book` GUI จริงพร้อม Hotspot 1–5** + **Tier Showcase 1→2→3** (Tab 4)

#### 🏛️ `Yggdrasil Basin` (`src/data/mods/yggdrasil-basin.ts`)
- ดึงข้อมูลจริงจาก `D:\minecraft\YggdrasilBasinMod` + texture `root_key.png` จริง + texture Minecraft `1.21.1` จริง 11 ไฟล์
- **ซิงก์แล้วกับ `packwiz`:** `mods/yggdrasil-basin.pw.toml` (`yggdrasil-basin-1.2.0.jar`, `side=both`)
- **สูตรจริง 2 สูตร** ในขั้นที่ 3 (รองรับ `extraRecipeId`): `yggdrasil_planks`, `yggdrasil_stairs`
- **เส้นทางเล่น 6 ขั้น (ต้น → กลางเกม)** + การ์ดขุมสมบัติ 3 ชิ้น (`Root-Splitter`, `Sapwood Bow`, `Boatman's Boots`)
- **3 ฉาก Isometric 3D เคลื่อนไหว:**
  - `RootbankDockDiorama.tsx` (5×5) — พายเรือผ่านธงเขียวคู่ → โคมอำพัน → `Old Landing` รับ `Root Key`
  - `HeartwoodDoorDiorama.tsx` (3×3) — เปลือกไม้ → ประตูลับ 1×2 เลื่อนเปิด → ม่านรากโกงกางเผยห้องลับ ×3 และ `Root Key`
  - `RootVaultDiorama.tsx` (5×5) — ปราบ `Trial Spawner` → `Root Key` เปิด `Root Vault` (Per-player Co-op) → ของรางวัล + ลิฟต์ฟองอากาศ
- **แผนภาพผ่าตัดขวาง Heartwood 10 ชั้น (Hotspot 1–6)** + **Depth Tier Showcase (F1–3, F4–7, F8–10)**

### 3. ประสิทธิภาพ & GitHub Pages
- ย้าย `stone_bricks.png` เข้า `src/assets/` ให้ Vite ฝังลง CSS (ไม่หายเมื่ออยู่ใต้ subpath `/white-scythe-guide/`)
- แก้บั๊กตำแหน่งบล็อกไม่ตรงช่องใน Isometric 3D ทั้งหมดโดยแยก `<div>` นอกล็อกพิกัด `left/top/width%` และ `-translate-x-1/2 -translate-y-full` ออกจาก `<motion.div>` ข้างใน
- เพิ่ม `useInView` หยุดแอนิเมชันเมื่อพ้นจอ + CSS `@keyframes iso-dash` แทน JS loop
- แยก bundle ด้วย `manualChunks` (`vendor-react`, `vendor-icons`, `vendor-motion`) และ `React.lazy` หน้า `ModDetailPage` (build ผ่าน **0 errors, 0 warnings**)

### ประวัติ Commit วันนี้
- `be43629` — `feat: initial White Scythe Magic interactive modpack guide`
- `d32087e` — `fix: exact isometric block alignment and optimize diorama & bundle perf`
- `1a2a2ea` — `feat: upgrade Yggdrasil Basin guide with 3 isometric 3D dioramas and real textures`

---

## 📐 ข้อตกลงการออกแบบ (ยึดไว้เมื่อทำม็อดถัดไป)
1. **เลือกเฉพาะม็อดหลัก** ของแพ็กมาทำ ไม่ต้องทำครบทุกม็อดย่อย/performance
2. **ตารางคราฟต์เป็นภาพนิ่ง** กรอบหิน (`stone-brick-frame`) ขอบทอง + Tooltip สไตล์ Minecraft (ไม่ใส่ปุ่ม Play/Step บนตารางคราฟต์)
3. **ใช้ภาพ Texture / 3D Render จริงจากเกม** — ถ้าเป็นภาพ 3D ความละเอียดสูงให้ตั้ง `smoothIcon: true` และห้ามใช้ GeckoLib 3D UV atlas มาโชว์เป็นไอคอน 2D
4. **ทุกฉาก Isometric 3D:** ต้องแยก `<div>` นอกสำหรับล็อกพิกัด `left / top / width% / translate` และให้ `<motion.div>` อยู่ข้างในเสมอ + ใช้ `useInView` และ `.iso-dash-line` เพื่อประสิทธิภาพ

---

## 🚀 วิธีเปิดทำต่อที่เครื่องบ้าน

```powershell
# ถ้ายังไม่มีโฟลเดอร์ในเครื่องบ้าน
git clone https://github.com/NoNgNoN777/white-scythe-guide.git
cd white-scythe-guide
npm install

# ถ้ามีอยู่แล้ว
git pull

# คำสั่งที่ใช้บ่อย
npm run dev          # เปิดดู local
npm run build        # ตรวจ TypeScript + build production
npm run sync:check   # เช็กเทียบกับ mods/*.pw.toml (ตั้ง $env:PACKWIZ_DIR ได้ถ้า path ต่างกัน)
```

> ทุกครั้งที่ `git push origin main` GitHub Actions จะ build และ deploy อัปเดตเว็บ https://nongnon777.github.io/white-scythe-guide/ ให้อัตโนมัติ

---

## 📝 สิ่งที่ต้องทำต่อ (Next Steps / Backlog)
1. **เพิ่มม็อดหลักตัวถัดไป** โดยใช้แม่แบบ 4 แท็บเดียวกัน (หมวดที่ยังว่างอยู่: `บอส & อาวุธ`, `Tame คู่หู`, `QoL`)
   - คัดชื่อม็อดหลักจาก `White-Scythe-Magic/mods/` เมื่อเพิ่มม็อดเข้าแพ็กแล้ว
2. **ซิงก์ข้อมูล Override จริงจาก `White-Scythe-Magic`:**
   - เมื่อทีมเพิ่ม `Ars Nouveau` เข้า `packwiz` แล้ว ให้ใส่ `packwizFile` ใน `src/data/mods/ars-nouveau.ts`
   - เมื่อแก้สูตรใน `kubejs/server_scripts/02_recipes.js` หรือแก้ `config/` ให้เติม `isKubeJsModified: true` + `originalGrid` + `overrides[]` เพื่อเปิดป้ายเทียบก่อน-หลัง
3. **ปรับแก้เล็กน้อย (optional, ไม่เร่งด่วน):**
   - On narrow mobile panes (~500px), Step 4's `"3 ส่งข้ามระยะด้วย Relay"` button in `SourceNetworkDiorama` truncates slightly with `...`
   - ยืนยันตำแหน่งหมุด Hotspot `#6` ในแผนภาพผ่าตัดขวาง Heartwood บนหน้าออนไลน์จริงหลัง push ล่าสุด (`x: 38, y: 84`)
   - อัปเดต `src/data/items.ts` เพิ่ม `packwizFile` หรือสร้างสคริปต์ดึงรายการ KubeJS อัตโนมัติเมื่อสูตรเริ่มเยอะขึ้น
