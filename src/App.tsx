import { lazy, Suspense } from 'react';
import { Sparkles } from 'lucide-react';
import { getModBySlug } from './data/mods';
import { useRoute } from './lib/useRoute';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SearchBox } from './components/search/SearchBox';

const ModDetailPage = lazy(() =>
  import('./pages/ModDetailPage').then((m) => ({ default: m.ModDetailPage }))
);
const ItemPage = lazy(() => import('./pages/ItemPage').then((m) => ({ default: m.ItemPage })));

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
      <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-obsidian-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#/" className="group flex min-h-10 min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-400/55 bg-gradient-to-br from-gold-500/25 to-arcane-600/25 text-gold-200">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <span className="truncate font-display text-sm font-bold tracking-wider text-parchment-50 group-hover:text-gold-200 sm:text-base">
              WHITE SCYTHE MAGIC
            </span>
          </a>
          <SearchBox />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div key={key} className="page-enter">
          <Suspense
            fallback={
              <div className="flex min-h-[260px] items-center justify-center text-sm text-gold-200">
                กำลังเปิดคู่มือ...
              </div>
            }
          >
            {route.page === 'home' && <HomePage route={route} />}
            {route.page === 'mod' && mod && <ModDetailPage route={route} mod={mod} />}
            {route.page === 'item' && <ItemPage route={route} />}
            {(route.page === 'not-found' || (route.page === 'mod' && !mod)) && (
              <NotFoundPage route={route} />
            )}
          </Suspense>
        </div>
      </main>

      <footer className="border-t border-gold-500/15 bg-obsidian-950 py-6 text-center text-xs text-parchment-300">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <p>White Scythe Magic Guide · Minecraft 1.21.1 · NeoForge</p>
          <p>ไม่ใช่เว็บทางการของ Minecraft และไม่เกี่ยวข้องกับ Mojang หรือ Microsoft</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
