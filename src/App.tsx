import { lazy, Suspense } from 'react';
import scythe from './assets/ui/scythe.png';
import { SearchBox } from './components/search/SearchBox';
import { getModBySlug } from './data/mods';
import { scrollIfSameHash } from './lib/jump';
import type { HomeSection } from './lib/routes';
import { useRoute } from './lib/useRoute';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const ModDetailPage = lazy(() =>
  import('./pages/ModDetailPage').then((m) => ({ default: m.ModDetailPage }))
);
const ItemPage = lazy(() => import('./pages/ItemPage').then((m) => ({ default: m.ItemPage })));

const NAV: { section: HomeSection; labelTh: string }[] = [
  { section: 'start', labelTh: 'เส้นทางเล่น' },
  { section: 'mods', labelTh: 'ม็อด' },
  { section: 'places', labelTh: 'สถานที่' },
  { section: 'pack-changes', labelTh: 'แพ็กปรับอะไร' },
];

export function App() {
  const route = useRoute();
  const mod = route.page === 'mod' ? getModBySlug(route.slug) : undefined;

  // key ต่างกันตามม็อดและไอเทม ค่าที่เลือกไว้จะได้ไม่ค้างข้ามหน้า
  const key =
    route.page === 'mod'
      ? `mod:${route.slug}`
      : route.page === 'item'
        ? `item:${route.slug}:${route.itemName}`
        : route.page;

  return (
    <div className="flex min-h-screen flex-col text-parchment-100">
      <header className="sticky top-0 z-40 border-b-2 border-black bg-obsidian-900 shadow-[0_2px_0_rgba(255,255,255,0.1)]">
        <div className="wrap flex h-14 items-center gap-5">
          <a href="#/" aria-label="White Scythe Magic หน้าแรก" className="group flex min-h-10 min-w-0 items-center gap-2.5">
            <img src={scythe} alt="" width={32} height={32} className="pixelated shrink-0" />
            {/* หน้าแรกมีชื่อตัวใหญ่อยู่แล้ว */}
            {route.page !== 'home' && (
              <span className="truncate pt-0.5 font-title text-2xl leading-none text-white [text-shadow:2px_2px_0_#000] group-hover:text-gold-200">
                White Scythe Magic
              </span>
            )}
          </a>
          <nav aria-label="เมนูหลัก" className="hidden gap-1 lg:flex">
            {NAV.map(({ section, labelTh }) => (
              <a
                key={section}
                href={`#/${section}`}
                onClick={(event) => scrollIfSameHash(event, section)}
                className="flex min-h-10 items-center px-2.5 text-[15px] text-parchment-200 hover:text-gold-200 hover:underline hover:underline-offset-4"
              >
                {labelTh}
              </a>
            ))}
          </nav>
          <SearchBox />
        </div>
      </header>

      <main className="flex-1">
        <div key={key} className="page-enter">
          <Suspense fallback={<p className="wrap py-24 text-center text-parchment-200">กำลังเปิดคู่มือ...</p>}>
            {route.page === 'home' ? (
              <HomePage route={route} />
            ) : (
              <div className="wrap py-5 sm:py-7">
                {route.page === 'mod' && mod && <ModDetailPage route={route} mod={mod} />}
                {route.page === 'item' && <ItemPage route={route} />}
                {(route.page === 'not-found' || (route.page === 'mod' && !mod)) && <NotFoundPage route={route} />}
              </div>
            )}
          </Suspense>
        </div>
      </main>

      <footer className="mt-20 border-t-2 border-black bg-black/45 py-6 text-sm text-parchment-300">
        <div className="wrap flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
          <p>คู่มือแพ็ก White Scythe Magic · Minecraft 1.21.1 · NeoForge</p>
          <p>ไม่ใช่เว็บทางการของ Minecraft และไม่เกี่ยวข้องกับ Mojang หรือ Microsoft</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
