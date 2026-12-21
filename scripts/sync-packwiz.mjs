import fs from 'node:fs';
import path from 'node:path';

const PACKWIZ_DIR =
  process.env.PACKWIZ_DIR || 'D:\\minecraft\\White-Scythe-Magic';
const MODS_TOML_DIR = path.join(PACKWIZ_DIR, 'mods');
const GUIDE_MODS_DIR = path.resolve(process.cwd(), 'src', 'data', 'mods');

function parsePwToml(content) {
  const get = (key) => {
    const match = content.match(new RegExp(`^${key}\\s*=\\s*"([^"]+)"`, 'm'));
    return match ? match[1] : null;
  };
  return {
    name: get('name'),
    filename: get('filename'),
    side: get('side'),
  };
}

function main() {
  console.log(`🔍 Checking packwiz repo: ${PACKWIZ_DIR}`);

  if (!fs.existsSync(MODS_TOML_DIR)) {
    console.warn(`⚠️  Mods directory not found: ${MODS_TOML_DIR}`);
    process.exit(1);
  }

  const pwFiles = fs
    .readdirSync(MODS_TOML_DIR)
    .filter((f) => f.endsWith('.pw.toml'))
    .sort();

  const pwMap = new Map();
  for (const file of pwFiles) {
    const fullPath = path.join(MODS_TOML_DIR, file);
    const meta = parsePwToml(fs.readFileSync(fullPath, 'utf8'));
    pwMap.set(`mods/${file}`, meta);
  }

  const guideFiles = fs
    .readdirSync(GUIDE_MODS_DIR)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .sort();

  console.log(`📦 packwiz mods found: ${pwFiles.length}`);
  console.log(`📘 curated guide pages: ${guideFiles.length}\n`);

  for (const file of guideFiles) {
    const content = fs.readFileSync(path.join(GUIDE_MODS_DIR, file), 'utf8');
    const nameMatch = content.match(/name:\s*['"]([^'"]+)['"]/);
    const pwMatch = content.match(/packwizFile:\s*['"]([^'"]+)['"]/);
    const modName = nameMatch ? nameMatch[1] : file;
    const pwRef = pwMatch ? pwMatch[1] : null;

    if (!pwRef) {
      console.log(`  • [SAMPLE/UNLINKED] ${modName} (${file}) — no packwizFile set yet`);
      continue;
    }

    const meta = pwMap.get(pwRef);
    if (meta) {
      console.log(
        `  ✅ [SYNCED] ${modName} -> ${pwRef} | ${meta.filename ?? 'unknown jar'} (side=${meta.side ?? '?'})`
      );
    } else {
      console.log(`  ❌ [MISSING] ${modName} -> ${pwRef} not found in packwiz repo`);
    }
  }
}

main();
