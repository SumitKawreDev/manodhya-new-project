import React from 'react';

const SIZE_MAP = {
  sm: 'max-w-4xl',
  md: 'max-w-5xl',
  default: 'max-w-container',
  wide: 'max-w-[1400px]',
  full: 'max-w-full',
};

export default function Container({
  as: Component = 'div',
  size = 'default',
  className = '',
  children,
  ...props
}) {
  const maxWidthClass = SIZE_MAP[size] || SIZE_MAP.default;

  return (
    <Component
      className={`mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-5 ${maxWidthClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}