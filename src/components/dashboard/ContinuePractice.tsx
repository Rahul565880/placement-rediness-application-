import { BookOpen } from 'lucide-react';

interface ContinuePracticeProps {
  topic: string;
  completed: number;
  total: number;
}

export const ContinuePractice: React.FC<ContinuePracticeProps> = ({
  topic,
  completed,
  total,
}) => {
  const progress = (completed / total) * 100;
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Continue where you left off</p>
          <h4 className="text-lg font-semibold text-gray-900">{topic}</h4>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="font-medium text-gray-900">{completed}/{total}</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <button className="w-full py-2.5 px-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-600 transition-colors">
        Continue
      </button>
    </div>
  );
};
