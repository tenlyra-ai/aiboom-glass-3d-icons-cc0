import React from 'react';

export type GlassIconCategory =
  | '01_AI_And_Creative'
  | '02_Cloud_And_Dev'
  | '03_Security_And_Auth'
  | '04_Finance_And_Growth'
  | '05_Communication_And_UI';

export interface GlassIconProps {
  /** Category folder name, e.g. "01_AI_And_Creative" */
  category: GlassIconCategory;
  /** Icon slug, e.g. "ai_sparkle_star" */
  slug: string;
  /** Accessible label (set "" for decorative icons) */
  alt?: string;
  /** Display width/height in pixels (defaults to 64) */
  size?: number;
  /** Base public URL where you copied the `icons/` directory (defaults to "/icons") */
  baseUrl?: string;
  /** Render resolution tier: "256" (<=128px UI) or "512" (hero/bento cards) */
  tier?: '256' | '512';
  /** Extra Tailwind / CSS classes */
  className?: string;
  /** Eager-load hero icons above the fold */
  priority?: boolean;
}

/**
 * Zero-dependency WebP-first with transparent PNG fallback 3D Glassmorphism icon component.
 * Works seamlessly in Next.js (App & Pages Router), Vite, Remix, Astro (React), and CRA.
 */
export function GlassIcon({
  category,
  slug,
  alt = '',
  size = 64,
  baseUrl = '/icons',
  tier = '512',
  className = '',
  priority = false,
}: GlassIconProps) {
  const root = baseUrl.replace(/\/$/, '');
  const webpSrc = `${root}/webp-${tier}/${category}/${slug}.webp`;
  const pngSrc = `${root}/png-${tier}/${category}/${slug}.png`;

  return (
    <picture className="inline-flex shrink-0 select-none">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={pngSrc}
        alt={alt}
        width={size}
        height={size}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        aria-hidden={alt === '' ? true : undefined}
        className={`object-contain drop-shadow-[0_12px_24px_rgba(56,189,248,0.18)] ${className}`.trim()}
      />
    </picture>
  );
}
