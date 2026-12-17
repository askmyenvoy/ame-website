'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function MonoChip({ value, light = false }: { value: string; light?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error('Failed to copy', error);
    }
  };

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-lg border px-2 py-1 ${
        light ? 'border-line-default bg-surface-soft text-ink-primary' : 'border-white/15 bg-night-800 text-white'
      }`}
    >
      <code className="min-w-0 break-all font-mono text-[13px] leading-snug md:text-sm">{value}</code>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md focus-ring"
        aria-label={copied ? 'Copied' : 'Copy'}
      >
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </span>
  );
}
