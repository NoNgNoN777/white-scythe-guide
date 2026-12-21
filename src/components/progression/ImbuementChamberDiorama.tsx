import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Sparkles, Zap } from 'lucide-react';

interface PhaseDef {
  step: number;
  labelTh: string;
  calloutStandalone: string;
  calloutBoosted: string;
}

const PHASES: PhaseDef[] = [
  {
    step: 1,
    labelTh: 'ใส่วัตถุดิบ',
    calloutStandalone: 'ขั้นที่ 1: คลิกขวาใส่ Lapis Lazuli หรือ Amethyst Shard ลงใน Imbuement Chamber',
    calloutBoosted: 'ขั้นที่ 1: ใส่ Lapis/Amethyst ลงเครื่อง โดยมี Source Jar วางข้างๆ รอส่งพลัง',
  },
  {
    step: 2,
    labelTh: 'กลั่นพลังเวท',
    calloutStandalone: 'ขั้นที่ 2: เครื่องจะดูดพลังรอบตัวเพื่อกลั่นเองอัตโนมัติ (ช้าหน่อยแต่ฟรี 100%)',
    calloutBoosted: 'ขั้นที่ 2: ดูดพลังงานจาก Source Jar เข้ามาเร่งความเร็ว — กลั่นเสร็จไวขึ้นมาก!',
  },
  {
    step: 3,
    labelTh: 'รับ Source Gem!',
    calloutStandalone: 'ขั้นที่ 3: กลั่นสำเร็จ → คลิกขวาเก็บ Source Gem ออกมาใช้งานได้เลย!',
    calloutBoosted: 'ขั้นที่ 3: รับ Source Gem อย่างรวดเร็ว — ทำทีละเยอะๆ กลางเกมสบายมาก!',
  },
];

// 3x3 Isometric grid inside 600x290 viewBox
const W = 600;
const H = 290;
const CX = 300;
const CY = 186;
const TW = 46;
const TH = 23;
const SLAB = 18;

function iso(gx: number, gy: number) {
  return { x: CX + (gx - gy) * TW, y: CY + (gx + gy) * TH };
}
function tilePoints(gx: number, gy: number) {
  const n = iso(gx - 0.5, gy - 0.5);
  const e = iso(gx + 0.5, gy - 0.5);
  const s = iso(gx + 0.5, gy + 0.5);
  const w = iso(gx - 0.5, gy + 0.5);
  return `${n.x},${n.y} ${e.x},${e.y} ${s.x},${s.y} ${w.x},${w.y}`;
}
const pctX = (x: number) => `${(x / W) * 100}%`;
const pctY = (y: number) => `${(y / H) * 100}%`;

const CENTER = iso(0, 0);
const JAR = iso(1, -1);

