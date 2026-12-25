import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

interface PhaseDef {
  step: number;
  labelTh: string;
  calloutTh: string;
  subTh: string;
}

const PHASES: PhaseDef[] = [
  {
    step: 1,
    labelTh: 'วางแท่น & Bookwyrm',
    calloutTh: 'ขั้นที่ 1: วาง Storage Lectern กลางบ้าน แล้วคลิกใส่ Bookwyrm Charm (1 ตัว = 8 หีบ)',
    subTh: 'ทำ Lectern จาก Enchanting Apparatus และทำ Bookwyrm จาก Ritual of Awakening',
  },
  {
    step: 2,
    labelTh: 'เชื่อมหีบด้วยคทา',
    calloutTh: 'ขั้นที่ 2: ใช้ Dominion Wand คลิกหีบฟาร์ม → คลิก Storage Lectern (ไร้สาย ≤30 บล็อก)',
    subTh: 'ถ้าเชื่อมกับ Sophisticated Storage Controller แค่ 1 จุด จะเห็นหีบทั้งกำแพงไม่ติดลิมิต 8 ใบ!',
  },
  {
    step: 3,
    labelTh: 'ค้นหา & คราฟต์รวม!',
    calloutTh: 'ขั้นที่ 3: ของจากฟาร์มและหีบทุกใบไหลมาโผล่หน้าจอเดียวกัน เหมือน Tom’s Simple Storage!',
    subTh: 'กดเปิด Lectern แล้วค้นหาของหรือกด + จาก JEI เพื่อคราฟต์ได้ทันทีไม่ต้องเดินหาหีบ',
  },
];

// 5x5 Isometric grid inside 680x350 viewBox
const W = 680;
const H = 350;
const CX = 340;
const CY = 218;
const TW = 42;
const TH = 21;
const SLAB = 20;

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

const LECTERN_POS = { gx: 0, gy: 0 };
const CHEST_NODES = [
  { id: 'farm-chest', gx: -2, gy: 0, label: 'หีบฟาร์ม', zClass: 'z-10' },
  { id: 'back-chest', gx: 0, gy: -2, label: 'หีบแร่/ของ', zClass: 'z-10' },
  { id: 'ctrl-chest', gx: 2, gy: 0, label: 'Storage Controller', zClass: 'z-30' },
];

const LECTERN_PT = iso(LECTERN_POS.gx, LECTERN_POS.gy);
const SLAB_W = iso(-2.5, 2.5);
const SLAB_S = iso(2.5, 2.5);
const SLAB_E = iso(2.5, -2.5);

const TILES: { gx: number; gy: number; kind: 'lectern' | 'chest' | 'floor' }[] = [];
for (let gx = -2; gx <= 2; gx++) {
  for (let gy = -2; gy <= 2; gy++) {
    let kind: 'lectern' | 'chest' | 'floor' = 'floor';
    if (gx === LECTERN_POS.gx && gy === LECTERN_POS.gy) kind = 'lectern';
    else if (CHEST_NODES.some((c) => c.gx === gx && c.gy === gy)) kind = 'chest';
    TILES.push({ gx, gy, kind });
  }
}

