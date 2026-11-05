import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const VARIANT_STYLES = {
  primary:
    'bg-brand-forest text-brand-champagne border border-brand-gold/50 hover:bg-brand-deep hover:border-brand-gold shadow-subtle',
  secondary:
    'bg-brand-gold text-brand-forest border border-brand-gold hover:bg-brand-champagne hover:border-brand-champagne shadow-gold',
  outline:
    'bg-transparent text-brand-forest border border-brand-forest/30 hover:border-brand-forest hover:bg-brand-forest/5',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  const baseStyles =
    'inline-flex items-center justify-center font-sans font-semibold tracking-wider uppercase rounded-brand transition-all duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold select-none';

  const variantClass = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const sizeClass = SIZE_STYLES[size] || SIZE_STYLES.md;
  const stateClass = isDisabled
    ? 'opacity-60 pointer-events-none cursor-not-allowed'
    : 'cursor-pointer active:scale-[0.99]';

  const combinedClassName = `${baseStyles} ${variantClass} ${sizeClass} ${stateClass} ${className}`.trim();

  const content = (
    <>
      {loading && (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
      )}
      {!loading && Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    if (isDisabled) {
      return (
        <span
          role="link"
          aria-disabled="true"
          className={combinedClassName}
          {...props}
        >
          {content}
        </span>
      );
    }
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    if (isDisabled) {
      return (
        <span
          role="link"
          aria-disabled="true"
          className={combinedClassName}
          {...props}
        >
          {content}
        </span>
      );
    }
    return (
      <a href={href} className={combinedClassName} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={combinedClassName}
      {...props}
    >
      {content}
    </button>
  );
}