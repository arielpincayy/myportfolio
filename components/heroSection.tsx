import Image from "next/image";
import { MyNameAsciiArt } from "@/components/ascii_arts";
import TerminalButton from "@/components/terminalButton";
import TypewriterText from "@/components/typewriterText";
import { TerminalCard } from "./consoleText";

const LINES = [
  { label: "SYSTEM", value: "next.js | TypeScript" },
  { label: "ROLE",   value: "Full-Stack & ML Developer" },
  { label: "STUDY",  value: "Computer Engineering Student" },
  { label: "USER",   value: "ariel" },
  { label: "STATUS", value: "open to work & collaboration" },
];

export default function HeroSection() {
  return (
    <section className="w-full py-8 md:py-20 lg:py-28 font-mono">
      <div className="container m-auto px-4 md:px-6">

        <div className="mb-8">
          <MyNameAsciiArt />
        </div>

        {/* Info panels */}
        <div className="flex flex-col gap-6">

          {/* Neofetch: photo plays the role of the distro logo, resting on the card's bottom edge */}
          <div className="grid md:grid-cols-[auto_1fr] md:gap-10 overflow-hidden rounded border border-term-border bg-term-card px-5 md:px-8 text-sm md:text-[15px]">
            <div className="self-end pt-6 border-b border-term-border md:border-b-0">
              <Image
                src="/imgs/yo.png"
                alt="Ariel Pincay"
                width={433}
                height={577}
                priority
                className="block w-[170px] md:w-[220px] lg:w-[250px] aspect-[433/455] object-cover object-bottom"
                style={{ filter: "grayscale(15%) contrast(1.05)" }}
              />
            </div>

            <div className="self-center py-6">
              {LINES.map((line, i) => (
                <div key={line.label} className="flex gap-3 mb-1.5 last:mb-0">
                  <span className="w-16 flex-shrink-0 font-bold text-term-blue">
                    {line.label}:
                  </span>
                  <span className="text-term-text">
                    <TypewriterText text={line.value} delay={i * 220 + 400} />
                  </span>
                </div>
              ))}
              <div className="mt-5 flex gap-1.5" aria-hidden>
                {["bg-term-red", "bg-term-green", "bg-term-yellow", "bg-term-blue", "bg-term-purple", "bg-term-muted"].map((c) => (
                  <span key={c} className={`h-4 w-6 md:w-8 ${c}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Bio */}
          <TerminalCard fileName="bio.txt">
            <>
              Computer Engineering student at{" "}
              <span className="text-term-red">Yachay Tech University</span>{" "}
              (9th semester), with hands-on experience in machine learning, evolutionary
              algorithms, numerical analysis, and full-stack web development. Passionate
              about bridging theoretical computation with real-world scientific and
              engineering applications.
            </>
          </TerminalCard>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <TerminalButton href="#projects" color="green" icon>
              ./view-my-work
            </TerminalButton>
            <TerminalButton href="mailto:arielpincay812@gmail.com" color="blue">
              ./contact-me
            </TerminalButton>
          </div>
        </div>

      </div>
    </section>
  );
}