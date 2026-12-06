'use client';

import { ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';

type ConnectorAddressBlockProps = {
  address: string;
};

export default function ConnectorAddressBlock({ address }: ConnectorAddressBlockProps) {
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
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch (error) {
      console.error('Failed to copy connector address:', error);
    }
  };

  return (
    <div className="mx-auto mt-7 w-full max-w-[704px] rounded-2xl border border-line-default bg-surface-soft px-5 py-5 md:px-7 md:py-7">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.08em] text-action-primary">
        Connector address
      </p>

      <div className="mt-3 rounded-lg border border-line-default bg-surface-base p-2">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="select-text whitespace-nowrap px-2 text-[15px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
            {address}
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-action-primary px-6 py-2 text-base font-semibold text-copy-inverse transition-colors hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base md:w-auto"
          >
            <ClipboardDocumentIcon className="h-4 w-4" aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <p className="mt-3 text-center text-[15px] leading-[1.5] text-copy-primary">
        Paste this address into your agent as a connector. It isn&apos;t a web page: if you open it in a
        browser you&apos;ll see a short line of technical text, and that&apos;s expected.
      </p>

      <p className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </p>
    </div>
  );
}
