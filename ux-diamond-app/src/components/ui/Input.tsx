import React from 'react';

interface InputProps {
  type?: 'text' | 'email' | 'number' | 'url';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
  'aria-label'?: string;
}

export const Input = ({
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  id,
  name,
  'aria-label': ariaLabel,
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      id={id}
      name={name}
      aria-label={ariaLabel}
      className={`
        w-full px-3 py-2 
        bg-white 
        border border-slate-300 rounded-lg
        text-slate-900 placeholder-slate-400
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed
        transition-colors duration-200
        ${className}
      `}
    />
  );
};