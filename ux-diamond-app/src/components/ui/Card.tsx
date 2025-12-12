import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card component - Base container with consistent styling
 * Uses Tailwind v4 design system tokens
 */
export const Card = ({ children, className = '' }: CardProps) => (
  <div className={`bg-white rounded-lg border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);