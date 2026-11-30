import type { CSSProperties } from "react";

// Text is server-rendered in full; CSS only reveals it (skipped under reduced motion).
export default function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const style = {
    "--type-steps": text.length,
    "--type-dur": `${text.length * 18}ms`,
    "--type-delay": `${delay}ms`,
  } as CSSProperties;

  return <span className="typewriter" style={style}>{text}</span>;
}
