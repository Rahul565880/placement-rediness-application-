interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  headline,
  subtext,
}) => {
  return (
    <div className="w-full py-10 bg-background border-b border-border">
      <div className="kodnest-container">
        <h1 className="font-serif text-heading-xl text-foreground mb-4">
          {headline}
        </h1>
        <p className="text-body-lg text-muted max-w-text">
          {subtext}
        </p>
      </div>
    </div>
  );
};
