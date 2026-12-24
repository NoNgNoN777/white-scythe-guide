import { ChapterExplorer } from '../components/home/ChapterExplorer';
import { HomeHero, type QuickLink } from '../components/home/HomeHero';
import { ModGrid } from '../components/home/ModGrid';
import { PackChanges } from '../components/home/PackChanges';
import { PlaceHighlights } from '../components/home/PlaceHighlights';
import { Section } from '../components/ui/Section';
import { PACK_CHAPTERS } from '../data/chapters';
import { ALL_MODS } from '../data/mods';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';

// ตัวเลขทุกตัวนับจากข้อมูลจริง
const planned = ALL_MODS.filter((m) => m.status === 'planned').length;
const placeCount = ALL_MODS.reduce((sum, m) => sum + (m.places?.length ?? 0), 0);
const changeCount = ALL_MODS.reduce((sum, m) => sum + m.overrides.length, 0);

const QUICK_LINKS: QuickLink[] = [
  {
    section: 'start',
    titleTh: 'เริ่มเล่น',
    subTh: `เส้นทาง ${PACK_CHAPTERS.length} บท →`,
    iconItemId: 'yggdrasil:root_key',
    color: '#6ee7b7',
  },
  {
    section: 'mods',
    titleTh: 'ม็อด',
    subTh: `${ALL_MODS.length - planned} ในแพ็ก · ${planned} กำลังวางแผน →`,
    iconItemId: 'ars_nouveau:novice_spell_book',
    color: '#a5b4fc',
  },
  {
    section: 'places',
    titleTh: 'สถานที่น่าไป',
    subTh: `${placeCount} แห่ง →`,
    iconItemId: 'yggdrasil:expedition_map',
    color: '#7dd3fc',
  },
  {
    section: 'pack-changes',
    titleTh: 'แพ็กนี้ปรับอะไร',
    subTh: `${changeCount} จุด →`,
    iconItemId: 'minecraft:book',
    color: '#fcd34d',
  },
];

export function HomePage({ route }: { route: Route }) {
  usePage(route, 'หน้าแรก');

  return (
    <div className="space-y-5">
      <HomeHero links={QUICK_LINKS} />

      <Section
        id="start"
        titleTh="เส้นทางเล่น"
        count={PACK_CHAPTERS.length}
        unitTh="บท"
        leadTh="ลำดับแนะนำ กดเลือกบทเพื่อดูว่าต้องทำอะไร เล่นข้ามบทได้"
      >
        <ChapterExplorer route={route} />
      </Section>

      <Section
        id="mods"
        titleTh="ม็อด"
        count={ALL_MODS.length}
        unitTh="ม็อด"
        leadTh="กดที่ม็อดเพื่อดูว่ามีอะไร ทำอะไรได้ และคราฟต์อย่างไร"
      >
        <ModGrid />
      </Section>

      <Section
        id="places"
        titleTh="สถานที่น่าไป"
        count={placeCount}
        unitTh="แห่ง"
        leadTh="เลือกจากภาพ แล้วคัดลอกคำสั่งหาพิกัดได้ (ใช้ได้เมื่อเป็นแอดมินหรือเปิดสูตรโกง)"
      >
        <PlaceHighlights />
      </Section>

      <Section id="pack-changes" titleTh="แพ็กนี้ปรับอะไร" count={changeCount} unitTh="จุด">
        <PackChanges />
      </Section>
    </div>
  );
}
