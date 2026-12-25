import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { SuccessBurst } from '../common/SuccessBurst';

interface PhaseDef {
  step: number;
  labelTh: string;
  calloutTh: string;
  subTh: string;
}

const PHASES: PhaseDef[] = [
  {
    step: 1,
    labelTh: 'ผ่านธงเขียวคู่',
    calloutTh: 'ขั้นที่ 1: ออกเรือจากเมืองท่า Rootbank พายผ่านธงเขียวคู่ของสมาคมเรือ',
    subTh: 'อ่านทางจากสมุดคนเรือ (River Pilot’s Log) บนแท่นข้างท่าเรือของเมือง บรรทัดสุดท้ายมีพิกัดท่าเรือเก่า',
  },
  {
    step: 2,
    labelTh: 'ตามโคมอำพัน',
    calloutTh: 'ขั้นที่ 2: พายเข้าลำธารสายรอง มองหาโคมไฟสีอำพันริมตลิ่งที่ชี้ทางสู่ท่าเรือเก่า',
    subTh: 'คลองรอบแอ่งอิกดราซิลถูกขยายให้เรือพายผ่านได้สะดวกทั้งทีม',
  },
  {
    step: 3,
    labelTh: 'รับ Root Key ดอกแรก!',
    calloutTh: 'ขั้นที่ 3: จอดเรือที่ท่าเรือเก่า (Old Landing) → เปิดหีบรับ Root Key ดอกแรก!',
    subTh: 'ใช้เป็นกุญแจสำรองก่อนพากันบุกลึกสู่เขาวงกต Heartwood 10 ชั้น',
  },
];

// 5x5 Isometric grid inside 680x340 viewBox
const W = 680;
const H = 340;
const CX = 340;
const CY = 212;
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

const SLAB_W = iso(-2.5, 2.5);
const SLAB_S = iso(2.5, 2.5);
const SLAB_E = iso(2.5, -2.5);

// River runs diagonally across gy === 0 (gx from -2 to 2)
const TILES: { gx: number; gy: number; kind: 'water' | 'dock' | 'landing' | 'floor' }[] = [];
for (let gx = -2; gx <= 2; gx++) {
  for (let gy = -2; gy <= 2; gy++) {
    let kind: 'water' | 'dock' | 'landing' | 'floor' = 'floor';
    if (gy === 0) kind = 'water';
    else if (gx === -2 && gy === -1) kind = 'dock';
    else if (gx === 2 && gy === -1) kind = 'landing';
    TILES.push({ gx, gy, kind });
  }
}

const FLAG_L = iso(-1, -1);
const FLAG_R = iso(-1, 1);
const LANTERN_PT = iso(1, -1);
const DOCK_PT = iso(-2, -1);
const LANDING_PT = iso(2, -1);
const BOAT_START = iso(-2, 0);
const BOAT_MID = iso(0, 0);
const BOAT_END = iso(2, 0);

