import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';
import { getModBySlug } from './data/mods';
import { HomePage } from './pages/HomePage';

const ModDetailPage = lazy(() =>
  import('./pages/ModDetailPage').then((m) => ({ default: m.ModDetailPage }))
);

function parseHashSlug(): string | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/mod\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

export function App() {
  const [slug, setSlug] = useState<string | null>(() => parseHashSlug());

  useEffect(() => {
    const onHashChange = () => {
      setSlug(parseHashSlug());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateHome = () => {
    window.location.hash = '#/';
  };

  const navigateToMod = (targetSlug: string) => {
    window.location.hash = `#/mod/${targetSlug}`;
  };

  const activeMod = slug ? getModBySlug(slug) : undefined;

  return (
    <div className="flex min-h-screen flex-col text-parchment-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-obsidian-950/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={navigateHome}
            className="flex cursor-pointer items-center gap-3 text-left group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-400/55 bg-gradient-to-br from-gold-500/25 to-arcane-600/25 text-gold-200 shadow-[0_0_14px_rgba(200,162,74,0.22)]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-wider text-parchment-50 transition-colors group-hover:text-gold-200 sm:text-base">
                WHITE SCYTHE MAGIC
              </div>
              <div className="text-[11px] text-parchment-400">
                Interactive Modpack Guide
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-2">
            <button
              type="button"
              onClick={navigateHome}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                !activeMod
                  ? 'border-gold-400/55 bg-gold-500/15 text-gold-200'
                  : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/40 hover:text-gold-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>คู่มือม็อด</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <AnimatePresence mode="wait">
          {activeMod ? (
            <motion.div
              key={activeMod.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
            >
              <Suspense
                fallback={
                  <div className="rpg-panel flex min-h-[260px] items-center justify-center rounded-2xl text-sm text-gold-200">
                    <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                    กำลังเปิดคู่มือม็อด...
                  </div>
                }
              >
                <ModDetailPage
                  key={activeMod.slug}
                  mod={activeMod}
                  onBack={navigateHome}
                />
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
            >
              <HomePage onSelectMod={navigateToMod} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-gold-500/15 bg-obsidian-950/90 py-6 text-center text-xs text-parchment-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            White Scythe Magic Guide (MVP) • Data-Driven Modpack Wiki
          </span>
          <span className="font-mono text-[11px] text-parchment-400/80">
            MC 1.21.1 • NeoForge 21.1.268 • packwiz + KubeJS
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
