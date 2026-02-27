import { Checklist } from '../ui/Checklist';
import { Card } from '../ui/Card';

interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  proof?: string;
}

interface ProofFooterProps {
  items: ChecklistItem[];
  onToggle: (id: string) => void;
  onProofChange: (id: string, proof: string) => void;
}

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items,
  onToggle,
  onProofChange,
}) => {
  return (
    <div className="w-full py-10 bg-background border-t border-border mt-10">
      <div className="kodnest-container">
        <Card>
          <h3 className="font-serif text-heading-md text-foreground mb-6">
            Proof of Completion
          </h3>
          <Checklist
            items={items}
            onToggle={onToggle}
            onProofChange={onProofChange}
          />
        </Card>
      </div>
    </div>
  );
};
