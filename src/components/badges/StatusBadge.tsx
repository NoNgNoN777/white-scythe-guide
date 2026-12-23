import { CheckCircle2, Clock } from 'lucide-react';
import type { ModStatus } from '../../types/guide';

const STATUS_META: Record<
  ModStatus,
  { labelTh: string; shortLabelTh: string; className: string; Icon: typeof Clock }
> = {
  installed: {
    labelTh: 'อยู่ในแพ็กแล้ว',
    shortLabelTh: 'อยู่ในแพ็กแล้ว',
    className: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
    Icon: CheckCircle2,
  },
  planned: {
    labelTh: 'กำลังวางแผน ยังไม่อยู่ในแพ็ก',
    shortLabelTh: 'กำลังวางแผน',
    className: 'border-amber-400/60 bg-amber-500/15 text-amber-200',
    Icon: Clock,
  },
};

interface StatusBadgeProps {
  status: ModStatus;
  compact?: boolean;
}

export function StatusBadge({ status, compact = false }: StatusBadgeProps) {
  const { labelTh, shortLabelTh, className, Icon } = STATUS_META[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{compact ? shortLabelTh : labelTh}</span>
    </span>
  );
}
