import React from 'react';

/**
 * Zero-dependency WebP-first with transparent PNG fallback 3D Glassmorphism icon component.
 * @param {object} props
 * @param {string} props.category - Category folder, e.g. "01_AI_And_Creative"
 * @param {string} props.slug - Icon slug, e.g. "ai_sparkle_star"
 * @param {string} [props.alt=""] - Accessible label ("" for decorative)
 * @param {number} [props.size=64] - Display width/height in pixels
 * @param {string} [props.baseUrl="/icons"] - Public folder path to `icons/`
 * @param {"256"|"512"} [props.tier="512"] - Resolution tier
 * @param {string} [props.className=""] - Extra CSS/Tailwind classes
 * @param {boolean} [props.priority=false] - Eager-load above the fold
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
}) {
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
