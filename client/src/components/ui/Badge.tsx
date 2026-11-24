import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'secondary' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-sm px-3 py-1',
  };

  const variantStyles = {
    primary: 'bg-paleGreen text-darkGreen font-semibold',
    accent: 'bg-accent-light text-accent font-semibold',
    secondary: 'bg-stone-200/60 text-stone-700 font-medium',
    neutral: 'bg-surface text-text-muted border border-border font-medium',
    outline: 'border border-primary text-primary font-medium bg-transparent',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full transition-colors ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
