import Link from "next/link";
import { ArrowRight } from "lucide-react";

type TerminalButtonProps = {
  href: string;
  children: React.ReactNode;
  color?: "green" | "blue";
  external?: boolean;
  icon?: boolean;
};

export default function TerminalButton({ href, children, color = "green", external = false, icon = false,}: TerminalButtonProps) {
  const colors = {
    green: {
      border: "border-term-green",
      text: "text-term-green",
      hover: "hover:bg-term-green/10",
    },
    blue: {
      border: "border-term-blue",
      text: "text-term-blue",
      hover: "hover:bg-term-blue/10",
    },
  };

  const selected = colors[color];

  const className = `flex items-center gap-2 px-4 py-2.5 text-sm rounded border bg-transparent transition-colors duration-200 active:translate-y-px ${selected.border} ${selected.text} ${selected.hover}`;

  // The link is the button: no nested <button> inside <a>.
  const content = (
    <>
      <span className="text-term-muted">$</span>
      {children}
      {icon && <ArrowRight className="h-3.5 w-3.5" />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return <Link href={href} className={className}>{content}</Link>;
}
