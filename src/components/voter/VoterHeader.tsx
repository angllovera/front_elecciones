interface VoterHeaderProps {
  title: string;
  subtitle: string;
}

function VoterHeader({ title, subtitle }: VoterHeaderProps) {
  return (
    <header className="voter-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

export default VoterHeader;