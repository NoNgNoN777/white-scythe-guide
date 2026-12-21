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
    labelTh: 'เปลือกไม้ภายนอก',
    calloutTh: 'ขั้นที่ 1: เดินสำรวจโคนลำต้นอิกดราซิล — ประตูลับ 1×2 ซ่อนเรียบเนียนไปกับเปลือกไม้',
    subTh: 'ลำต้นสร้างจาก Yggdrasil Wood ทนไฟและไม่โดนม็อดตัดไม้โค่น',
  },
  {
    step: 2,
    labelTh: 'เปิดประตูลับ 1×2',
    calloutTh: 'ขั้นที่ 2: ประตูลูกสูบเปลือกไม้เปิดออก → เข้าสู่โถงผู้เฝ้ารากและวงปี 10 ชั้น',
    subTh: 'แบ่งเป็น 3 โซนลึก: Dry → Sap → Subroot พร้อมบันทึกคำใบ้',
  },
  {
    step: 3,
    labelTh: 'หลังม่านรากโกงกาง',
    calloutTh: 'ขั้นที่ 3: ทุบม่านรากโกงกาง (Mangrove Roots) → พบ 3 ห้องลับและหีบ Root Key!',
    subTh: 'ทุกห้องลับมีหน้าบันทึกของผู้เฝ้ารากคนละตอนให้เก็บสะสม',
  },
];

// 3x3 Isometric grid inside 600x300 viewBox
const W = 600;
const H = 300;
const CX = 300;
const CY = 192;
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

const SLAB_W = iso(-1.5, 1.5);
const SLAB_S = iso(1.5, 1.5);
const SLAB_E = iso(1.5, -1.5);

const TRUNK_L = iso(-1, -1);
const DOOR_PT = iso(0, -1);
const TRUNK_R = iso(1, -1);
const SECRET_PT = iso(1, 0);
const CENTER_PT = iso(0, 0);

const TILES: { gx: number; gy: number; kind: 'door' | 'secret' | 'center' | 'floor' }[] = [];
for (let gx = -1; gx <= 1; gx++) {
  for (let gy = -1; gy <= 1; gy++) {
    let kind: 'door' | 'secret' | 'center' | 'floor' = 'floor';
    if (gx === 0 && gy === -1) kind = 'door';
    else if (gx === 1 && gy === 0) kind = 'secret';
    else if (gx === 0 && gy === 0) kind = 'center';
    TILES.push({ gx, gy, kind });
  }
}

