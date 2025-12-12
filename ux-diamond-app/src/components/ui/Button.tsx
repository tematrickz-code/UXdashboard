import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

/**
 * Button component - Consistent button styling with variants
 * Uses Tailwind v4 design system tokens
 */
export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) => {
  // Variant styles
  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200 disabled:bg-blue-300',
    secondary: 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 disabled:bg-slate-100 disabled:text-slate-400',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 disabled:text-slate-400',
  };

  // Size styles
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg font-medium transition-colors
        disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `.trim().replace(/\s+/g, ' ')}
    >
      {children}
    </button>
  );
};