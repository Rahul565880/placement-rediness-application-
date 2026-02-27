import React from 'react';

interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  proof?: string;
}

interface ChecklistProps {
  items: ChecklistItem[];
  onToggle: (id: string) => void;
  onProofChange: (id: string, proof: string) => void;
  className?: string;
}

export const Checklist: React.FC<ChecklistProps> = ({
  items,
  onToggle,
  onProofChange,
  className = '',
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <div key={item.id} className="flex flex-col gap-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              className={`
                w-5 h-5 border rounded flex items-center justify-center
                transition-base
                ${item.checked 
                  ? 'bg-accent border-accent' 
                  : 'bg-white border-border group-hover:border-muted'
                }
              `}
              onClick={() => onToggle(item.id)}
            >
              {item.checked && (
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <span className={`text-body ${item.checked ? 'text-foreground' : 'text-muted'}`}>
              {item.label}
            </span>
          </label>
          {item.checked && (
            <input
              type="text"
              placeholder="Add proof or notes..."
              value={item.proof || ''}
              onChange={(e) => onProofChange(item.id, e.target.value)}
              className="
                ml-8 px-3 py-2
                bg-white border border-border rounded
                text-small text-foreground
                placeholder:text-muted
                focus:outline-none focus:border-accent
                transition-base
              "
            />
          )}
        </div>
      ))}
    </div>
  );
};
