const GREETINGS_ASCII = `
██╗  ██╗██╗       ██╗███╗   ███╗
██║  ██║██║       ██║████╗ ████║
███████║██║       ██║██╔████╔██║
██╔══██║██║       ██║██║╚██╔╝██║
██║  ██║██║▄█╗    ██║██║ ╚═╝ ██║
╚═╝  ╚═╝╚═╝╚═╝    ╚═╝╚═╝     ╚═╝
`;

const NAME_ASCII = `
 █████╗ ██████╗ ██╗███████╗██╗     
██╔══██╗██╔══██╗██║██╔════╝██║     
███████║██████╔╝██║█████╗  ██║     
██╔══██║██╔══██╗██║██╔══╝  ██║     
██║  ██║██║  ██║██║███████╗███████╗
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝
`;







const asciiStyle: React.CSSProperties = {
  color: "var(--term-green)",
  fontFamily: "monospace",
  whiteSpace: "pre",
};

export function MyNameAsciiArt() {
  return (
    <div className="flex flex-col">
      <h1 className="sr-only">Hi, I&apos;m Ariel Pincay</h1>
      <div className="flex flex-col sm:flex-row sm:gap-6 sm:items-end overflow-x-auto" aria-hidden>
        <pre className="text-xs sm:text-sm leading-tight select-none" style={asciiStyle}>
          {GREETINGS_ASCII}
        </pre>
        <pre className="text-xs sm:text-sm leading-tight select-none" style={asciiStyle}>
          {NAME_ASCII}
        </pre>
      </div>
      <div className="mt-4 w-full border-t border-term-border-subtle" />
    </div>
  );
}
