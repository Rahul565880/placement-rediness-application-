import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-small font-medium text-foreground mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-4 py-2.5
          bg-white border border-border rounded
          text-body text-foreground
          placeholder:text-muted
          focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent
          transition-base resize-vertical
          ${error ? 'border-warning focus:border-warning focus:ring-warning' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-2 text-small text-warning">{error}</p>
      )}
    </div>
  );
};
