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
    labelTh: 'ผลิต Source',
    calloutTh: 'ขั้นที่ 1: วาง Agronomic Sourcelink ใกล้แปลงผัก ได้ Source เมื่อพืชโตเอง (ระยะ 15 บล็อก)',
    subTh: 'Volcanic Sourcelink เผาไม้หรือถ่านได้ แต่ทำให้หินรอบๆ กลายเป็นแมกมาและลาวา อย่าวางในบ้าน',
  },
  {
    step: 2,
    labelTh: 'ดูดเข้า Source Jar',
    calloutTh: 'ขั้นที่ 2: วาง Source Jar ห่างไม่เกิน 5 บล็อก พลังงานจะไหลเข้าเก็บอัตโนมัติ (จุ 10,000)',
    subTh: 'ไม่ต้องเดินสายไฟ! แค่ระยะถึงก็เชื่อมส่งให้เองทันที',
  },
  {
    step: 3,
    labelTh: 'ใช้ Relay',
    calloutTh: 'ขั้นที่ 3: ถ้าต้องการส่งไกลกว่า 5 บล็อก ใช้ Dominion Wand คลิกเชื่อม Relay → Jar ปลายทาง (Relay ส่งได้ไกลสุด 30 บล็อก)',
    subTh: 'คลิกที่ตัวส่ง (ต้นทาง) แล้วคลิกที่ปลายทางเพื่อสร้างเส้นทางพลังงานข้ามฐาน',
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

const LINK_POS = { gx: -2, gy: 0 };
const JAR_POS = { gx: 0, gy: 0 };
const RELAY_POS = { gx: 2, gy: 0 };
const CROP_TILES = [
  { gx: -2, gy: -1 },
  { gx: -2, gy: 1 },
  { gx: -1, gy: -1 },
];

const LINK_PT = iso(LINK_POS.gx, LINK_POS.gy);
const JAR_PT = iso(JAR_POS.gx, JAR_POS.gy);
const RELAY_PT = iso(RELAY_POS.gx, RELAY_POS.gy);

const SLAB_W = iso(-2.5, 2.5);
const SLAB_S = iso(2.5, 2.5);
const SLAB_E = iso(2.5, -2.5);

const TILES: { gx: number; gy: number; kind: 'farm' | 'link' | 'jar' | 'relay' | 'floor' }[] = [];
for (let gx = -2; gx <= 2; gx++) {
  for (let gy = -2; gy <= 2; gy++) {
    let kind: 'farm' | 'link' | 'jar' | 'relay' | 'floor' = 'floor';
    if (gx === LINK_POS.gx && gy === LINK_POS.gy) kind = 'link';
    else if (gx === JAR_POS.gx && gy === JAR_POS.gy) kind = 'jar';
    else if (gx === RELAY_POS.gx && gy === RELAY_POS.gy) kind = 'relay';
    else if (CROP_TILES.some((c) => c.gx === gx && c.gy === gy)) kind = 'farm';
    TILES.push({ gx, gy, kind });
  }
}

export function SourceNetworkDiorama() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const shouldAnimate = isPlaying && inView;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 3 ? 1 : prev + 1));
    }, phase === 3 ? 3400 : 2600);
    return () => clearTimeout(timer);
  }, [shouldAnimate, phase]);

  const activePhase = PHASES[phase - 1];

  return (
    <div className="space-y-4">
      {/* Header & Playback */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-bold text-gold-200">
            ระบบผลิต เก็บ และส่งพลังงาน Source (มุมมอง 3 มิติ)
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

      {/* Stone-brick 3D Stage */}
      <div className="stone-brick-frame overflow-hidden rounded-md p-3 sm:p-5">
        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(168,85,247,0.2),rgba(13,11,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-fuchsia-400/35 bg-[#120e1c]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-fuchsia-200">
            ระยะอัตโนมัติ ≤5 บล็อก • เกินระยะใช้ Source Relay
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
              if (kind === 'farm') {
                fill = '#2c2319';
                stroke = '#59a66b';
                strokeWidth = 1.4;
              } else if (kind === 'link') {
                fill = '#1e3b2e';
                stroke = '#6ee7b7';
                strokeWidth = 1.8;
              } else if (kind === 'jar' && phase >= 2) {
                fill = '#3d1c4d';
                stroke = '#e879f9';
                strokeWidth = 2;
              } else if (kind === 'relay' && phase >= 3) {
                fill = '#3a2c17';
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

            {phase >= 2 && (
              <path
                d={`M ${LINK_PT.x} ${LINK_PT.y - 34} Q ${(LINK_PT.x + JAR_PT.x) / 2} ${JAR_PT.y - 98} ${JAR_PT.x} ${JAR_PT.y - 38}`}
                fill="none"
                stroke="#e879f9"
                strokeWidth="2.8"
                strokeDasharray="6 6"
                className={inView ? 'iso-dash-line' : undefined}
              />
            )}

            {phase >= 3 && (
              <path
                d={`M ${JAR_PT.x} ${JAR_PT.y - 38} Q ${(JAR_PT.x + RELAY_PT.x) / 2} ${RELAY_PT.y - 104} ${RELAY_PT.x} ${RELAY_PT.y - 36}`}
                fill="none"
                stroke="#facc15"
                strokeWidth="2.8"
                strokeDasharray="6 6"
                className={inView ? 'iso-dash-line-fast' : undefined}
              />
            )}
          </svg>

          {/* Wheat crops centered directly on their farm tiles */}
          {CROP_TILES.map((c, idx) => {
            const pt = iso(c.gx, c.gy);
            return (
              <div
                key={idx}
                style={{ left: pctX(pt.x), top: pctY(pt.y + 10), width: '4.6%' }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
              >
                <motion.div
                  animate={inView ? { y: [0, -3, 0] } : { y: 0 }}
                  transition={{ repeat: Infinity, duration: 2 + idx * 0.25, ease: 'easeInOut' }}
                >
                  <img
                    src="./assets/items/minecraft/wheat.png"
                    alt="Wheat Crop"
                    decoding="async"
                    className="pixelated block h-auto w-full object-contain"
                    draggable={false}
                  />
                </motion.div>
              </div>
            );
          })}

          {/* Agronomic Sourcelink (Left) */}
          <div
            style={{ left: pctX(LINK_PT.x), top: pctY(LINK_PT.y + 20), width: '10.8%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              {phase === 1 && inView && (
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.65)_0%,transparent_72%)]"
                />
              )}
              <img
                src="./assets/items/ars_nouveau/agronomic_sourcelink.png"
                alt="Agronomic Sourcelink"
                decoding="async"
                className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                draggable={false}
              />
            </div>
          </div>

          {/* Source Jar (Center) */}
          <AnimatePresence>
            {phase >= 2 && (
              <div
                style={{ left: pctX(JAR_PT.x), top: pctY(JAR_PT.y + 20), width: '11.2%' }}
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
              >
                <motion.div
                  initial={{ y: -22, opacity: 0, scale: 0.72 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.72 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                >
                  <img
                    src="./assets/items/ars_nouveau/source_jar.png"
                    alt="Source Jar"
                    decoding="async"
                    className="block h-auto w-full object-contain drop-shadow-[0_0_16px_rgba(232,121,249,0.58)]"
                    draggable={false}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {phase === 3 && inView && (
            <SuccessBurst
              color="#facc15"
              style={{ left: pctX(RELAY_PT.x), top: pctY(RELAY_PT.y - 20), width: '34%' }}
              className="z-20"
            />
          )}

          {/* Source Relay (Right) */}
          <AnimatePresence>
            {phase >= 3 && (
              <>
                <div
                  style={{ left: pctX(RELAY_PT.x), top: pctY(RELAY_PT.y + 20), width: '10.8%' }}
                  className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full"
                >
                  <motion.div
                    initial={{ y: -22, opacity: 0, scale: 0.72 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.72 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  >
                    <img
                      src="./assets/items/ars_nouveau/relay.png"
                      alt="Source Relay"
                      decoding="async"
                      className="block h-auto w-full object-contain drop-shadow-[0_0_14px_rgba(250,204,21,0.5)]"
                      draggable={false}
                    />
                  </motion.div>
                </div>

                {/* Dominion Wand moving cleanly between Jar & Relay */}
                <motion.div
                  initial={{ opacity: 0, left: pctX(JAR_PT.x + 12), top: pctY(JAR_PT.y - 72) }}
                  animate={{
                    opacity: 1,
                    left: inView
                      ? [pctX(JAR_PT.x + 12), pctX(RELAY_PT.x - 10), pctX(JAR_PT.x + 12)]
                      : pctX((JAR_PT.x + RELAY_PT.x) / 2),
                    top: inView
                      ? [pctY(JAR_PT.y - 72), pctY(RELAY_PT.y - 76), pctY(JAR_PT.y - 72)]
                      : pctY(JAR_PT.y - 76),
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    left: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                    top: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                    opacity: { duration: 0.25 },
                  }}
                  className="pointer-events-none absolute z-[35] w-[5.8%] min-w-[28px] max-w-[40px]"
                >
                  <img
                    src="./assets/items/ars_nouveau/dominion_wand.png"
                    alt="Dominion Wand"
                    decoding="async"
                    className="pixelated block h-auto w-full -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                    draggable={false}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Animated purple energy orb: Sourcelink -> Jar */}
          <AnimatePresence>
            {phase >= 2 && inView && (
              <motion.div
                key="orb-link-jar"
                animate={{
                  left: [pctX(LINK_PT.x), pctX((LINK_PT.x + JAR_PT.x) / 2), pctX(JAR_PT.x)],
                  top: [pctY(LINK_PT.y - 34), pctY(JAR_PT.y - 94), pctY(JAR_PT.y - 38)],
                  opacity: [0.9, 1, 0],
                }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                className="pointer-events-none absolute z-30"
              >
                <div className="h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_rgba(232,121,249,0.95)]" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated gold energy orb: Jar -> Relay */}
          <AnimatePresence>
            {phase >= 3 && inView && (
              <motion.div
                key="orb-jar-relay"
                animate={{
                  left: [pctX(JAR_PT.x), pctX((JAR_PT.x + RELAY_PT.x) / 2), pctX(RELAY_PT.x)],
                  top: [pctY(JAR_PT.y - 38), pctY(RELAY_PT.y - 102), pctY(RELAY_PT.y - 36)],
                  opacity: [0.9, 1, 0],
                }}
                transition={{ repeat: Infinity, duration: 1.0, ease: 'easeInOut', delay: 0.35 }}
                className="pointer-events-none absolute z-30"
              >
                <div className="h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(250,204,21,0.95)]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-emerald-400 bg-[#1e3b2e]" />
            Agronomic Sourcelink (ข้างแปลงผัก)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-fuchsia-400 bg-[#3d1c4d]" />
            Source Jar (จุ 10,000)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-amber-400 bg-[#3a2c17]" />
            Source Relay + Dominion Wand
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
