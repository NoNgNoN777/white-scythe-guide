import { getItem } from '../../data/items';
import { scrollIfSameHash } from '../../lib/jump';
import type { HomeSection } from '../../lib/routes';
import { ItemIcon } from '../icons/ItemIcon';

export interface QuickLink {
  section: HomeSection;
  titleTh: string;
  subTh: string;
  iconItemId: string;
  color: string;
}

export function HomeHero({ links }: { links: QuickLink[] }) {
  return (
    <header className="rounded-[10px] border border-obsidian-700 bg-gradient-to-b from-obsidian-800 to-obsidian-900 p-5 sm:p-8">
      <h1 className="font-display text-3xl leading-tight font-bold text-gold-200 sm:text-5xl">White Scythe Magic</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-parchment-50 sm:text-lg">
        คู่มือเล่นแพ็กนี้เป็นภาษาไทย บอกว่ามีม็อดอะไร ไปไหนก่อน และของแต่ละชิ้นทำอย่างไร
      </p>
      <p className="mt-2 text-sm text-parchment-300">Minecraft 1.21.1 · NeoForge · เล่นด้วยกัน 2–6 คน</p>

      <nav aria-label="ทางลัด" className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {links.map((link) => (
          <a
            key={link.section}
            href={`#/${link.section}`}
            onClick={(event) => scrollIfSameHash(event, link.section)}
            style={{ borderTopColor: link.color }}
            className="flex min-w-0 flex-col items-start gap-2 rounded-lg border border-t-[3px] border-obsidian-700 bg-obsidian-950 p-3 transition-colors sm:flex-row sm:items-center sm:gap-3 hover:bg-obsidian-800"
          >
            <span aria-hidden="true" className="flex shrink-0">
              <ItemIcon item={getItem(link.iconItemId)} size={34} />
            </span>
            <span className="min-w-0">
              <span className="block text-base leading-snug font-bold text-parchment-50">{link.titleTh}</span>
              <span className="block text-sm" style={{ color: link.color }}>
                {link.subTh}
              </span>
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}
