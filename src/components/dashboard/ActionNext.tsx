import { AlertCircle, ArrowRight, BookOpen } from 'lucide-react';

interface ActionNextProps {
  weakSkills: string[];
  onStartDayOne: () => void;
}

export const ActionNext: React.FC<ActionNextProps> = ({ weakSkills, onStartDayOne }) => {
  const topWeakSkills = weakSkills.slice(0, 3);

  return (
    <div className="bg-gradient-to-r from-primary-50 to-primary-100 border border-primary-200 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Recommended Next Action
          </h3>
          
          {topWeakSkills.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Top skills to focus on:</p>
              <div className="flex flex-wrap gap-2">
                {topWeakSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-amber-200 text-amber-700 rounded-full text-sm"
                  >
                    <AlertCircle className="w-3 h-3" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-3">
            <button
              onClick={onStartDayOne}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
            >
              Start Day 1 Plan Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-500">
              Begin your preparation journey
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
