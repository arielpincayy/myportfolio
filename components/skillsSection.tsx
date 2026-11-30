import { SectionHeading } from "./consoleText";

const SKILLS = [
  {
    title: "languages",
    skills: [
      "Python", "C/C++", "JavaScript", "TypeScript",
      "React.js", "Next.js", "Node.js", "Flask",
      "LangChain", "LangGraph", "Ollama",
      "PyTorch", "TensorFlow", "deap",
    ],
  },
  {
    title: "web & devops",
    skills: ["HTML5 / CSS3", "Git", "Docker", "CUDA"],
  },
  {
    title: "research",
    skills: [
      "Machine Learning",
      "Evolutionary Algorithms",
      "High Performance Computing",
      "Scientific Computing",
      "Numerical Analysis",
      "Natural Language Processing",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-16 md:py-24 border-t border-term-border">
      <div className="container m-auto px-4 md:px-6">
        <SectionHeading path="skills" />

        {/* Rendered like `env` output: one key, one line of values */}
        <dl className="space-y-6 md:space-y-4">
          {SKILLS.map(({ title, skills }) => (
            <div key={title} className="grid gap-1 md:grid-cols-[12rem_1fr] md:gap-6">
              <dt className="text-sm font-bold text-term-blue">{title}=</dt>
              <dd className="text-[15px] leading-relaxed text-term-text">{skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
