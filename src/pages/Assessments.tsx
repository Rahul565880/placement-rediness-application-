import { useState } from 'react';
import { ClipboardList, Clock, CheckCircle, AlertCircle, Play, RotateCcw, Lock } from 'lucide-react';

interface Assessment {
  id: string;
  title: string;
  duration: string;
  status: 'available' | 'completed' | 'locked' | 'in-progress';
  questions: number;
  score?: number;
}

const initialAssessments: Assessment[] = [
  { id: '1', title: 'Frontend Fundamentals', duration: '45 min', status: 'available', questions: 30 },
  { id: '2', title: 'Data Structures Quiz', duration: '30 min', status: 'completed', questions: 25, score: 85 },
  { id: '3', title: 'System Design Mock', duration: '60 min', status: 'available', questions: 5 },
  { id: '4', title: 'JavaScript Advanced', duration: '40 min', status: 'locked', questions: 35 },
];

export const Assessments: React.FC = () => {
  const [assessments, setAssessments] = useState<Assessment[]>(initialAssessments);

  const handleStart = (id: string) => {
    setAssessments(prev => prev.map(a => 
      a.id === id ? { ...a, status: 'in-progress' } : a
    ));
    
    // Simulate starting an assessment
    setTimeout(() => {
      alert(`Starting ${assessments.find(a => a.id === id)?.title}...\n\nThis would open the assessment interface.`);
    }, 100);
  };

  const handleRetake = (id: string) => {
    if (confirm('Do you want to retake this assessment?')) {
      handleStart(id);
    }
  };

  const getButtonConfig = (assessment: Assessment) => {
    switch (assessment.status) {
      case 'completed':
        return {
          label: 'Retake',
          icon: RotateCcw,
          className: 'bg-green-100 text-green-700 hover:bg-green-200',
          onClick: () => handleRetake(assessment.id),
        };
      case 'locked':
        return {
          label: 'Locked',
          icon: Lock,
          className: 'bg-gray-100 text-gray-400 cursor-not-allowed',
          onClick: () => {},
        };
      case 'in-progress':
        return {
          label: 'Continue',
          icon: Play,
          className: 'bg-amber-500 text-white hover:bg-amber-600 animate-pulse',
          onClick: () => handleStart(assessment.id),
        };
      default:
        return {
          label: 'Start',
          icon: Play,
          className: 'bg-primary text-white hover:bg-primary-600 hover:shadow-lg transform hover:scale-105 transition-all',
          onClick: () => handleStart(assessment.id),
        };
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Assessments</h2>
        <p className="text-gray-600 mt-1">Test your knowledge with timed assessments.</p>
      </div>

      <div className="space-y-4">
        {assessments.map((assessment) => {
          const buttonConfig = getButtonConfig(assessment);
          const ButtonIcon = buttonConfig.icon;
          
          return (
            <div
              key={assessment.id}
              className={`bg-white p-6 rounded-xl border shadow-sm flex items-center justify-between transition-all ${
                assessment.status === 'locked' 
                  ? 'border-gray-200 opacity-60' 
                  : assessment.status === 'in-progress'
                  ? 'border-amber-300 shadow-md'
                  : 'border-gray-200 hover:shadow-md hover:border-primary-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  assessment.status === 'completed' ? 'bg-green-100' : 
                  assessment.status === 'locked' ? 'bg-gray-100' : 
                  assessment.status === 'in-progress' ? 'bg-amber-100' :
                  'bg-primary-100'
                }`}>
                  {assessment.status === 'completed' ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : assessment.status === 'locked' ? (
                    <AlertCircle className="w-6 h-6 text-gray-400" />
                  ) : assessment.status === 'in-progress' ? (
                    <Play className="w-6 h-6 text-amber-600" />
                  ) : (
                    <ClipboardList className="w-6 h-6 text-primary" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-gray-900">{assessment.title}</h3>
                    {assessment.score !== undefined && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Score: {assessment.score}%
                      </span>
                    )}
                    {assessment.status === 'in-progress' && (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full animate-pulse">
                        In Progress
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {assessment.duration}
                    </span>
                    <span>{assessment.questions} questions</span>
                  </div>
                </div>
              </div>
              <button
                onClick={buttonConfig.onClick}
                disabled={assessment.status === 'locked'}
                className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${buttonConfig.className}`}
              >
                <ButtonIcon className="w-4 h-4" />
                {buttonConfig.label}
              </button>
            </div>
          );
        })}
      </div>

      {/* Progress Summary */}
      <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
        <h3 className="font-semibold text-primary-900 mb-2">Your Progress</h3>
        <div className="flex items-center gap-6 text-sm">
          <span className="text-primary-800">
            <strong>{assessments.filter(a => a.status === 'completed').length}</strong> Completed
          </span>
          <span className="text-primary-800">
            <strong>{assessments.filter(a => a.status === 'available').length}</strong> Available
          </span>
          <span className="text-primary-800">
            <strong>{assessments.filter(a => a.status === 'locked').length}</strong> Locked
          </span>
        </div>
      </div>
    </div>
  );
};
