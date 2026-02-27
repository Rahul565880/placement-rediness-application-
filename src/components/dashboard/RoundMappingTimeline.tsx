import { CheckCircle, Clock, Target } from 'lucide-react';
import { type RoundMappingItem } from '../../types/analysis';

interface RoundMappingTimelineProps {
  mapping: RoundMappingItem[];
}

export const RoundMappingTimeline: React.FC<RoundMappingTimelineProps> = ({ mapping }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-gray-900">Interview Process Overview</h3>
        </div>
        <span className="text-sm text-gray-500">
          {mapping.length} rounds estimated
        </span>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-200" />

        {/* Rounds */}
        <div className="space-y-6">
          {mapping.map((round, index) => (
            <div key={index} className="relative flex gap-4">
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{round.roundTitle}</h4>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Round {index + 1}
                  </span>
                </div>

                {/* Why it matters */}
                <div className="bg-white rounded-lg p-3 mb-3 border border-gray-100">
                  <p className="text-xs text-gray-500 font-medium mb-1">Why this round matters:</p>
                  <p className="text-sm text-gray-700">{round.whyItMatters}</p>
                </div>

                {/* Focus areas */}
                <div className="flex flex-wrap gap-2">
                  {round.focusAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Completion indicator */}
      <div className="flex items-center justify-center gap-2 text-sm text-gray-500 pt-4">
        <CheckCircle className="w-4 h-4 text-green-500" />
        <span>Complete the process to receive an offer</span>
      </div>
    </div>
  );
};
