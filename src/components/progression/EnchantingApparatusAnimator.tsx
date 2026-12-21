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
    labelTh: 'วางแกน & แท่นหลัก',
    calloutTh: 'ขั้นที่ 1: วาง Arcane Core ตรงกลาง แล้ววาง Enchanting Apparatus ซ้อนบนทันที',
    subTh: 'ห้ามวาง Apparatus ลอยเดี่ยว ไม่งั้นแท่นจะไม่ทำงาน',
  },
  {
    step: 2,
    labelTh: 'วางล้อมรอบ 4 ทิศ',
    calloutTh: 'ขั้นที่ 2: วาง Arcane Pedestal ล้อมรอบ 4–8 ทิศ (≤3 บล็อก) และวาง Source Jar ใกล้ๆ',
    subTh: 'มุมมอง 3 มิติจริง — แท่นหลัง/หน้าวางบนตารางบล็อก 5×5 รอบแท่นกลาง',
  },
  {
    step: 3,
    labelTh: 'ใส่ของบนทุกแท่น',
    calloutTh: 'ขั้นที่ 3: คลิกขวาวางวัตถุดิบบน Pedestal รอบทิศ และใส่ของหลักตรงกลาง Apparatus',
    subTh: 'ตัวอย่าง: อัปเกรด Novice Spell Book → Apprentice Spell Book',
  },
  {
    step: 4,
    labelTh: 'ดูดพลัง & หลอมรวม!',
    calloutTh: 'ขั้นที่ 4: วัตถุดิบทั้ง 4 ทิศ + พลัง Source พุ่งเข้ากลาง → ได้ Apprentice Spell Book!',
    subTh: 'กดพักหรือคลิกเลข 1–4 ด้านบนเพื่อดูแต่ละขั้นตอนช้าๆ ได้ตลอด',
  },
];

// Isometric 5x5 grid math (authentic 2:1 Minecraft ratio inside 680x360 viewBox)
const W = 680;
const H = 360;
const CX = 340;
const CY = 224;
const TW = 42;
const TH = 21;
const SLAB_DEPTH = 20;

