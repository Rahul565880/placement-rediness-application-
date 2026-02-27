import { Check, AlertCircle } from 'lucide-react';

interface SkillTagProps {
  skill: string;
  confidence: 'know' | 'practice';
  onToggle: (skill: string) => void;
}

export const SkillTag: React.FC<SkillTagProps> = ({ skill, confidence, onToggle }) => {
  const isKnow = confidence === 'know';

  return (
    <button
      onClick={() => onToggle(skill)}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
        isKnow
          ? 'bg-green-100 text-green-700 border border-green-200 hover:bg-green-200'
          : 'bg-amber-100 text-amber-700 border border-amber-200 hover:bg-amber-200'
      }`}
    >
      {isKnow ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5" />
      )}
      <span>{skill}</span>
      <span className="text-xs opacity-75 ml-1">
        {isKnow ? 'I know this' : 'Need practice'}
      </span>
    </button>
  );
};
