"use client";

import { useEffect, useRef, useState } from "react";

const COMMANDS = [
  { cmd: "about", hint: "who I am", href: "#about" },
  { cmd: "projects", hint: "selected work", href: "#projects" },
  { cmd: "skills", hint: "stack & research", href: "#skills" },
  { cmd: "contact", hint: "get in touch", href: "#contact" },
  { cmd: "cv", hint: "download curriculum (pdf)", href: "/Curriculum.pdf" },
  { cmd: "email", hint: "arielpincay812@gmail.com", href: "mailto:arielpincay812@gmail.com" },
  { cmd: "github", hint: "github.com/arielpincayy", href: "https://github.com/arielpincayy" },
  { cmd: "linkedin", hint: "linkedin.com/in/ariel-pincay-perez", href: "https://linkedin.com/in/ariel-pincay-perez" },
];

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const q = query.trim().toLowerCase();
  const results = COMMANDS.filter((c) => c.cmd.includes(q) || c.hint.toLowerCase().includes(q));

  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (href: string) => {
    dialog.current?.close();
    if (href.startsWith("http")) window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && results[active]) { e.preventDefault(); run(results[active].href); }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-term-border text-term-muted transition-colors hover:text-term-text hover:border-term-border-subtle"
        aria-label="Open command palette"
      >
        ctrl+k
      </button>

      <dialog
        ref={dialog}
        aria-label="Command palette"
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
        className="m-auto mt-[15vh] w-[min(36rem,calc(100%-2rem))] rounded border border-term-border-subtle bg-term-card p-0 text-term-text backdrop:bg-term-bg/80"
      >
        <div className="flex items-center gap-2 border-b border-term-border px-4 py-3 text-sm">
          <span className="text-term-green shrink-0">ariel@portfolio</span>
          <span className="text-term-blue shrink-0">:~$</span>
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onInputKey}
            placeholder="type a command…"
            aria-label="Command"
            className="w-full bg-transparent outline-none placeholder:text-term-muted"
          />
        </div>
        <ul role="listbox" className="max-h-80 overflow-y-auto py-2 text-sm">
          {results.map((c, i) => (
            <li key={c.cmd} role="option" aria-selected={i === active}>
              <button
                type="button"
                onClick={() => run(c.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-baseline gap-4 px-4 py-2 text-left ${i === active ? "bg-term-bg text-term-green" : ""}`}
              >
                <span className="w-20 shrink-0 font-bold">{c.cmd}</span>
                <span className="truncate text-term-muted">{c.hint}</span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-4 py-2 text-term-muted">command not found: {query}</li>
          )}
        </ul>
      </dialog>
    </>
  );
}
