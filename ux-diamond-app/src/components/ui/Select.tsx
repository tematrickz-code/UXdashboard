import React from 'react';
import { IconChevronDown } from '../icons';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
  'aria-label'?: string;
}

export const Select = ({
  value,
  onChange,
  options,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  id,
  name,
  'aria-label': ariaLabel,
}: SelectProps) => {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
        id={id}
        name={name}
        aria-label={ariaLabel}
        className={`
          w-full px-3 py-2 pr-10
          bg-white 
          border border-slate-300 rounded-lg
          text-slate-900
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed
          appearance-none cursor-pointer
          transition-colors duration-200
          ${className}
        `}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <IconChevronDown className="w-4 h-4 text-slate-400" />
      </div>
    </div>
  );
};