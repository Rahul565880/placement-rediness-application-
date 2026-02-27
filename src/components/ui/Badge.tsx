import React from 'react';

type StatusType = 'not-started' | 'in-progress' | 'shipped';

interface BadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  'not-started': {
    label: 'Not Started',
    className: 'bg-gray-100 text-muted border-gray-200',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-warning/10 text-warning border-warning/20',
  },
  'shipped': {
    label: 'Shipped',
    className: 'bg-success/10 text-success border-success/20',
  },
};

export const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  const config = statusConfig[status];
  
  return (
    <span
      className={`
        inline-flex items-center px-3 py-1
        text-small font-medium
        border rounded
        ${config.className}
        ${className}
      `}
    >
      {config.label}
    </span>
  );
};
