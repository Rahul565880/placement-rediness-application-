import React from 'react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-2 text-small text-muted ${className}`}>
      <span>Step</span>
      <span className="font-medium text-foreground">{currentStep}</span>
      <span>/</span>
      <span>{totalSteps}</span>
    </div>
  );
};
