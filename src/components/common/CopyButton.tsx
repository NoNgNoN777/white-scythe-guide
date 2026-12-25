import { useState } from 'react';
import { PixelIcon } from '../icons/PixelIcon';

interface CopyButtonProps {
  text: string;
  /** ใช้เมื่อวางทับภาพ ข้อความจะโผล่เฉพาะตอนคัดลอกแล้ว */
  iconOnly?: boolean;
  className?: string;
}

export function CopyButton({ text, iconOnly = false, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`คัดลอก ${text}`}
      title={`คัดลอก ${text}`}
      className={`mc-btn min-h-10 shrink-0 text-sm ${iconOnly ? 'px-2.5' : 'px-3'} ${className}`}
    >
      <PixelIcon name={copied ? 'check' : 'copy'} size={18} />
      {copied ? 'คัดลอกแล้ว' : !iconOnly && 'คัดลอก'}
    </button>
  );
}
