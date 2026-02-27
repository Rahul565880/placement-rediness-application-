import { Badge } from '../ui/Badge';
import { ProgressIndicator } from '../ui/ProgressIndicator';

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'shipped';
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  return (
    <header className="w-full bg-white border-b border-border">
      <div className="kodnest-container">
        <div className="flex items-center justify-between h-16">
          {/* Left: Project Name */}
          <div className="flex items-center">
            <span className="font-serif text-heading-md text-foreground">
              {projectName}
            </span>
          </div>
          
          {/* Center: Progress Indicator */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <ProgressIndicator 
              currentStep={currentStep} 
              totalSteps={totalSteps} 
            />
          </div>
          
          {/* Right: Status Badge */}
          <div className="flex items-center">
            <Badge status={status} />
          </div>
        </div>
      </div>
    </header>
  );
};
