import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./consoleText";

type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  kind: "ml" | "web";
  image?: string; // optional screenshot in /public, used by the featured project
};

const FEATURED: Project = {
  title: "Galápagos Invasive Species Detection",
  description: "Three-stage pipeline for real-time detection of invasive vertebrate species on Raspberry Pi 4. Combines YOLOv11n detection, NSGA-II pre-processing optimization, and neural architecture search.",
  tags: ["Python", "YOLOv11", "NSGA-II", "PyTorch", "OpenCV", "Raspberry Pi"],
  link: "https://github.com/arielpincayy/galapagos_iwild",
  kind: "ml",
};

const PROJECTS: Project[] = [
  {
    title: "CUDA Symbolic Regression (symreg_ga)",
    description: "GPU-accelerated genetic programming system for symbolic regression using NVIDIA CUDA. Evolves mathematical expression trees with a scikit-learn style Python API.",
    tags: ["CUDA", "C++", "Python", "Genetic Algorithms", "GPU"],
    link: "https://github.com/arielpincayy/symreg_ga",
    kind: "ml",
  },
  {
    title: "AntiFakeAgent",
    description: "Autonomous multi-source fact-checking agent built with LangGraph and NER-powered query generation. Produces structured verdict reports and a RAG-based chat interface.",
    tags: ["LangGraph", "LangChain", "OpenAI", "RAG", "NER", "Streamlit"],
    link: "https://github.com/arielpincayy/antiFakeAgent",
    kind: "ml",
  },
  {
    title: "Federated Learning, Semi-Decentralized & Centralized",
    description: "Python implementation of Semi-Decentralized and Centralized Federated Learning for diabetes prediction using MLP. Nodes communicate via raw TCP sockets; leader selection is probabilistic and hardware-weighted via Docker Compose.",
    tags: ["Python", "Federated Learning", "Docker", "TCP Sockets", "TensorFlow", "MLP"],
    link: "https://github.com/arielpincayy/fl_semicentralized",
    kind: "ml",
  },
  {
    title: "LINOS SysAdmin Bot",
    description: "LLM-powered Linux sysadmin agent that generates bash scripts and answers technical questions. Uses LangGraph multi-agent orchestration, Ollama as local LLM, and Chroma vector stores for RAG.",
    tags: ["Python", "LangGraph", "LangChain", "Ollama", "Chroma", "RAG"],
    link: "https://github.com/arielpincayy/linosBotSysAdmin",
    kind: "ml",
  },
  {
    title: "Tuto-U",
    description: "A full-stack e-learning solution for managing tutoring services within universities.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://www.tutou.app/",
    kind: "web",
  },
  {
    title: "Carrera de Educación Básica en Línea",
    description: "A full-stack informative page for a university online degree program.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
    link: "https://ei-unemi-dvv9evzlv-arielpincays-projects.vercel.app/",
    kind: "web",
  },
  {
    title: "Compufest",
    description: "A full-stack informative page for Compufest YachayTech.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker", "NGINX"],
    link: "https://compufest.yachaytech.edu.ec/",
    kind: "web",
  },
];

type RepoStats = { stars: number; pushedAt: string };

// Build-time GitHub data, refreshed daily. Any failure just hides the stats.
async function getRepoStats(link: string): Promise<RepoStats | null> {
  const match = link.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)/);
  if (!match) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${match[1]}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return { stars: data.stargazers_count, pushedAt: data.pushed_at };
  } catch {
    return null;
  }
}

function Stats({ stats }: { stats: RepoStats | null }) {
  if (!stats) return null;
  return (
    <span className="ml-3 whitespace-nowrap tabular-nums">
      {stats.stars > 0 && <>★ {stats.stars} · </>}updated <time dateTime={stats.pushedAt}>{stats.pushedAt.slice(0, 7)}</time>
    </span>
  );
}

function Featured({ title, description, tags, link, image, stats }: Project & { stats: RepoStats | null }) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-6 md:grid-cols-5 rounded border border-term-border bg-term-card p-5 md:p-8 mb-12 transition-colors hover:border-term-green"
    >
      <div className={image ? "md:col-span-3" : "md:col-span-5"}>
        <p className="text-xs text-term-muted mb-3">featured project</p>
        <h3 className="text-2xl md:text-3xl font-bold text-term-text leading-tight mb-4 group-hover:text-term-green transition-colors">
          {title} <ArrowUpRight className="inline h-6 w-6 align-baseline" />
        </h3>
        <p className="text-[15px] leading-relaxed text-term-text/85 mb-6 max-w-[70ch]">{description}</p>
        <p className="text-sm text-term-muted">{tags.join("  /  ")}<Stats stats={stats} /></p>
      </div>
      {image && (
        <div className="md:col-span-2 overflow-hidden rounded border border-term-border">
          <Image src={image} alt={`${title} screenshot`} width={640} height={480} className="h-full w-full object-cover" />
        </div>
      )}
    </Link>
  );
}

export default async function ProjectsSection() {
  const [featuredStats, ...stats] = await Promise.all([FEATURED, ...PROJECTS].map((p) => getRepoStats(p.link)));

  return (
    <section id="projects" className="w-full py-16 md:py-24 border-t border-term-border">
      <div className="container m-auto px-4 md:px-6">
        <SectionHeading path="projects" note="From GPU kernels to production web apps." />

        <Featured {...FEATURED} stats={featuredStats} />

        <p className="text-sm mb-3">
          <span className="text-term-blue">$</span> <span className="text-term-text">ls -la ./projects</span>
        </p>

        {/* ls -la style listing */}
        <ul className="border-t border-term-border">
          {PROJECTS.map(({ title, description, tags, link, kind }, i) => (
            <li key={title} className="border-b border-term-border">
              <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[3rem_1fr_auto] md:grid-cols-[3.5rem_minmax(0,2fr)_minmax(0,3fr)_auto] gap-x-4 gap-y-1 py-4 md:py-5 items-baseline hover:bg-term-card transition-colors"
              >
                <span className={`text-xs ${kind === "ml" ? "text-term-purple" : "text-term-yellow"}`}>{kind}</span>
                <span className="font-bold text-term-text group-hover:text-term-green transition-colors">{title}</span>
                <ArrowUpRight className="h-4 w-4 text-term-muted group-hover:text-term-green transition-colors md:order-last" />
                <span className="col-start-2 col-span-2 md:col-start-auto md:col-span-1 text-sm text-term-muted leading-relaxed">
                  {description}
                  <span className="block mt-1.5 text-xs text-term-muted/80">{tags.join("  /  ")}<Stats stats={stats[i]} /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
