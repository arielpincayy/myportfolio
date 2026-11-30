type TerminalCardProps = {
  fileName: string;
  children: React.ReactNode;
};

export function Prompt() {
  return (
    <>
      <span className="text-term-green">ariel@portfolio</span>
      <span className="text-term-blue">:~$</span>
    </>
  );
}

export function TerminalCard({ fileName, children }: TerminalCardProps) {
  return (
    <div className="rounded border border-term-border bg-term-card p-4 md:p-6 text-sm md:text-[15px] leading-relaxed">
      <p className="mb-4"><Prompt /><span className="text-term-text"> cat {fileName}</span></p>
      <div className="text-term-text">{children}</div>
      <p className="mt-4"><Prompt /><span className="animate-blink text-term-text">▌</span></p>
    </div>
  );
}

// Section title shown as a path, replacing the per-section ASCII banners.
export function SectionHeading({ path, note }: { path: string; note?: string }) {
  return (
    <div className="mb-8 md:mb-12">
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-term-text">
        <span className="text-term-green">~/</span>{path}
      </h2>
      {note && <p className="mt-3 text-sm md:text-[15px] text-term-muted">{note}</p>}
    </div>
  );
}
