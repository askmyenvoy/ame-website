'use client';

import { getPlatformUrl } from '@/lib/platform-config';

type InlineContactLinkProps = {
  children: React.ReactNode;
};

export default function InlineContactLink({ children }: InlineContactLinkProps) {
  const handleClick = async () => {
    try {
      const platformContactUrl = await getPlatformUrl('contact');
      window.open(platformContactUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Failed to get contact URL:', error);
      alert('Unable to connect to platform. Please try again.');
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline text-action-primary underline-offset-2 transition-colors hover:text-ink-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
    >
      {children}
    </button>
  );
}
