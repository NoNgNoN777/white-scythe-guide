// ตรวจว่าคู่มือยังตรงกับแพ็ก: สถานะม็อด รุ่น และค่า config ที่เว็บอ้างถึง
// ใช้ในเครื่องเท่านั้น (CI อ่าน repo แพ็กซึ่งเป็นส่วนตัวไม่ได้)
import fs from 'node:fs';
import path from 'node:path';

const PACKWIZ_DIR =
  process.env.PACKWIZ_DIR || 'D:\\minecraft\\White-Scythe-Magic';
const GUIDE_MODS_DIR = path.resolve(process.cwd(), 'src', 'data', 'mods');

// ค่าที่การ์ด "จุดที่ปรับต่างจากต้นฉบับ" บนเว็บอ้างถึง (intro_message ไม่มีการ์ด แต่เก็บไว้กันลืม)
const CONFIG_CHECKS = [
  ['config/tectonic.json', 'vertical_scale', '1.3'],
  ['config/tectonic.json', 'elevation_boost', '0.1'],
  ['config/tectonic.json', 'ocean_offset', '-0.6'],
  ['config/biomeswevegone/world_generation.json', 'region_1_weight', '6'],
  ['config/biomeswevegone/world_generation.json', 'region_2_weight', '6'],
  ['config/biomeswevegone/world_generation.json', 'region_3_weight', '6'],
  ['config/terrablender.toml', 'overworld_region_size', '2'],
  ['config/yungscavebiomes-neoforge-1_21_1.toml', 'Render Extra Particles During Sandstorms', 'false'],
  ['config/terralith.json', 'intro_message', 'false'],
];

const errors = [];
const warnings = [];

/** อ่านฟิลด์ระดับบนสุดของ ModGuide (ย่อหน้า 2 ช่อง) */
function guideField(content, key) {
  const match = content.match(new RegExp(`^  ${key}:\\s*(['"])(.*?)\\1`, 'm'));
  return match ? match[2] : null;
}

/** อ่านค่า key จากไฟล์ json (มีคอมเมนต์ได้) หรือ toml */
function configValue(content, key) {
  const match = content.match(
    new RegExp(`^\\s*"?${key}"?\\s*[:=]\\s*([^,\\s]+)`, 'm')
  );
  return match ? match[1] : null;
}

function checkGuide(file) {
  const content = fs.readFileSync(path.join(GUIDE_MODS_DIR, file), 'utf8');
  const name = guideField(content, 'name') ?? file;
  const slug = guideField(content, 'slug');
  const status = guideField(content, 'status');
  const version = guideField(content, 'version');
  const packwizFile = guideField(content, 'packwizFile');

  if (status === 'planned') {
    if (fs.existsSync(path.join(PACKWIZ_DIR, 'mods', `${slug}.pw.toml`))) {
      warnings.push(`${name}: มี mods/${slug}.pw.toml ในแพ็กแล้ว ควรเปลี่ยนสถานะเป็น installed`);
    } else {
      console.log(`  • [PLANNED] ${name}`);
    }
    return;
  }

  if (status !== 'installed') {
    errors.push(`${name}: ไม่มี status`);
    return;
  }
  if (!packwizFile) {
    errors.push(`${name}: installed แต่ไม่มี packwizFile`);
    return;
  }

  const pwPath = path.join(PACKWIZ_DIR, packwizFile);
  if (!fs.existsSync(pwPath)) {
    errors.push(`${name}: ไม่พบ ${packwizFile} ในแพ็ก`);
    return;
  }

  const jar = fs.readFileSync(pwPath, 'utf8').match(/^filename\s*=\s*"([^"]+)"/m)?.[1];
  // ต้องตรงทั้งเลขรุ่น: "3.1" ต้องไม่ผ่านกับ jar รุ่น 3.1.1
  const escaped = version?.replace(/[.]/g, '\\.');
  if (!jar || !version || !new RegExp(`(?<![\\d.])${escaped}(?!\\.?\\d)`).test(jar)) {
    errors.push(`${name}: รุ่นในคู่มือ (${version ?? 'ไม่มี'}) ไม่ตรงกับ ${jar ?? packwizFile}`);
    return;
  }
  console.log(`  ✅ [SYNCED] ${name} ${version} -> ${jar}`);
}

function checkConfig([file, key, expected]) {
  const fullPath = path.join(PACKWIZ_DIR, file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`${file}: ไม่พบไฟล์`);
    return;
  }
  const actual = configValue(fs.readFileSync(fullPath, 'utf8'), key);
  if (actual !== expected) {
    errors.push(`${file}: ${key} = ${actual ?? 'ไม่พบ'} แต่เว็บเขียนว่า ${expected}`);
  }
}

function main() {
  console.log(`🔍 Checking packwiz repo: ${PACKWIZ_DIR}\n`);

  if (!fs.existsSync(path.join(PACKWIZ_DIR, 'mods'))) {
    console.error(`❌ Mods directory not found: ${PACKWIZ_DIR}`);
    process.exit(1);
  }

  fs.readdirSync(GUIDE_MODS_DIR)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .sort()
    .forEach(checkGuide);

  CONFIG_CHECKS.forEach(checkConfig);

  warnings.forEach((w) => console.warn(`⚠️  ${w}`));
  errors.forEach((e) => console.error(`❌ ${e}`));
  console.log(`\nerrors: ${errors.length}, warnings: ${warnings.length}`);
  if (errors.length > 0) process.exit(1);
}

main();
