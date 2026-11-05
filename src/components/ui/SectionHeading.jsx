import React from 'react';

const ALIGNMENT_STYLES = {
  left: 'items-start text-left',
  center: 'items-center text-center mx-auto',
};

const VALID_HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  theme = 'light',
  className = '',
}) {
  const HeadingTag = VALID_HEADINGS.includes(as) ? as : 'h2';
  const alignClass = ALIGNMENT_STYLES[align] || ALIGNMENT_STYLES.left;

  const isDark = theme === 'dark';
  const eyebrowColor = isDark ? 'text-brand-champagne' : 'text-brand-gold';
  const titleColor = isDark ? 'text-brand-white' : 'text-brand-forest';
  const descColor = isDark ? 'text-brand-champagne/80' : 'text-brand-muted';

  const headingSize =
    HeadingTag === 'h1'
      ? 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
      : 'text-2xl sm:text-3xl md:text-4xl';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass} ${className}`.trim()}>
      {eyebrow && (
        <span
          className={`text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.2em] mb-3 ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}

      {title && (
        <HeadingTag
          className={`font-display font-bold tracking-tight ${headingSize} ${titleColor}`}
        >
          {title}
        </HeadingTag>
      )}

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg font-sans leading-relaxed ${descColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}