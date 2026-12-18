'use client';

import { ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';

type CopyConnectorButtonProps = {
  value: string;
};

export default function CopyConnectorButton({ value }: CopyConnectorButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch (error) {
      console.error('Failed to copy connector address:', error);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy connector address"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line-default bg-surface-base text-action-primary transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft"
      >
        <ClipboardDocumentIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      {copied ? (
        <span className="absolute -top-7 right-0 rounded bg-ink-primary px-2 py-1 text-label font-medium text-copy-inverse">
          Copied
        </span>
      ) : null}
    </div>
  );
}
