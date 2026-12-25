import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { InteractiveHotspotGuide } from '../../types/guide';
import { PixelIcon } from '../icons/PixelIcon';
import { ArsSpellbookRealGui } from './MockupDiagrams';

interface InteractiveHotspotViewerProps {
  guide: InteractiveHotspotGuide;
}

export function InteractiveHotspotViewer({ guide }: InteractiveHotspotViewerProps) {
  const sorted = [...guide.hotspots].sort((a, b) => a.step - b.step);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const activeSpot = sorted[activeIndex] ?? sorted[0];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sorted.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay, sorted.length]);

  const handleSelect = (idx: number) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl leading-snug font-bold text-white">
            {guide.titleTh}
          </h3>
          {guide.subtitleTh && (
            <p className="mt-1 text-sm leading-relaxed text-parchment-200">{guide.subtitleTh}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((p) => !p)}
          className="mc-btn min-h-10 shrink-0 px-3 text-[15px]"
        >
          {autoPlay ? (
            <>
              <PixelIcon name="pause" size={14} /> หยุด
            </>
          ) : (
            <>
              <PixelIcon name="play" size={14} /> เล่นทีละจุด
            </>
          )}
        </button>
      </div>

      {/* Main Split View: Diagram + Synced Step Panel */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:items-start">
        {/* Diagram Surface */}
        <figure className="min-w-0 space-y-1.5">
          <div className="relative overflow-hidden border-2 border-black bg-obsidian-950">
            <div
              className="relative w-full"
              style={{ aspectRatio: guide.aspectRatio ?? '16/9' }}
            >
              {guide.image ? (
                <img
                  src={guide.image}
                  alt={guide.titleTh}
                  className="h-full w-full object-cover"
                />
              ) : guide.mockupId === 'ars-spellbook-gui' ? (
                <ArsSpellbookRealGui />
              ) : null}

              {/* Animated highlight box matching activeSpot.highlightArea */}
              {activeSpot?.highlightArea && (
                <motion.div
                  layoutId={`hotspot-box-${guide.id}`}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  style={{
                    left: `${activeSpot.highlightArea.x}%`,
                    top: `${activeSpot.highlightArea.y}%`,
                    width: `${activeSpot.highlightArea.w}%`,
                    height: `${activeSpot.highlightArea.h}%`,
                  }}
                  className="pointer-events-none absolute z-20 border-[3px] border-white [box-shadow:0_0_0_2px_#000,inset_0_0_0_2px_#000]"
                />
              )}

              {/* Pulsing Hotspot Dots */}
              {sorted.map((spot, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="group absolute z-30 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center focus:outline-none"
                    aria-label={`จุดที่ ${spot.step}: ${spot.titleTh}`}
                  >
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0.9, opacity: 0.85 }}
                        animate={{ scale: 2.1, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-1 bg-white sm:inset-0"
                      />
                    )}
                    <span
                      className={`relative flex h-6 w-6 items-center justify-center border-2 text-sm font-bold sm:h-8 sm:w-8 sm:text-base ${
                        isActive
                          ? 'border-black bg-gold-200 text-black'
                          : 'border-white bg-black text-white group-hover:bg-gold-200 group-hover:text-black'
                      }`}
                    >
                      {spot.step}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          {guide.captionTh && <figcaption className="text-xs leading-relaxed text-parchment-300">{guide.captionTh}</figcaption>}
        </figure>

        {/* Step Details & Selector List */}
        <div className="flex flex-col gap-3">
          {/* Active Step Card */}
          <div className="border-2 border-black bg-obsidian-850 p-4">
            <AnimatePresence mode="wait">
              {activeSpot && (
                <motion.div
                  key={activeSpot.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between text-sm text-parchment-300">
                    <span>
                      จุดที่ {activeSpot.step} / {sorted.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelect((activeIndex - 1 + sorted.length) % sorted.length)
                        }
                        className="mc-btn min-h-10 w-10 px-0"
                        aria-label="จุดก่อนหน้า"
                      >
                        <PixelIcon name="left" size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelect((activeIndex + 1) % sorted.length)}
                        className="mc-btn min-h-10 w-10 px-0"
                        aria-label="จุดถัดไป"
                      >
                        <PixelIcon name="right" size={14} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-lg leading-snug font-bold text-white">
                    {activeSpot.titleTh}
                  </h4>
                  <p className="text-base leading-relaxed text-parchment-100">
                    {activeSpot.descriptionTh}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Clickable Step List */}
          <div>
            {sorted.map((spot, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex min-h-10 w-full cursor-pointer items-center gap-3 border-2 px-2 py-1 text-left text-[15px] ${
                    isActive
                      ? 'border-parchment-300 bg-black font-bold text-gold-200'
                      : 'border-transparent text-parchment-100 hover:text-gold-200'
                  }`}
                >
                  <span className="w-5 shrink-0 text-right">{spot.step}</span>
                  <span>{spot.titleTh}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
