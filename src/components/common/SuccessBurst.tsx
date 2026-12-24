import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SuccessBurstProps {
  /** สีวงแสงกับเศษประกาย */
  color: string;
  /** หน่วงเป็นวินาที ใช้เมื่อของที่ได้โผล่ช้ากว่าต้นขั้น */
  delay?: number;
  /** กำหนดตำแหน่งกับความกว้าง จุดกลางของวงอยู่ที่ left/top */
  style?: CSSProperties;
  className?: string;
}

const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2) * 0.2;
  const distance = 26 + ((i * 7) % 18);
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: i % 3 === 0 ? 3.4 : 2.4,
    white: i % 3 === 1,
  };
});

/** วงแสงกระจายตอนทำสำเร็จ เล่นครั้งเดียวทุกครั้งที่ถูกใส่ลงหน้า ไม่แสดงเมื่อเครื่องตั้งให้ลดการเคลื่อนไหว */
export function SuccessBurst({ color, delay = 0, style, className = '' }: SuccessBurstProps) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <svg
      viewBox="-50 -50 100 100"
      aria-hidden="true"
      data-burst
      style={style}
      className={`pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-visible ${className}`}
    >
      <motion.circle
        cx={0}
        cy={0}
        fill="none"
        stroke={color}
        initial={{ r: 8, opacity: 0, strokeWidth: 4 }}
        animate={{ r: 46, opacity: [0, 1, 0], strokeWidth: 0.8 }}
        transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      />
      {SPARKS.map((spark, i) => (
        <motion.rect
          key={i}
          x={-spark.size / 2}
          y={-spark.size / 2}
          width={spark.size}
          height={spark.size}
          fill={spark.white ? '#ffffff' : color}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: spark.x, y: spark.y, opacity: [0, 1, 0] }}
          transition={{ duration: 0.9, delay, ease: 'easeOut' }}
        />
      ))}
    </svg>
  );
}
