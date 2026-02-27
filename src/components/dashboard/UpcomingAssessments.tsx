import { Calendar, Clock } from 'lucide-react';

interface Assessment {
  id: string;
  title: string;
  date: string;
  time: string;
}

interface UpcomingAssessmentsProps {
  assessments: Assessment[];
}

export const UpcomingAssessments: React.FC<UpcomingAssessmentsProps> = ({
  assessments,
}) => {
  return (
    <div className="space-y-3">
      {assessments.map((assessment) => (
        <div
          key={assessment.id}
          className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-900 truncate">
              {assessment.title}
            </h4>
            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
              <span>{assessment.date}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {assessment.time}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