function iso(gx: number, gy: number) {
  return {
    x: CX + (gx - gy) * TW,
    y: CY + (gx + gy) * TH,
  };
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

interface PedestalDef {
  id: string;
  gx: number;
  gy: number;
  zClass: string;
  delay: number;
  ingredient: string;
  ingredientName: string;
  glowColor: string;
}

const PEDESTALS: PedestalDef[] = [
  {
    id: 'back-left',
    gx: -2,
    gy: 0,
    zClass: 'z-10',
    delay: 0.04,
    ingredient: './assets/items/minecraft/obsidian.png',
    ingredientName: 'Obsidian',
    glowColor: 'rgba(168,85,247,0.75)',
  },
  {
    id: 'back-right',
    gx: 0,
    gy: -2,
    zClass: 'z-10',
    delay: 0.12,
    ingredient: './assets/items/ars_nouveau/source_gem.png',
    ingredientName: 'Source Gem',
    glowColor: 'rgba(192,132,252,0.8)',
  },
  {
    id: 'front-left',
    gx: 0,
    gy: 2,
    zClass: 'z-30',
    delay: 0.2,
    ingredient: './assets/items/minecraft/emerald.png',
    ingredientName: 'Emerald',
    glowColor: 'rgba(52,211,153,0.75)',
  },
  {
    id: 'front-right',
    gx: 2,
    gy: 0,
    zClass: 'z-30',
    delay: 0.28,
    ingredient: './assets/items/minecraft/diamond.png',
    ingredientName: 'Diamond',
    glowColor: 'rgba(56,189,248,0.8)',
  },
];

const SOURCE_JAR_POS = { gx: 2, gy: -2 };
const CENTER_TILE = iso(0, 0);
const JAR_TILE = iso(SOURCE_JAR_POS.gx, SOURCE_JAR_POS.gy);

const TILES: { gx: number; gy: number; kind: 'center' | 'pedestal' | 'jar' | 'floor' }[] = [];
for (let gx = -2; gx <= 2; gx++) {
  for (let gy = -2; gy <= 2; gy++) {
    let kind: 'center' | 'pedestal' | 'jar' | 'floor' = 'floor';
    if (gx === 0 && gy === 0) kind = 'center';
    else if (PEDESTALS.some((p) => p.gx === gx && p.gy === gy)) kind = 'pedestal';
    else if (gx === SOURCE_JAR_POS.gx && gy === SOURCE_JAR_POS.gy) kind = 'jar';
    TILES.push({ gx, gy, kind });
  }
}

const SLAB_W = iso(-2.5, 2.5);
const SLAB_S = iso(2.5, 2.5);
const SLAB_E = iso(2.5, -2.5);

export function EnchantingApparatusAnimator() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  const [phase, setPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const shouldAnimate = isPlaying && inView;

  useEffect(() => {
    if (!shouldAnimate) return;
    const delay = phase === 4 ? 3600 : 2600;
    const timer = setTimeout(() => {
      setPhase((prev) => (prev >= 4 ? 1 : prev + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [shouldAnimate, phase]);

  const activePhase = PHASES[phase - 1];
  const showPedestals = phase >= 2;
  const showIngredients = phase === 3;
  const isCrafting = phase === 4;

  const handleSelectPhase = (p: number) => {
    setIsPlaying(false);
    setPhase(p);
  };

  const handleReplay = () => {
    setPhase(1);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-4">
      {/* Header & Step Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-arcane-300">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Isometric 3D Setup Diorama
            </span>
          </div>
          <div className="mt-0.5 text-sm font-bold text-gold-200">
            วิธีประกอบและใช้งานแท่น Enchanting Apparatus (มุมมอง 3 มิติ)
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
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
            onClick={handleReplay}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-obsidian-700 bg-obsidian-900 px-2.5 py-1.5 text-xs text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
            title="เล่นตั้งแต่ขั้นที่ 1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Step Pill Selector (1-4) */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PHASES.map((p) => {
          const isActive = p.step === phase;
          return (
            <button
              key={p.step}
              type="button"
              onClick={() => handleSelectPhase(p.step)}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-all ${
                isActive
                  ? 'border-gold-400/75 bg-gold-500/20 text-gold-100 shadow-[0_0_12px_rgba(200,162,74,0.22)]'
                  : 'border-obsidian-700 bg-obsidian-950/70 text-parchment-300 hover:border-gold-500/40'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                  isActive
                    ? 'bg-gold-400 text-obsidian-950'
                    : 'bg-obsidian-800 text-gold-300'
                }`}
              >
                {p.step}
              </span>
              <span className="truncate font-semibold">{p.labelTh}</span>
            </button>
          );
        })}
      </div>

      {/* Stone-Brick Frame with Isometric 3D Stage */}
      <div className="stone-brick-frame overflow-hidden rounded-md p-3 sm:p-5">
        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm border-2 border-[#161410] bg-[radial-gradient(circle_at_50%_46%,rgba(124,58,237,0.24),rgba(13,11,22,0.98)_70%)]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <div className="pointer-events-none absolute top-2.5 left-3 z-40 rounded border border-arcane-400/35 bg-[#120e1c]/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-arcane-200">
            พื้น 5×5 บล็อก • วาง Pedestal รัศมี ≤3 บล็อก
          </div>

          {/* 5x5 Isometric Floor + GPU CSS Dashed Energy Arcs */}
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points={`${SLAB_W.x},${SLAB_W.y} ${SLAB_S.x},${SLAB_S.y} ${SLAB_S.x},${SLAB_S.y + SLAB_DEPTH} ${SLAB_W.x},${SLAB_W.y + SLAB_DEPTH}`}
              fill="#191624"
              stroke="#3b334f"
              strokeWidth="1.2"
            />
            <polygon
              points={`${SLAB_S.x},${SLAB_S.y} ${SLAB_E.x},${SLAB_E.y} ${SLAB_E.x},${SLAB_E.y + SLAB_DEPTH} ${SLAB_S.x},${SLAB_S.y + SLAB_DEPTH}`}
              fill="#110f1a"
              stroke="#2f2840"
              strokeWidth="1.2"
            />

            {TILES.map(({ gx, gy, kind }) => {
              const isChecker = (gx + gy) % 2 === 0;
              let fill = isChecker ? '#262235' : '#211d2e';
              let stroke = '#3c3452';
              let strokeWidth = 1;

              if (kind === 'center') {
                fill = '#3d2c19';
                stroke = '#e2c878';
                strokeWidth = 2;
              } else if (kind === 'pedestal' && showPedestals) {
                fill = '#31234d';
                stroke = '#a78bfa';
                strokeWidth = 1.6;
              } else if (kind === 'jar' && showPedestals) {
                fill = '#3d1c4d';
                stroke = '#e879f9';
                strokeWidth = 1.6;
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

            {showPedestals && (
              <g>
                {PEDESTALS.map((p) => {
                  const pt = iso(p.gx, p.gy);
                  return (
                    <line
                      key={p.id}
                      x1={pt.x}
                      y1={pt.y - 26}
                      x2={CENTER_TILE.x}
                      y2={CENTER_TILE.y - 72}
                      stroke={isCrafting ? '#facc15' : '#818cf8'}
                      strokeWidth={isCrafting ? 2.4 : 1.5}
                      strokeDasharray="6 6"
                      opacity={isCrafting ? 0.88 : 0.45}
                      className={inView ? (isCrafting ? 'iso-dash-line-fast' : 'iso-dash-line') : undefined}
                    />
                  );
                })}
                <path
                  d={`M ${JAR_TILE.x} ${JAR_TILE.y - 36} Q ${(JAR_TILE.x + CENTER_TILE.x) / 2 + 24} ${CENTER_TILE.y - 122} ${CENTER_TILE.x + 12} ${CENTER_TILE.y - 74}`}
                  fill="none"
                  stroke="#e879f9"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                  className={inView ? 'iso-dash-line' : undefined}
                />
              </g>
            )}
          </svg>

          {/* CENTER: Arcane Core — plain outer wrapper locks exact center onto diamond tile */}
          <div
            style={{ left: pctX(CENTER_TILE.x), top: pctY(CENTER_TILE.y + TH), width: '12.2%' }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          >
            <motion.div
              initial={{ y: -20, opacity: 0, scale: 0.84 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <img
                src="./assets/items/ars_nouveau/arcane_core.png"
                alt="Arcane Core"
                decoding="async"
                className="block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* CENTER: Enchanting Apparatus stacked exactly 1 block above Core */}
          <div
            style={{ left: pctX(CENTER_TILE.x), top: pctY(CENTER_TILE.y - 19), width: '12.2%' }}
            className="pointer-events-none absolute z-[21] -translate-x-1/2 -translate-y-full"
          >
            <motion.div
              key={phase === 1 ? 'app-drop' : 'app-stay'}
              initial={phase === 1 ? { y: -64, opacity: 0, scale: 0.86 } : false}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 18,
                delay: phase === 1 ? 0.3 : 0,
              }}
              className="relative"
            >
              {isCrafting && inView && (
                <motion.div
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: [1, 1.38, 1.12], opacity: [0.4, 0.88, 0.55] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-24%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.55)_0%,rgba(168,85,247,0.35)_52%,transparent_75%)]"
                />
              )}
              <img
                src="./assets/items/ars_nouveau/enchanting_apparatus.png"
                alt="Enchanting Apparatus"
                decoding="async"
                className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.9)]"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* SOURCE JAR on far-right corner tile */}
          <AnimatePresence>
            {showPedestals && (
              <div
                style={{ left: pctX(JAR_TILE.x), top: pctY(JAR_TILE.y + 20), width: '10.6%' }}
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
              >
                <motion.div
                  initial={{ y: -24, opacity: 0, scale: 0.72 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.72 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.28 }}
                >
                  <img
                    src="./assets/items/ars_nouveau/source_jar.png"
                    alt="Source Jar"
                    decoding="async"
                    className="block h-auto w-full object-contain drop-shadow-[0_0_14px_rgba(232,121,249,0.55)]"
                    draggable={false}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* ALL 4 SURROUNDING PEDESTALS (back z-10, front z-30) */}
          <AnimatePresence>
            {showPedestals &&
              PEDESTALS.map((p) => {
                const pt = iso(p.gx, p.gy);
                return (
                  <div
                    key={p.id}
                    style={{ left: pctX(pt.x), top: pctY(pt.y + 20), width: '10.6%' }}
                    className={`pointer-events-none absolute ${p.zClass} -translate-x-1/2 -translate-y-full`}
                  >
                    <motion.div
                      initial={{ y: -24, opacity: 0, scale: 0.7 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ type: 'spring', stiffness: 290, damping: 21, delay: p.delay }}
                    >
                      <img
                        src="./assets/items/ars_nouveau/arcane_pedestal.png"
                        alt="Arcane Pedestal"
                        decoding="async"
                        className="block h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                        draggable={false}
                      />
                    </motion.div>
                  </div>
                );
              })}
          </AnimatePresence>

          {/* 4 FLOATING INGREDIENTS (motion wrapper animates left/top; inner div handles centering!) */}
          <AnimatePresence>
            {(showIngredients || isCrafting) &&
              PEDESTALS.map((p, idx) => {
                const pt = iso(p.gx, p.gy);
                const startX = pctX(pt.x);
                const startY = pctY(pt.y - 44);
                const endX = pctX(CENTER_TILE.x);
                const endY = pctY(CENTER_TILE.y - 82);

                return (
                  <motion.div
                    key={`ing-${p.id}`}
                    initial={{ opacity: 0, left: startX, top: startY }}
                    animate={
                      isCrafting
                        ? {
                            opacity: [1, 1, 0],
                            left: endX,
                            top: endY,
                          }
                        : {
                            opacity: 1,
                            left: startX,
                            top: inView ? [startY, pctY(pt.y - 52), startY] : startY,
                          }
                    }
                    exit={{ opacity: 0 }}
                    transition={
                      isCrafting
                        ? { duration: 0.85, ease: 'easeInOut', delay: idx * 0.05 }
                        : {
                            top: { repeat: Infinity, duration: 2.1 + idx * 0.15, ease: 'easeInOut' },
                            opacity: { duration: 0.22 },
                          }
                    }
                    className="pointer-events-none absolute z-[35] w-[5.2%] min-w-[22px] max-w-[34px]"
                  >
                    <img
                      src={p.ingredient}
                      alt={p.ingredientName}
                      decoding="async"
                      style={{ filter: `drop-shadow(0 0 8px ${p.glowColor})` }}
                      className="pixelated block h-auto w-full -translate-x-1/2 -translate-y-1/2 object-contain"
                      draggable={false}
                    />
                  </motion.div>
                );
              })}
          </AnimatePresence>

          {/* Flying Purple Source Orb from Source Jar -> Center (Phase 4) */}
          <AnimatePresence>
            {isCrafting && inView && (
              <motion.div
                key="source-orb"
                initial={{ left: pctX(JAR_TILE.x), top: pctY(JAR_TILE.y - 38), opacity: 1 }}
                animate={{
                  left: [pctX(JAR_TILE.x), pctX((JAR_TILE.x + CENTER_TILE.x) / 2 + 12), pctX(CENTER_TILE.x)],
                  top: [pctY(JAR_TILE.y - 38), pctY(CENTER_TILE.y - 116), pctY(CENTER_TILE.y - 82)],
                  opacity: [1, 1, 0],
                }}
                transition={{ duration: 0.95, ease: 'easeInOut' }}
                className="pointer-events-none absolute z-[35]"
              >
                <div className="h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.95)]" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center Catalyst: Novice Spell Book (Phase 3) */}
          <AnimatePresence>
            {showIngredients && (
              <div
                style={{ left: pctX(CENTER_TILE.x), top: pctY(CENTER_TILE.y - 108), width: '7.4%' }}
                className="pointer-events-none absolute z-[35] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1, y: inView ? [0, -8, 0] : 0 }}
                  exit={{ opacity: 0, scale: 0.2 }}
                  transition={{
                    y: { repeat: Infinity, duration: 2.0, ease: 'easeInOut' },
                    opacity: { duration: 0.22 },
                  }}
                >
                  <img
                    src="./assets/items/ars_nouveau/novice_spell_book.png"
                    alt="Novice Spell Book"
                    decoding="async"
                    className="block h-auto w-full object-contain drop-shadow-[0_0_14px_rgba(192,132,252,0.85)]"
                    draggable={false}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* RESULT: Apprentice Spell Book (Tier 2) rises glowing above center */}
          <AnimatePresence>
            {isCrafting && (
              <div
                style={{ left: pctX(CENTER_TILE.x), top: pctY(CENTER_TILE.y - 126) }}
                className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.25, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: inView ? [0, -8, 0] : 0 }}
                  exit={{ opacity: 0, scale: 0.45 }}
                  transition={{
                    opacity: { duration: 0.3, delay: 0.65 },
                    scale: { type: 'spring', stiffness: 280, damping: 16, delay: 0.65 },
                    y: { repeat: Infinity, duration: 2.0, ease: 'easeInOut', delay: 1.0 },
                  }}
                  className="flex flex-col items-center"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.82)_0%,rgba(244,63,94,0.38)_55%,transparent_75%)] blur-[2px]" />
                    <img
                      src="./assets/items/ars_nouveau/apprentice_spell_book.png"
                      alt="Apprentice Spell Book"
                      decoding="async"
                      className="relative z-10 h-11 w-11 object-contain drop-shadow-[0_0_16px_rgba(250,204,21,0.92)] sm:h-13 sm:w-13"
                      draggable={false}
                    />
                  </div>
                  <span className="mt-0.5 whitespace-nowrap rounded border border-gold-300 bg-[#14101a]/95 px-2 py-0.5 text-[10px] font-bold text-[#fde68a] shadow-lg">
                    ✨ Apprentice Spell Book
                  </span>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-sm border border-[#2c263b] bg-[#14111c]/90 px-3 py-2 text-[11px] font-medium text-parchment-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-gold-300 bg-[#3d2c19]" />
            Arcane Core + Apparatus (กลาง)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-violet-400 bg-[#31234d]" />
            Arcane Pedestal ×4 (รอบทิศ)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-fuchsia-400 bg-[#3d1c4d]" />
            Source Jar (มุมขวา)
          </span>
        </div>
      </div>

      {/* Signature Glowing Gold Callout Pill */}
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
