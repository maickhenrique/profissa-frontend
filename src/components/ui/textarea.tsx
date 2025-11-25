import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: 'sm' | 'md' | 'lg';
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', size = 'md', error = false, ...props }, ref) => {
    const baseStyles = 'w-full px-4 border border-gray-300 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-gray-400';

    const sizeStyles = {
      sm: 'py-1.5 text-sm',
      md: 'py-2 text-base',
      lg: 'py-3 text-lg',
    };

    const errorStyles = error
      ? 'border-red-500 focus:ring-red-500'
      : 'focus:border-blue-600 focus:ring-blue-500';

    const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${errorStyles} ${className}`;

    return (
      <textarea ref={ref} className={combinedClassName} {...props} />
    );
  }
);

Textarea.displayName = 'Textarea';