export function StorageLecternDiorama() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const shouldAnimate = isPlaying && inView;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 3 ? 1 : prev + 1));
    }, phase === 3 ? 3500 : 2500);
    return () => clearTimeout(timer);
  }, [shouldAnimate, phase]);

  const activePhase = PHASES[phase - 1];

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-arcane-300">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Isometric 3D Wireless Storage
            </span>
          </div>
          <div className="mt-0.5 text-sm font-bold text-gold-200">
            คลังของเวทมนตร์ Storage Lectern + Bookwyrm (แทน Tom’s)
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gold-400/50 bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-200 hover:bg-gold-500/25"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" /> พัก
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> เล่น
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPhase(1);
              setIsPlaying(true);
            }}
            className="inline-flex cursor-pointer items-center rounded-lg border border-obsidian-700 bg-obsidian-900 p-1.5 text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
            title="เล่นตั้งแต่ขั้นที่ 1"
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
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all ${
                isActive
                  ? 'border-gold-400/75 bg-gold-500/20 text-gold-100 shadow-[0_0_12px_rgba(200,162,74,0.22)]'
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
      <div className="stone-brick-frame overflow-hidden rounded-md p-3 sm:p-5">
        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(99,102,241,0.22),rgba(13,11,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-arcane-400/35 bg-[#120e1c]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-arcane-200">
            ไร้สาย ≤30 บล็อก • 8 หีบ/Bookwyrm (ต่อ Controller ได้ทั้งกำแพง)
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <polygon
              points={`${SLAB_W.x},${SLAB_W.y} ${SLAB_S.x},${SLAB_S.y} ${SLAB_S.x},${SLAB_S.y + SLAB} ${SLAB_W.x},${SLAB_W.y + SLAB}`}
              fill="#191624"
              stroke="#3b334f"
              strokeWidth="1.2"
            />
            <polygon
              points={`${SLAB_S.x},${SLAB_S.y} ${SLAB_E.x},${SLAB_E.y} ${SLAB_E.x},${SLAB_E.y + SLAB} ${SLAB_S.x},${SLAB_S.y + SLAB}`}
              fill="#110f1a"
              stroke="#2f2840"
              strokeWidth="1.2"
            />
            {TILES.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#262235' : '#211d2e';
              let stroke = '#3c3452';
              let strokeWidth = 1;
              if (kind === 'lectern') {
                fill = '#3d2c19';
                stroke = '#e2c878';
                strokeWidth = 2;
              } else if (kind === 'chest' && phase >= 2) {
                fill = '#23354a';
                stroke = '#7dd3fc';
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

            {phase >= 2 &&
              CHEST_NODES.map((c) => {
                const pt = iso(c.gx, c.gy);
                return (
                  <path
                    key={c.id}
                    d={`M ${pt.x} ${pt.y - 26} Q ${(pt.x + LECTERN_PT.x) / 2} ${Math.min(pt.y, LECTERN_PT.y) - 86} ${LECTERN_PT.x} ${LECTERN_PT.y - 44}`}
                    fill="none"
                    stroke={phase === 3 ? '#facc15' : '#7dd3fc'}
                    strokeWidth={phase === 3 ? 2.6 : 2}
                    strokeDasharray="6 6"
                    className={inView ? (phase === 3 ? 'iso-dash-line-fast' : 'iso-dash-line') : undefined}
                  />
                );
              })}
          </svg>

          {/* CENTER: Storage Lectern */}
          <div
            style={{ left: pctX(LECTERN_PT.x), top: pctY(LECTERN_PT.y + TH), width: '12.6%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              {phase === 3 && inView && (
                <motion.div
                  animate={{ scale: [1, 1.35, 1.08], opacity: [0.35, 0.85, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-24%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.52)_0%,rgba(99,102,241,0.35)_55%,transparent_75%)]"
                />
              )}
              <img
                src="./assets/items/ars_nouveau/storage_lectern.png"
                alt="Storage Lectern"
                decoding="async"
                className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.9)]"
                draggable={false}
              />
            </div>
          </div>

          {/* Orbiting Bookwyrm Charm above Lectern */}
          <div
            style={{ left: pctX(LECTERN_PT.x), top: pctY(LECTERN_PT.y - 96), width: '6.2%' }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={inView ? { y: [0, -7, 0] } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
            >
              <img
                src="./assets/items/ars_nouveau/bookwyrm_charm.png"
                alt="Bookwyrm"
                decoding="async"
                className="pixelated block h-auto w-full object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.85)]"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* Surrounding Linked Chests / Farm Chest / Storage Controller */}
          <AnimatePresence>
            {phase >= 2 &&
              CHEST_NODES.map((c, idx) => {
                const pt = iso(c.gx, c.gy);
                return (
                  <div
                    key={c.id}
                    style={{ left: pctX(pt.x), top: pctY(pt.y + 18), width: '9.2%' }}
                    className={`pointer-events-none absolute ${c.zClass} -translate-x-1/2 -translate-y-full`}
                  >
                    <motion.div
                      initial={{ y: -22, opacity: 0, scale: 0.72 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.72 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 20, delay: idx * 0.08 }}
                    >
                      <img
                        src="./assets/items/minecraft/barrel_side.png"
                        alt={c.label}
                        decoding="async"
                        className="pixelated block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.88)]"
                        draggable={false}
                      />
                    </motion.div>
                  </div>
                );
              })}
          </AnimatePresence>

          {/* Phase 2: Dominion Wand linking visual */}
          <AnimatePresence>
            {phase === 2 && inView && (
              <motion.div
                key="lectern-wand"
                initial={{ opacity: 0, left: pctX(iso(-2, 0).x), top: pctY(iso(-2, 0).y - 54) }}
                animate={{
                  opacity: 1,
                  left: [pctX(iso(-2, 0).x), pctX(LECTERN_PT.x), pctX(iso(2, 0).x)],
                  top: [pctY(iso(-2, 0).y - 54), pctY(LECTERN_PT.y - 78), pctY(iso(2, 0).y - 54)],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  left: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
                  top: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
                  opacity: { duration: 0.25 },
                }}
                className="pointer-events-none absolute z-[35] w-[5.8%] min-w-[26px] max-w-[38px]"
              >
                <img
                  src="./assets/items/ars_nouveau/dominion_wand.png"
                  alt="Dominion Wand"
                  decoding="async"
                  className="pixelated block h-auto w-full -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_0_12px_rgba(250,204,21,0.85)]"
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 3: Item orbs flowing from chests into Lectern */}
          <AnimatePresence>
            {phase === 3 &&
              inView &&
              CHEST_NODES.map((c, idx) => {
                const pt = iso(c.gx, c.gy);
                return (
                  <motion.div
                    key={`orb-${c.id}`}
                    animate={{
                      left: [pctX(pt.x), pctX((pt.x + LECTERN_PT.x) / 2), pctX(LECTERN_PT.x)],
                      top: [
                        pctY(pt.y - 28),
                        pctY(Math.min(pt.y, LECTERN_PT.y) - 82),
                        pctY(LECTERN_PT.y - 44),
                      ],
                      opacity: [0.95, 1, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.15,
                      delay: idx * 0.28,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute z-35"
                  >
                    <div className="h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(250,204,21,0.95)]" />
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>

        {/* Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-gold-300 bg-[#3d2c19]" />
            Storage Lectern + Bookwyrm (กลาง)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-sky-300 bg-[#23354a]" />
            หีบฟาร์ม / หีบของ / Storage Controller
          </span>
        </div>
      </div>

      {/* Glowing Gold Callout Pill */}
      <div className="flex justify-center">
        <div className="callout-pill w-full max-w-2xl rounded-xl px-5 py-3 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.step}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.14 }}
              className="space-y-0.5"
            >
              <p className="text-sm font-bold text-[#f6d97c] sm:text-[15px]">
                {activePhase.calloutTh}
              </p>
              <p className="text-xs text-parchment-200">{activePhase.subTh}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
