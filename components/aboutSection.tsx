import { SectionHeading, TerminalCard } from "./consoleText";

const EDUCATION = {
  title: "Bachelor of Science in Computer Engineering",
  subtitle: "9th Semester, Yachay Tech University",
  courses: [
    "Machine and Deep Learning",
    "Numerical Analysis",
    "Parallel Computing",
    "Algorithms & Data Structures",
  ],
};

// Newest first: rendered as a `git log`.
const EXPERIENCE = [
  {
    role: "Research Assistant, Protein Design Project",
    place: "Yachay Tech University",
    period: "Sep 2025 - Nov 2025",
  },
  {
    role: "Web Developer",
    place: "Compufest YachayTech",
    period: "Feb 2025 - May 2025",
  },
  {
    role: "Frontend Developer",
    place: "Tuto-U Startup",
    period: "Jun 2024 - Dec 2024",
  },
];

const PRESENTATIONS = [
  {
    role: "Speaker, Numerical Analysis Session",
    event: "VI Jornadas Ecuatorianas de Matemática, ESPOCH 2024 (Virtual)",
    date: "Nov 2024",
    description: "Presented research: “Comparison of Explicit and Implicit Finite Difference Methods for Solving the Wave Equation”. Demonstrated expertise in numerical methods and computational mathematics.",
  },
];

function Cmd({ children }: { children: string }) {
  return (
    <p className="text-sm mb-4">
      <span className="text-term-blue">$</span> <span className="text-term-text">{children}</span>
    </p>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 border-t border-term-border">
      <div className="container m-auto px-4 md:px-6">
        <SectionHeading path="about" />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-12">
            <TerminalCard fileName="about.txt">
              <>
                Hey! I&apos;m <span className="text-term-red">Ariel Pincay</span>, a passionate computer
                engineering student who loves building things that live on the web, from full-stack apps
                to machine learning pipelines.
                <br /><br />
                I enjoy clean code, creative interfaces, and solving real problems.
              </>
            </TerminalCard>

            <div>
              <Cmd>git log --oneline ./experience</Cmd>
              <ol className="space-y-5 border-l border-term-border-subtle pl-5">
                {EXPERIENCE.map((exp) => (
                  <li key={exp.role} className="relative">
                    <span className="absolute -left-[1.6rem] top-1.5 h-2 w-2 rounded-full bg-term-green" aria-hidden />
                    <p className="text-xs text-term-yellow mb-1">{exp.period}</p>
                    <p className="font-bold text-term-text">{exp.role}</p>
                    <p className="text-sm text-term-muted">{exp.place}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-12">
            <div>
              <Cmd>cat education.txt</Cmd>
              <p className="font-bold text-term-text leading-snug">{EDUCATION.title}</p>
              <p className="text-sm text-term-muted mb-4">{EDUCATION.subtitle}</p>
              <ul className="space-y-1.5 text-sm text-term-text/85">
                {EDUCATION.courses.map((c) => (
                  <li key={c}><span className="text-term-green">+ </span>{c}</li>
                ))}
              </ul>
            </div>

            <div>
              <Cmd>cat talks.md</Cmd>
              {PRESENTATIONS.map((pres) => (
                <div key={pres.role}>
                  <p className="text-xs text-term-yellow mb-1">{pres.date}</p>
                  <p className="font-bold text-term-text">{pres.role}</p>
                  <p className="text-sm text-term-red mb-2">{pres.event}</p>
                  <p className="text-sm leading-relaxed text-term-muted">{pres.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
