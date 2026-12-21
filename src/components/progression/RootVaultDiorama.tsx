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
    labelTh: 'ปราบ Trial Spawner',
    calloutTh: 'ขั้นที่ 1: ลงห้องต่อสู้ Trial Spawner (มี 8 ห้อง) ปราบเวฟศัตรูให้ครบ',
    subTh: 'ทุกครั้งที่ชนะห้อง Trial Spawner ระบบจะดรอป Root Key ให้ผู้ร่วมสู้ทุกคน',
  },
  {
    step: 2,
    labelTh: 'ใช้ Root Key เปิด Vault',
    calloutTh: 'ขั้นที่ 2: นำ Root Key ไปปลดล็อกตู้สมบัติ Root Vault ชั้นล่างสุด',
    subTh: 'ระบบ Per-player Co-op — เพื่อนทั้ง 2–6 คนเปิดรับรางวัลได้คนละ 1 ครั้ง!',
  },
  {
    step: 3,
    labelTh: 'รับของ & ขึ้นลิฟต์กลับ',
    calloutTh: 'ขั้นที่ 3: รับ Root-Splitter / Sapwood Bow / Diamond → ขึ้นลิฟต์ฟองอากาศกลับด้านบน!',
    subTh: 'ไม่ต้องขุดทางออกเอง — ลิฟต์รากส่งกลับโถงทางเข้าทันที',
  },
];

// 5x5 Isometric grid inside 680x350 viewBox
const W = 680;
const H = 350;
const CX = 340;
const CY = 216;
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

const SPAWNER_POS = { gx: -2, gy: 0 };
const VAULT_POS = { gx: 0, gy: 0 };
const LIFT_POS = { gx: 2, gy: -1 };

const SPAWNER_PT = iso(SPAWNER_POS.gx, SPAWNER_POS.gy);
const VAULT_PT = iso(VAULT_POS.gx, VAULT_POS.gy);
const LIFT_PT = iso(LIFT_POS.gx, LIFT_POS.gy);

const TILES: { gx: number; gy: number; kind: 'spawner' | 'vault' | 'lift' | 'floor' }[] = [];
for (let gx = -2; gx <= 2; gx++) {
  for (let gy = -2; gy <= 2; gy++) {
    let kind: 'spawner' | 'vault' | 'lift' | 'floor' = 'floor';
    if (gx === SPAWNER_POS.gx && gy === SPAWNER_POS.gy) kind = 'spawner';
    else if (gx === VAULT_POS.gx && gy === VAULT_POS.gy) kind = 'vault';
    else if (gx === LIFT_POS.gx && gy === LIFT_POS.gy) kind = 'lift';
    TILES.push({ gx, gy, kind });
  }
}