export function RootbankDockDiorama() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const shouldAnimate = isPlaying && inView;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 3 ? 1 : prev + 1));
    }, phase === 3 ? 3400 : 2500);
    return () => clearTimeout(timer);
  }, [shouldAnimate, phase]);

  const activePhase = PHASES[phase - 1];
  const boatTarget = phase === 1 ? BOAT_START : phase === 2 ? BOAT_MID : BOAT_END;

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-bold text-gold-200">
            เส้นทางพายเรือจาก Rootbank → ท่าเรือเก่า (Old Landing)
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
          className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(16,185,129,0.2),rgba(11,15,24,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-emerald-400/35 bg-[#10181f]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-emerald-200">
            เส้นทางลำน้ำ • ธงเขียวคู่ → โคมอำพัน → Old Landing
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <polygon
              points={`${SLAB_W.x},${SLAB_W.y} ${SLAB_S.x},${SLAB_S.y} ${SLAB_S.x},${SLAB_S.y + SLAB} ${SLAB_W.x},${SLAB_W.y + SLAB}`}
              fill="#161b24"
              stroke="#334155"
              strokeWidth="1.2"
            />
            <polygon
              points={`${SLAB_S.x},${SLAB_S.y} ${SLAB_E.x},${SLAB_E.y} ${SLAB_E.x},${SLAB_E.y + SLAB} ${SLAB_S.x},${SLAB_S.y + SLAB}`}
              fill="#0f141c"
              stroke="#263142"
              strokeWidth="1.2"
            />
            {TILES.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#24302a' : '#1f2924';
              let stroke = '#364a40';
              let strokeWidth = 1;
              if (kind === 'water') {
                fill = isChecker ? '#134e6f' : '#104462';
                stroke = '#38bdf8';
                strokeWidth = 1.2;
              } else if (kind === 'dock') {
                fill = '#4a3525';
                stroke = '#6ee7b7';
                strokeWidth = 1.8;
              } else if (kind === 'landing') {
                fill = '#4d3b1e';
                stroke = '#facc15';
                strokeWidth = 2;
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

            {/* Dashed sailing trail */}
            <line
              x1={BOAT_START.x}
              y1={BOAT_START.y}
              x2={BOAT_END.x}
              y2={BOAT_END.y}
              stroke="#7dd3fc"
              strokeWidth="2.4"
              strokeDasharray="6 6"
              opacity={0.75}
              className={inView ? 'iso-dash-line' : undefined}
            />
          </svg>

          {/* Rootbank Dock plank marker */}
          <div
            style={{ left: pctX(DOCK_PT.x), top: pctY(DOCK_PT.y + 18), width: '8.4%' }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
          >
            <img
              src="./assets/items/minecraft/dark_oak_planks.png"
              alt="Rootbank Dock"
              decoding="async"
              className="pixelated block h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.85)]"
              draggable={false}
            />
          </div>

          {/* Twin Green Guild Flags */}
          {[FLAG_L, FLAG_R].map((pt, idx) => (
            <div
              key={idx}
              style={{ left: pctX(pt.x), top: pctY(pt.y + 6), width: '4.5%' }}
              className={`pointer-events-none absolute ${idx === 0 ? 'z-10' : 'z-30'} -translate-x-1/2 -translate-y-full`}
            >
              <div className="mx-auto flex flex-col items-center">
                <div className="h-7 w-4 rounded-[1px] border border-gold-300 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.65)]" />
                <div className="h-4 w-1 bg-[#5b3d28]" />
              </div>
            </div>
          ))}

          {/* Amber Lantern on river bank */}
          <div
            style={{ left: pctX(LANTERN_PT.x), top: pctY(LANTERN_PT.y + 10), width: '6%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              {phase >= 2 && inView && (
                <motion.div
                  animate={{ scale: [1, 1.45, 1], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-28%] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.75)_0%,transparent_72%)]"
                />
              )}
              <img
                src="./assets/items/minecraft/lantern.png"
                alt="Amber Bank Lantern"
                decoding="async"
                className="pixelated relative z-10 block h-auto w-full object-contain drop-shadow-[0_0_10px_rgba(251,191,36,0.85)]"
                draggable={false}
              />
            </div>
          </div>

          {/* Old Landing planks */}
          <div
            style={{ left: pctX(LANDING_PT.x), top: pctY(LANDING_PT.y + 18), width: '8.4%' }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
          >
            <img
              src="./assets/items/minecraft/dark_oak_planks.png"
              alt="Old Landing"
              decoding="async"
              className="pixelated block h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.85)]"
              draggable={false}
            />
          </div>

          {/* Sailing Oak Boat */}
          <motion.div
            initial={false}
            animate={{ left: pctX(boatTarget.x), top: pctY(boatTarget.y - 6) }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="pointer-events-none absolute z-25 w-[8.5%] min-w-[34px] max-w-[54px]"
          >
            <motion.img
              src="./assets/items/minecraft/oak_boat.png"
              alt="River Boat"
              decoding="async"
              animate={inView ? { y: [0, -3, 0] } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="pixelated block h-auto w-full -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
              draggable={false}
            />
          </motion.div>

          {phase === 3 && inView && (
            <SuccessBurst
              color="#facc15"
              style={{ left: pctX(LANDING_PT.x), top: pctY(LANDING_PT.y - 46), width: '34%' }}
              className="z-30"
            />
          )}

          {/* Phase 3: Glowing Root Key at Old Landing */}
          <AnimatePresence>
            {phase === 3 && (
              <div
                style={{ left: pctX(LANDING_PT.x), top: pctY(LANDING_PT.y - 46) }}
                className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.3, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: inView ? [0, -7, 0] : 0 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{
                    opacity: { duration: 0.25 },
                    scale: { type: 'spring', stiffness: 280, damping: 16 },
                    y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
                  }}
                  className="flex flex-col items-center"
                >
                  <div className="relative flex h-11 w-11 items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.82)_0%,rgba(16,185,129,0.35)_55%,transparent_75%)] blur-[2px]" />
                    <img
                      src="./assets/items/yggdrasil/root_key.png"
                      alt="Root Key"
                      decoding="async"
                      className="pixelated relative z-10 h-9 w-9 object-contain"
                      draggable={false}
                    />
                  </div>
                  <span className="mt-0.5 whitespace-nowrap rounded border border-gold-300 bg-[#14101a]/95 px-2 py-0.5 text-[10px] font-bold text-[#fde68a] shadow-lg">
                    🗝️ Root Key
                  </span>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-emerald-400 bg-emerald-500" />
            ธงเขียวคู่ Rootbank
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-amber-300 bg-amber-500" />
            โคมอำพันนำทาง
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-gold-300 bg-[#4d3b1e]" />
            Old Landing (Root Key)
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