export function HeartwoodDoorDiorama() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const shouldAnimate = isPlaying && inView;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 3 ? 1 : prev + 1));
    }, phase === 3 ? 3200 : 2400);
    return () => clearTimeout(timer);
  }, [shouldAnimate, phase]);

  const activePhase = PHASES[phase - 1];
  const doorOpen = phase >= 2;
  const showSecret = phase === 3;

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Isometric 3D Heartwood Entrance
            </span>
          </div>
          <div className="mt-0.5 text-sm font-bold text-gold-200">
            ประตูลับ 1×2 &amp; ม่านรากห้องลับ Heartwood (3×3)
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gold-400/50 bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-200 hover:bg-gold-500/25"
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
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all ${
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
          ref={stageRef}
          className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(245,158,11,0.18),rgba(13,11,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-amber-400/35 bg-[#120e1c]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-amber-200">
            3 โซน: Dry → Sap → Subroot • ห้องลับ ×3
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <polygon
              points={`${SLAB_W.x},${SLAB_W.y} ${SLAB_S.x},${SLAB_S.y} ${SLAB_S.x},${SLAB_S.y + SLAB} ${SLAB_W.x},${SLAB_W.y + SLAB}`}
              fill="#19151e"
              stroke="#3b334f"
              strokeWidth="1.2"
            />
            <polygon
              points={`${SLAB_S.x},${SLAB_S.y} ${SLAB_E.x},${SLAB_E.y} ${SLAB_E.x},${SLAB_E.y + SLAB} ${SLAB_S.x},${SLAB_S.y + SLAB}`}
              fill="#110e16"
              stroke="#2f2840"
              strokeWidth="1.2"
            />
            {TILES.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#29211d' : '#221b18';
              let stroke = '#47362b';
              let strokeWidth = 1;
              if (kind === 'door') {
                fill = doorOpen ? '#3d2c14' : '#32241d';
                stroke = doorOpen ? '#facc15' : '#856046';
                strokeWidth = doorOpen ? 2 : 1.4;
              } else if (kind === 'secret' && showSecret) {
                fill = '#18362a';
                stroke = '#34d399';
                strokeWidth = 2;
              } else if (kind === 'center') {
                fill = '#33251d';
                stroke = '#c8a24a';
                strokeWidth = 1.4;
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
          </svg>

          {/* Back trunk bark wall left & right */}
          {[TRUNK_L, TRUNK_R].map((pt, idx) => (
            <div
              key={idx}
              style={{ left: pctX(pt.x), top: pctY(pt.y + 18), width: '10.8%' }}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
            >
              <img
                src="./assets/items/minecraft/dark_oak_log.png"
                alt="Yggdrasil Bark"
                decoding="async"
                className="pixelated block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                draggable={false}
              />
              <img
                src="./assets/items/minecraft/dark_oak_log.png"
                alt=""
                decoding="async"
                className="pixelated -mt-1 block h-auto w-full object-contain"
                draggable={false}
              />
            </div>
          ))}

          {/* Secret 1x2 Bark Piston Door (slides aside in Phase 2+) */}
          <div
            style={{ left: pctX(DOOR_PT.x), top: pctY(DOOR_PT.y + 18), width: '10.8%' }}
            className="pointer-events-none absolute z-15 -translate-x-1/2 -translate-y-full"
          >
            {/* Dark doorway reveal behind piston door */}
            <div
              className={`absolute inset-x-1 bottom-0 h-[190%] rounded-t-sm border-2 transition-opacity ${
                doorOpen
                  ? 'border-amber-400/75 bg-[radial-gradient(circle_at_50%_60%,rgba(251,191,36,0.42),#09070d_78%)] opacity-100'
                  : 'opacity-0'
              }`}
            />
            <motion.div
              animate={doorOpen ? { x: -34, opacity: 0.45 } : { x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="relative z-10"
            >
              <img
                src="./assets/items/minecraft/dark_oak_log.png"
                alt="Secret Bark Door"
                decoding="async"
                className="pixelated block h-auto w-full object-contain"
                draggable={false}
              />
              <img
                src="./assets/items/minecraft/dark_oak_log.png"
                alt=""
                decoding="async"
                className="pixelated -mt-1 block h-auto w-full object-contain"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* Center floor lantern marking Heartwood corridor */}
          <div
            style={{ left: pctX(CENTER_PT.x), top: pctY(CENTER_PT.y + 12), width: '6.8%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <img
              src="./assets/items/minecraft/lantern.png"
              alt="Heartwood Lantern"
              decoding="async"
              className="pixelated block h-auto w-full object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.75)]"
              draggable={false}
            />
          </div>

          {/* Mangrove Roots curtain hiding secret room */}
          <div
            style={{ left: pctX(SECRET_PT.x), top: pctY(SECRET_PT.y + 18), width: '10.6%' }}
            className="pointer-events-none absolute z-25 -translate-x-1/2 -translate-y-full"
          >
            <motion.div
              animate={showSecret ? { opacity: 0.25, y: -10, scale: 0.88 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
            >
              <img
                src="./assets/items/minecraft/mangrove_roots_side.png"
                alt="Mangrove Roots Curtain"
                decoding="async"
                className="pixelated block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* Phase 3: Glowing Root Key revealed behind Mangrove Roots */}
          <AnimatePresence>
            {showSecret && (
              <div
                style={{ left: pctX(SECRET_PT.x), top: pctY(SECRET_PT.y - 34) }}
                className="pointer-events-none absolute z-35 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.3, y: 12 }}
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
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.82)_0%,rgba(250,204,21,0.35)_55%,transparent_75%)] blur-[2px]" />
                    <img
                      src="./assets/items/yggdrasil/root_key.png"
                      alt="Secret Root Key"
                      decoding="async"
                      className="pixelated relative z-10 h-9 w-9 object-contain"
                      draggable={false}
                    />
                  </div>
                  <span className="mt-0.5 whitespace-nowrap rounded border border-emerald-300 bg-[#101c17]/95 px-2 py-0.5 text-[10px] font-bold text-emerald-200 shadow-lg">
                    ห้องลับ ×3
                  </span>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-amber-400 bg-[#3d2c14]" />
            ประตูลับ 1×2 (เปลือกไม้)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-emerald-400 bg-[#18362a]" />
            ม่านรากโกงกาง (ห้องลับ)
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
