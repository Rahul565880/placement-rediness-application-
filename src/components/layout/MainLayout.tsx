import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { PrimaryWorkspace } from './PrimaryWorkspace';
import { SecondaryPanel } from './SecondaryPanel';
import { ProofFooter } from './ProofFooter';

interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  proof?: string;
}

interface MainLayoutProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'shipped';
  headline: string;
  subtext: string;
  stepExplanation: string;
  promptText: string;
  workspaceContent: React.ReactNode;
  checklistItems: ChecklistItem[];
  onCopyPrompt: () => void;
  onBuildInLovable: () => void;
  onItWorked: () => void;
  onError: () => void;
  onAddScreenshot: () => void;
  onChecklistToggle: (id: string) => void;
  onProofChange: (id: string, proof: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  stepExplanation,
  promptText,
  workspaceContent,
  checklistItems,
  onCopyPrompt,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
  onChecklistToggle,
  onProofChange,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <TopBar
        projectName={projectName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />
      
      {/* Context Header */}
      <ContextHeader
        headline={headline}
        subtext={subtext}
      />
      
      {/* Main Content Area */}
      <main className="flex-1 py-10">
        <div className="kodnest-container">
          <div className="flex gap-6">
            <PrimaryWorkspace>
              {workspaceContent}
            </PrimaryWorkspace>
            <SecondaryPanel
              stepExplanation={stepExplanation}
              promptText={promptText}
              onCopy={onCopyPrompt}
              onBuildInLovable={onBuildInLovable}
              onItWorked={onItWorked}
              onError={onError}
              onAddScreenshot={onAddScreenshot}
            />
          </div>
        </div>
      </main>
      
      {/* Proof Footer */}
      <ProofFooter
        items={checklistItems}
        onToggle={onChecklistToggle}
        onProofChange={onProofChange}
      />
    </div>
  );
};
