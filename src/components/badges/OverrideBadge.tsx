import { Settings, Star, Wrench } from 'lucide-react';
import type { OverrideBadgeType } from '../../types/guide';

const BADGE_META: Record<
  OverrideBadgeType,
  {
    labelTh: string;
    shortLabelTh: string;
    className: string;
    Icon: typeof Star;
  }
> = {
  'custom-mod': {
    labelTh: 'ม็อดของทีมเอง',
    shortLabelTh: 'ม็อดของทีมเอง',
    className:
      'border-gold-400/50 bg-gold-500/15 text-gold-200 shadow-[0_0_12px_rgba(200,162,74,0.18)]',
    Icon: Star,
  },
  'kubejs-recipe': {
    labelTh: 'ปรับสูตรในแพ็กนี้ (KubeJS)',
    shortLabelTh: 'ปรับสูตร KubeJS',
    className:
      'border-amber-400/50 bg-amber-500/15 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.14)]',
    Icon: Wrench,
  },
  'config-changed': {
    labelTh: 'ปรับ Config ต่างจากต้นฉบับ',
    shortLabelTh: 'ปรับ Config',
    className:
      'border-arcane-400/50 bg-arcane-500/15 text-arcane-200 shadow-[0_0_12px_rgba(99,102,241,0.18)]',
    Icon: Settings,
  },
};

interface OverrideBadgeProps {
  type: OverrideBadgeType;
  compact?: boolean;
}

export function OverrideBadge({ type, compact = false }: OverrideBadgeProps) {
  const meta = BADGE_META[type];
  const { Icon } = meta;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap ${meta.className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{compact ? meta.shortLabelTh : meta.labelTh}</span>
    </span>
  );
}
