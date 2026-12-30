'use client';

import { useEffect, useState } from 'react';

export function ReadingMeta({
  targetId,
  french = false,
  suffix,
}: {
  targetId: string;
  french?: boolean;
  suffix?: string;
}) {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const words = (el.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 230));
    setLabel(french ? `${mins} min de lecture` : `${mins} min read`);
  }, [targetId, french]);

  if (!label) return suffix ? <span>{suffix}</span> : null;
  return <span>{suffix ? `${label} · ${suffix}` : label}</span>;
}

export function ArticleToc({ targetId, label }: { targetId: string; label: string }) {
  const [items, setItems] = useState<Array<{ id: string; text: string }>>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const headings = [...root.querySelectorAll('h2')];
    const next = headings.map((heading, index) => {
      if (!heading.id) heading.id = `section-${index + 1}`;
      return { id: heading.id, text: heading.textContent || '' };
    });
    setItems(next);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [targetId]);

  if (items.length === 0) return null;

  return (
    <nav aria-label={label} className="mb-8 lg:mb-0">
      <p className="text-label font-semibold text-ink-primary">{label}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={`text-label hover:underline ${active === item.id ? 'text-action-primary' : 'text-copy-primary'}`}>
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
