import { Button } from '../ui/Button';
import { TextArea } from '../ui/TextArea';
import { Card } from '../ui/Card';

interface SecondaryPanelProps {
  stepExplanation: string;
  promptText: string;
  onCopy: () => void;
  onBuildInLovable: () => void;
  onItWorked: () => void;
  onError: () => void;
  onAddScreenshot: () => void;
}

export const SecondaryPanel: React.FC<SecondaryPanelProps> = ({
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  return (
    <div className="w-[30%] flex flex-col gap-6">
      {/* Step Explanation */}
      <Card>
        <h3 className="font-serif text-heading-md text-foreground mb-4">
          Step Explanation
        </h3>
        <p className="text-body text-muted">
          {stepExplanation}
        </p>
      </Card>
      
      {/* Prompt Box */}
      <Card>
        <h3 className="font-serif text-heading-md text-foreground mb-4">
          Prompt
        </h3>
        <TextArea
          value={promptText}
          readOnly
          rows={6}
          className="mb-4 font-mono text-small"
        />
        <Button 
          variant="secondary" 
          className="w-full mb-3"
          onClick={onCopy}
        >
          Copy Prompt
        </Button>
        <Button 
          variant="primary" 
          className="w-full"
          onClick={onBuildInLovable}
        >
          Build in Lovable
        </Button>
      </Card>
      
      {/* Action Buttons */}
      <Card>
        <h3 className="font-serif text-heading-md text-foreground mb-4">
          Actions
        </h3>
        <div className="flex flex-col gap-3">
          <Button 
            variant="secondary" 
            onClick={onItWorked}
          >
            It Worked
          </Button>
          <Button 
            variant="secondary" 
            onClick={onError}
          >
            Error
          </Button>
          <Button 
            variant="secondary" 
            onClick={onAddScreenshot}
          >
            Add Screenshot
          </Button>
        </div>
      </Card>
    </div>
  );
};