export function ImbuementChamberDiorama() {
  const [boosted, setBoosted] = useState(false);
  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const baseDelay = boosted ? 1850 : 2500;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 3 ? 1 : prev + 1));
    }, phase === 3 ? 2800 : baseDelay);
    return () => clearTimeout(timer);
  }, [isPlaying, phase, boosted]);

  const activePhase = PHASES[phase - 1];
  const slabW = iso(-1.5, 1.5);
  const slabS = iso(1.5, 1.5);
  const slabE = iso(1.5, -1.5);

  const tiles: { gx: number; gy: number; kind: 'center' | 'jar' | 'floor' }[] = [];
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      const kind = gx === 0 && gy === 0 ? 'center' : gx === 1 && gy === -1 ? 'jar' : 'floor';
      tiles.push({ gx, gy, kind });
    }
  }

  return (
    <div className="space-y-4">
      {/* Header + Mode Toggle + Playback */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-emerald-300">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Isometric 3D Imbuement Diorama
            </span>
          </div>
          <div className="mt-0.5 text-sm font-bold text-gold-200">
            วิธีกลั่น Source Gem ด้วย Imbuement Chamber (3×3)
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center rounded-lg border border-gold-500/35 bg-obsidian-950/90 p-0.5">
            <button
              type="button"
              onClick={() => {
                setBoosted(false);
                setPhase(1);
                setIsPlaying(true);
              }}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                !boosted
                  ? 'bg-emerald-500/20 text-emerald-200 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.45)]'
                  : 'text-parchment-300 hover:text-parchment-100'
              }`}
            >
              วางเดี่ยว (ต้นเกม)
            </button>
            <button
              type="button"
              onClick={() => {
                setBoosted(true);
                setPhase(1);
                setIsPlaying(true);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                boosted
                  ? 'bg-fuchsia-500/25 text-fuchsia-200 shadow-[inset_0_0_0_1px_rgba(232,121,249,0.5)]'
                  : 'text-parchment-300 hover:text-parchment-100'
              }`}
            >
              <Zap className="h-3 w-3" /> มี Source Jar
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-gold-400/50 bg-gold-500/15 px-2.5 py-1.5 text-xs font-semibold text-gold-200 hover:bg-gold-500/25"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setPhase(1);
              setIsPlaying(true);
            }}
            className="inline-flex cursor-pointer items-center rounded-lg border border-obsidian-700 bg-obsidian-900 p-1.5 text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
            title="เล่นซ้ำ"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Step selector (1-3) */}
      <div className="grid grid-cols-3 gap-2">
        {PHASES.map((p) => {
          const isActive = p.step === phase;
          return (
            <button
              key={p.step}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPhase(p.step);
              }}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                isActive
                  ? 'border-gold-400/75 bg-gold-500/20 text-gold-100'
                  : 'border-obsidian-700 bg-obsidian-950/70 text-parchment-300 hover:border-gold-500/40'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                  isActive ? 'bg-gold-400 text-obsidian-950' : 'bg-obsidian-800 text-gold-300'
                }`}
              >
                {p.step}
              </span>
              <span className="truncate font-semibold">{p.labelTh}</span>
            </button>
          );
        })}
      </div>

      {/* Stone-brick Stage */}
      <div className="stone-brick-frame overflow-hidden rounded-md p-3 sm:p-4">
        <div
          className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_48%,rgba(168,85,247,0.22),rgba(13,11,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-emerald-400/35 bg-[#120e1c]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-emerald-200">
            {boosted ? 'โหมดเร่งความเร็ว • มี Source Jar ข้างๆ' : 'โหมดต้นเกม • ไม่ต้องใช้ Source Jar'}
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <polygon
              points={`${slabW.x},${slabW.y} ${slabS.x},${slabS.y} ${slabS.x},${slabS.y + SLAB} ${slabW.x},${slabW.y + SLAB}`}
              fill="#191624"
              stroke="#3b334f"
              strokeWidth="1.2"
            />
            <polygon
              points={`${slabS.x},${slabS.y} ${slabE.x},${slabE.y} ${slabE.x},${slabE.y + SLAB} ${slabS.x},${slabS.y + SLAB}`}
              fill="#110f1a"
              stroke="#2f2840"
              strokeWidth="1.2"
            />
            {tiles.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#262235' : '#211d2e';
              let stroke = '#3c3452';
              let strokeWidth = 1;
              if (kind === 'center') {
                fill = '#3d2c19';
                stroke = '#e2c878';
                strokeWidth = 2;
              } else if (kind === 'jar' && boosted) {
                fill = '#3d1c4d';
                stroke = '#e879f9';
                strokeWidth = 1.8;
              }
              return (
                <polygon
                  key={`${gx},${gy}`}
                  points={tilePoints(gx, gy)}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
              );
            })}

            {boosted && (
              <motion.path
                d={`M ${JAR.x} ${JAR.y - 38} Q ${(JAR.x + CENTER.x) / 2 + 12} ${CENTER.y - 98} ${CENTER.x + 12} ${CENTER.y - 44}`}
                fill="none"
                stroke="#e879f9"
                strokeWidth="2.8"
                strokeDasharray="6 6"
                animate={{ strokeDashoffset: [0, -24] }}
                transition={{ repeat: Infinity, duration: phase === 2 ? 0.55 : 1.1, ease: 'linear' }}
              />
            )}
          </svg>

          {/* CENTER: Imbuement Chamber */}
          <div
            style={{ left: pctX(CENTER.x), top: pctY(CENTER.y + 18) }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            {phase === 2 && (
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: [1, 1.38, 1.05], opacity: [0.35, 0.85, 0.45] }}
                transition={{ repeat: Infinity, duration: boosted ? 0.75 : 1.35, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-[-22%] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.72)_0%,rgba(99,102,241,0.3)_55%,transparent_75%)]"
              />
            )}
            <img
              src="./assets/items/ars_nouveau/imbuement_chamber.png"
              alt="Imbuement Chamber"
              className="relative z-10 w-[12.5%] min-w-[56px] max-w-[82px] object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.88)]"
              draggable={false}
            />
          </div>

          {/* Optional Source Jar (Boosted Mode) */}
          <AnimatePresence>
            {boosted && (
              <motion.div
                initial={{ y: -24, opacity: 0, scale: 0.7 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                style={{ left: pctX(JAR.x), top: pctY(JAR.y + 16) }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
              >
                <img
                  src="./assets/items/ars_nouveau/source_jar.png"
                  alt="Source Jar"
                  className="w-[10.8%] min-w-[46px] max-w-[68px] object-contain drop-shadow-[0_0_16px_rgba(232,121,249,0.55)]"
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 1 & 2: Input Lapis / Amethyst floating into chamber */}
          <AnimatePresence>
            {(phase === 1 || phase === 2) && (
              <motion.div
                key="input-items"
                initial={{ opacity: 0, top: pctY(CENTER.y - 110) }}
                animate={
                  phase === 1
                    ? { opacity: 1, top: pctY(CENTER.y - 78), scale: 1 }
                    : { opacity: [1, 0.75, 1], top: pctY(CENTER.y - 72), scale: [1, 0.85, 1] }
                }
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{
                  opacity: { duration: 0.3 },
                  scale: phase === 2 ? { repeat: Infinity, duration: boosted ? 0.6 : 1.1 } : { duration: 0.3 },
                }}
                style={{ left: pctX(CENTER.x) }}
                className="pointer-events-none absolute z-30 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5"
              >
                <img
                  src="./assets/items/minecraft/lapis_lazuli.png"
                  alt="Lapis Lazuli"
                  className="pixelated h-7 w-7 sm:h-8 sm:w-8 object-contain drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                  draggable={false}
                />
                <span className="text-[11px] font-bold text-parchment-200">/</span>
                <img
                  src="./assets/items/minecraft/amethyst_shard.png"
                  alt="Amethyst Shard"
                  className="pixelated h-7 w-7 sm:h-8 sm:w-8 object-contain drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]"
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Flying Source orb in Boosted Phase 2 */}
          <AnimatePresence>
            {boosted && phase === 2 && (
              <motion.div
                key="imbuement-orb"
                initial={{ left: pctX(JAR.x), top: pctY(JAR.y - 38), opacity: 1 }}
                animate={{
                  left: [pctX(JAR.x), pctX((JAR.x + CENTER.x) / 2), pctX(CENTER.x)],
                  top: [pctY(JAR.y - 38), pctY(CENTER.y - 98), pctY(CENTER.y - 46)],
                  opacity: [0.9, 1, 0],
                }}
                transition={{ repeat: Infinity, duration: 0.85, ease: 'easeInOut' }}
                className="pointer-events-none absolute z-30 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_16px_rgba(232,121,249,0.95)]"
              />
            )}
          </AnimatePresence>

          {/* Phase 3: Glowing Source Gem output */}
          <AnimatePresence>
            {phase === 3 && (
              <motion.div
                key="gem-result"
                initial={{ opacity: 0, scale: 0.3, top: pctY(CENTER.y - 54) }}
                animate={{
                  opacity: 1,
                  scale: 1.08,
                  top: [pctY(CENTER.y - 84), pctY(CENTER.y - 94), pctY(CENTER.y - 84)],
                }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{
                  opacity: { duration: 0.25 },
                  scale: { type: 'spring', stiffness: 300, damping: 16 },
                  top: { repeat: Infinity, duration: 1.9, ease: 'easeInOut' },
                }}
                style={{ left: pctX(CENTER.x) }}
                className="pointer-events-none absolute z-30 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              >
                <div className="relative flex h-11 w-11 items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(232,121,249,0.8)_0%,rgba(99,102,241,0.35)_55%,transparent_75%)] blur-[2px]" />
                  <img
                    src="./assets/items/ars_nouveau/source_gem.png"
                    alt="Source Gem"
                    className="pixelated relative z-10 h-9 w-9 object-contain"
                    draggable={false}
                  />
                </div>
                <span className="mt-0.5 whitespace-nowrap rounded border border-gold-300 bg-[#14101a]/95 px-2 py-0.5 text-[10px] font-bold text-[#fde68a] shadow-lg">
                  ✨ Source Gem
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-gold-300 bg-[#3d2c19]" />
            Imbuement Chamber (กลาง)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-fuchsia-400 bg-[#3d1c4d]" />
            Source Jar (เสริมความเร็ว)
          </span>
        </div>
      </div>

      {/* Glowing Gold Callout Pill */}
      <div className="flex justify-center">
        <div className="callout-pill w-full max-w-2xl rounded-xl px-5 py-2.5 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${boosted}-${activePhase.step}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-sm font-bold text-[#f6d97c]"
            >
              {boosted ? activePhase.calloutBoosted : activePhase.calloutStandalone}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
