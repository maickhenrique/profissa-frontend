import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'subtle' | 'success' | 'info';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, className = '', variant = 'default', ...props }, ref) => {
    const base = 'inline-flex items-center rounded-full text-sm font-medium px-3 py-1';

    const variants: Record<string, string> = {
      default: 'bg-gray-100 text-gray-800',
      subtle: 'bg-white/10 text-white border border-white/10',
      success: 'bg-green-100 text-green-800',
      info: 'bg-blue-100 text-blue-800',
    };

    const classes = `${base} ${variants[variant] ?? variants.default} ${className}`;

    return (
      <span ref={ref} className={classes} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
