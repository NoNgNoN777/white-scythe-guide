export interface PlaceImage {
  src: string;
  /** เจ้าของภาพ */
  author: string;
  /** ที่มา */
  sourceTh: string;
  /** สัญญาอนุญาตที่ให้ดัดแปลงได้ ต้องบอกด้วยว่าดัดแปลงอะไร */
  license?: { name: string; url: string; changesTh: string };
  /** หน้าของภาพนั้นที่ต้นทาง */
  creditUrl: string;
}

/** ภาพจากวิกิของผู้สร้าง สัญญาอนุญาต CC BY-SA 4.0 (ย่อและตัดขอบแล้ว) */
const wiki = (file: string, user: string, page: string): PlaceImage => ({
  src: `./assets/places/terralith/${file}`,
  author: user,
  sourceTh: 'Stardust Labs Wiki',
  license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/', changesTh: 'ย่อและตัดขอบ' },
  creditUrl: page,
});

/** ม็อดสงวนลิขสิทธิ์: แสดงจากแกลเลอรีทางการโดยตรง ห้ามคัดลอกไฟล์เข้า repo */
const gallery = (src: string, author: string, page: string): PlaceImage => ({
  src,
  author: `© ${author}`,
  sourceTh: 'Modrinth',
  creditUrl: page,
});

/** คีย์คือรหัสสถานที่เดียวกับที่ใช้ใน /locate */
export const PLACE_IMAGES: Record<string, PlaceImage> = {
  'terralith:moonlight_grove': wiki('moonlight_grove.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:Moonlight_grove_Tera_(4).png"),
  'terralith:moonlight_valley': wiki('moonlight_valley.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Moonlight_valley_waterfalls.png"),
  'terralith:lavender_forest': wiki('lavender_forest.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:2022-02-21_13.56.32.png"),
  'terralith:lavender_valley': wiki('lavender_valley.webp', "LimeSplatus", "https://stardustlabs.miraheze.org/wiki/File:Lavendervalleysplatus.png"),
  'terralith:amethyst_rainforest': wiki('amethyst_rainforest.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Amethyst_rainforest.png"),
  'terralith:amethyst_canyon': wiki('amethyst_canyon.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Amethyst_canyon_2.png"),
  'terralith:mirage_isles': wiki('mirage_isles.webp', "Ddrs", "https://stardustlabs.miraheze.org/wiki/File:MI1_terralith_v2.0.12_seed-2354615489539600950_cords-_625_-2175.png"),
  'terralith:sakura_grove': wiki('sakura_grove.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Sakura_grove.png"),
  'terralith:sakura_valley': wiki('sakura_valley.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:2022-02-21_17.31.14.png"),
  'terralith:yellowstone': wiki('yellowstone.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Yellowstone_lake.png"),
  'terralith:yosemite_cliffs': wiki('yosemite_cliffs.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Yosemite_cliffs_sunset.png"),
  'terralith:volcanic_peaks': wiki('volcanic_peaks.webp', "WhisperWhite", "https://stardustlabs.miraheze.org/wiki/File:Volcanic_peaks_savanna.png"),
  'terralith:volcanic_crater': wiki('volcanic_crater.webp', "Ddrs", "https://stardustlabs.miraheze.org/wiki/File:Volcanic_crater(2)_TL2.1.png"),
  'terralith:caldera': wiki('caldera.webp', "Ezzo", "https://stardustlabs.miraheze.org/wiki/File:Caldera_basin.png"),
  'terralith:cave/frostfire_caves': wiki('cave_frostfire_caves.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:Frostfire_cave_458.png"),
  'terralith:cave/fungal_caves': wiki('cave_fungal_caves.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:Fungal_cave_with_mineshaft_1.png"),
  'terralith:cave/underground_jungle': wiki('cave_underground_jungle.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:Underground_jungle_biome3.png"),
  'terralith:fortified_village': wiki('fortified_village.webp', "Ddrs", "https://stardustlabs.miraheze.org/wiki/File:Fortified_village(1)_TL2.1.png"),
  'terralith:spire': wiki('spire.webp', "Ddrs", "https://stardustlabs.miraheze.org/wiki/File:Spire(2)_TL2.1.png"),
  'terralith:underground/giant_bee_hive': wiki('underground_giant_bee_hive.webp', "Tera458", "https://stardustlabs.miraheze.org/wiki/File:Mega_mantle_cave.png"),
  'biomeswevegone:skyris_vale': gallery('https://cdn.modrinth.com/data/NTi7d3Xc/images/3b9fd14fdb89ccd0fa52502b775e0e0103551bfc_350.webp', 'Potion Studios', 'https://modrinth.com/mod/oh-the-biomes-weve-gone/gallery'),
  'biomeswevegone:pale_bog': gallery('https://cdn.modrinth.com/data/NTi7d3Xc/images/ec6b04d56734968fb10ea4acd3b83be51f09a98d_350.webp', 'Potion Studios', 'https://modrinth.com/mod/oh-the-biomes-weve-gone/gallery'),
  'biomeswevegone:village/salem': gallery('https://cdn.modrinth.com/data/NTi7d3Xc/images/4936f595be297735b3d73f6d2f919ff0e7500e2e_350.webp', 'Potion Studios', 'https://modrinth.com/mod/oh-the-biomes-weve-gone/gallery'),
  'yungscavebiomes:frosted_caves': gallery('https://cdn.modrinth.com/data/cs7iGVq1/images/7223ebb9dbbd4dfd9e85b91afb26c9249613583b_350.webp', 'YUNG', 'https://modrinth.com/mod/yungs-cave-biomes/gallery'),
  'yungscavebiomes:lost_caves': gallery('https://cdn.modrinth.com/data/cs7iGVq1/images/eebdc0d126e971e76fb00fea0d1af04958e45e9a_350.webp', 'YUNG', 'https://modrinth.com/mod/yungs-cave-biomes/gallery'),
};
