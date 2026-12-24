import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ text }: { text: string }) {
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
      className="inline-flex shrink-0 cursor-pointer items-center gap-1 min-h-10 rounded-md border border-obsidian-700 bg-obsidian-900 px-3 text-xs text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
      aria-label={`คัดลอก ${text}`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-400" /> คัดลอกแล้ว
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" /> คัดลอก
        </>
      )}
    </button>
  );
}
