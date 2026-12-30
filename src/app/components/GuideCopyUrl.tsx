'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

function useCopy(value: string) {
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

  return { copied, copy };
}

export default function GuideCopyUrl({ value }: { value: string }) {
  const { copied, copy } = useCopy(value);

  return (
    <span className="my-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-line-default bg-surface-soft px-2 py-1">
      <code className="min-w-0 break-all font-mono text-label text-ink-primary">{value}</code>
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

export function GuideCodeBlock({ children }: { children: string }) {
  const { copied, copy } = useCopy(children);

  return (
    <div className="relative my-3">
      <pre className="overflow-x-auto rounded-lg border border-line-default bg-surface-soft p-4 pr-12 font-mono text-label text-ink-primary">
        <code className="whitespace-pre font-mono text-label">{children}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-md focus-ring"
        aria-label={copied ? 'Copied' : 'Copy'}
      >
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  );
}
