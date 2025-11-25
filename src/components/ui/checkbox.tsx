import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = '', id, checked, onCheckedChange, ...props }, ref) => {
    return (
      <div className="relative inline-block">
        <input
          ref={ref}
          type="checkbox"
          id={id}
          checked={checked as boolean}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          className="w-5 h-5 appearance-none rounded border-2 border-gray-300 cursor-pointer transition-all checked:bg-blue-600 checked:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
          {...props}
        />
        {checked && (
          <Check className="absolute inset-0 w-5 h-5 text-white pointer-events-none" />
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
