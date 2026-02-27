import { Card } from '../ui/Card';

interface PrimaryWorkspaceProps {
  children: React.ReactNode;
  className?: string;
}

export const PrimaryWorkspace: React.FC<PrimaryWorkspaceProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`w-[70%] ${className}`}>
      <Card className="h-full min-h-[400px]">
        {children}
      </Card>
    </div>
  );
};
