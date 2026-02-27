import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
}) => {
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-10',
  };
  
  return (
    <div
      className={`
        bg-white border border-border rounded
        ${paddingStyles[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
