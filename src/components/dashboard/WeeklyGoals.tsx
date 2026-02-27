interface DayActivity {
  day: string;
  active: boolean;
}

interface WeeklyGoalsProps {
  solved: number;
  target: number;
  days: DayActivity[];
}

export const WeeklyGoals: React.FC<WeeklyGoalsProps> = ({
  solved,
  target,
  days,
}) => {
  const progress = (solved / target) * 100;
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Problems Solved</span>
          <span className="text-sm font-medium text-gray-900">
            {solved}/{target} this week
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="flex justify-between pt-2">
        {days.map(({ day, active }) => (
          <div key={day} className="flex flex-col items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                active
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {day.charAt(0)}
            </div>
            <span className="text-xs text-gray-500">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