export function RootVaultDiorama() {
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
          <div className="flex items-center gap-2 text-cyan-300">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Isometric 3D Root Vault Finale
            </span>
          </div>
          <div className="mt-0.5 text-sm font-bold text-gold-200">
            ห้องสมบัติ Root Vault (Co-op Per-Player) &amp; ลิฟต์ฟองอากาศ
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
          className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(14,165,233,0.18),rgba(11,14,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-cyan-400/35 bg-[#0f1722]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-cyan-200">
            Per-player Loot • ทุกคนเปิด Vault ได้คนละ 1 ครั้ง
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <polygon
              points={`${SLAB_W.x},${SLAB_W.y} ${SLAB_S.x},${SLAB_S.y} ${SLAB_S.x},${SLAB_S.y + SLAB} ${SLAB_W.x},${SLAB_W.y + SLAB}`}
              fill="#141e1d"
              stroke="#2d4743"
              strokeWidth="1.2"
            />
            <polygon
              points={`${SLAB_S.x},${SLAB_S.y} ${SLAB_E.x},${SLAB_E.y} ${SLAB_E.x},${SLAB_E.y + SLAB} ${SLAB_S.x},${SLAB_S.y + SLAB}`}
              fill="#0d1414"
              stroke="#203633"
              strokeWidth="1.2"
            />
            {TILES.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#1e2c28' : '#192522';
              let stroke = '#2e4a42';
              let strokeWidth = 1;
              if (kind === 'spawner') {
                fill = '#382522';
                stroke = '#f97316';
                strokeWidth = 1.8;
              } else if (kind === 'vault') {
                fill = '#3b2e17';
                stroke = '#e2c878';
                strokeWidth = 2.2;
              } else if (kind === 'lift') {
                fill = '#123a4f';
                stroke = '#38bdf8';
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

            {/* Spawner -> Vault key trajectory */}
            {phase >= 2 && (
              <path
                d={`M ${SPAWNER_PT.x} ${SPAWNER_PT.y - 34} Q ${(SPAWNER_PT.x + VAULT_PT.x) / 2} ${VAULT_PT.y - 98} ${VAULT_PT.x} ${VAULT_PT.y - 38}`}
                fill="none"
                stroke="#facc15"
                strokeWidth="2.6"
                strokeDasharray="6 6"
                className={inView ? 'iso-dash-line-fast' : undefined}
              />
            )}

            {/* Vertical Bubble Lift Column */}
            <rect
              x={LIFT_PT.x - 16}
              y={LIFT_PT.y - 120}
              width="32"
              height="122"
              rx="6"
              fill="rgba(56, 189, 248, 0.16)"
              stroke="rgba(125, 211, 252, 0.45)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Rising Bubbles inside Lift */}
          {inView &&
            [0, 1, 2].map((b) => (
              <motion.div
                key={b}
                animate={{
                  top: [pctY(LIFT_PT.y - 6), pctY(LIFT_PT.y - 114)],
                  opacity: [0.85, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: phase === 3 ? 1.15 : 2.1,
                  delay: b * 0.45,
                  ease: 'easeOut',
                }}
                style={{ left: pctX(LIFT_PT.x + (b - 1) * 7) }}
                className="pointer-events-none absolute z-15 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sky-300/85 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
              />
            ))}

          {/* Trial Spawner (Left) */}
          <div
            style={{ left: pctX(SPAWNER_PT.x), top: pctY(SPAWNER_PT.y + 18), width: '10.6%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              {phase === 1 && inView && (
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.65)_0%,transparent_72%)]"
                />
              )}
              <img
                src="./assets/items/minecraft/trial_spawner_side_active.png"
                alt="Trial Spawner"
                decoding="async"
                className="pixelated relative z-10 block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.88)]"
                draggable={false}
              />
            </div>
          </div>

          {/* Root Vault (Center) */}
          <div
            style={{ left: pctX(VAULT_PT.x), top: pctY(VAULT_PT.y + 19), width: '11.8%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              {phase === 3 && inView && (
                <motion.div
                  animate={{ scale: [1, 1.38, 1.1], opacity: [0.4, 0.88, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.3, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-24%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.65)_0%,rgba(52,211,153,0.35)_52%,transparent_75%)]"
                />
              )}
              <img
                src="./assets/items/minecraft/vault_front_on.png"
                alt="Root Vault"
                decoding="async"
                className="pixelated relative z-10 block h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.9)]"
                draggable={false}
              />
            </div>
          </div>

          {/* Phase 2: Flying Root Key from Trial Spawner -> Vault */}
          <AnimatePresence>
            {phase === 2 && inView && (
              <motion.div
                key="flying-root-key"
                initial={{ left: pctX(SPAWNER_PT.x), top: pctY(SPAWNER_PT.y - 40), opacity: 1 }}
                animate={{
                  left: [pctX(SPAWNER_PT.x), pctX((SPAWNER_PT.x + VAULT_PT.x) / 2), pctX(VAULT_PT.x)],
                  top: [pctY(SPAWNER_PT.y - 40), pctY(VAULT_PT.y - 100), pctY(VAULT_PT.y - 38)],
                  opacity: [1, 1, 0],
                }}
                transition={{ repeat: Infinity, duration: 1.15, ease: 'easeInOut' }}
                className="pointer-events-none absolute z-35 w-[5.8%] min-w-[26px] max-w-[38px]"
              >
                <img
                  src="./assets/items/yggdrasil/root_key.png"
                  alt="Root Key"
                  decoding="async"
                  className="pixelated block h-auto w-full -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 3: Treasure loot bursting cleanly above Vault */}
          <AnimatePresence>
            {phase === 3 && (
              <div
                style={{ left: pctX(VAULT_PT.x), top: pctY(VAULT_PT.y - 104) }}
                className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.3, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: inView ? [0, -7, 0] : 0 }}
                  exit={{ opacity: 0, scale: 0.45 }}
                  transition={{
                    opacity: { duration: 0.28 },
                    scale: { type: 'spring', stiffness: 280, damping: 16 },
                    y: { repeat: Infinity, duration: 1.9, ease: 'easeInOut' },
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="flex items-center gap-2 rounded-lg border border-gold-300/75 bg-[#12161a]/92 px-3 py-1.5 shadow-[0_0_20px_rgba(250,204,21,0.35)]">
                    <img
                      src="./assets/items/minecraft/diamond_axe.png"
                      alt="Root-Splitter"
                      decoding="async"
                      className="pixelated h-7 w-7 sm:h-8 sm:w-8 object-contain"
                      draggable={false}
                    />
                    <img
                      src="./assets/items/minecraft/bow.png"
                      alt="Sapwood Bow"
                      decoding="async"
                      className="pixelated h-7 w-7 sm:h-8 sm:w-8 object-contain"
                      draggable={false}
                    />
                    <img
                      src="./assets/items/minecraft/diamond.png"
                      alt="Diamond"
                      decoding="async"
                      className="pixelated h-6 w-6 sm:h-7 sm:w-7 object-contain"
                      draggable={false}
                    />
                    <img
                      src="./assets/items/minecraft/emerald.png"
                      alt="Emerald"
                      decoding="async"
                      className="pixelated h-6 w-6 sm:h-7 sm:w-7 object-contain"
                      draggable={false}
                    />
                  </div>
                  <span className="whitespace-nowrap rounded border border-gold-300 bg-[#14101a]/95 px-2 py-0.5 text-[10px] font-bold text-[#fde68a]">
                    ✨ สมบัติ Root Vault (คนละ 1 ครั้ง)
                  </span>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-orange-400 bg-[#382522]" />
            Trial Spawner ×8 (ดรอป Key)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-gold-300 bg-[#3b2e17]" />
            Root Vault (กลาง)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-sky-400 bg-[#123a4f]" />
            ลิฟต์ฟองอากาศทางออก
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
