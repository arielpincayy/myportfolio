import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "./consoleText";

const CONTACTS = [
  { icon: Mail, label: "email", value: "arielpincay812@gmail.com", href: "mailto:arielpincay812@gmail.com" },
  { icon: Linkedin, label: "linkedin", value: "linkedin.com/in/ariel-pincay-perez", href: "https://linkedin.com/in/ariel-pincay-perez" },
  { icon: Github, label: "github", value: "github.com/arielpincayy", href: "https://github.com/arielpincayy" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 border-t border-term-border">
      <div className="container m-auto px-4 md:px-6">
        <SectionHeading path="contact" note="Have a project in mind or want to collaborate? Feel free to reach out!" />

        <ul className="divide-y divide-term-border border-y border-term-border">
          {CONTACTS.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5 md:py-6 hover:bg-term-card transition-colors"
              >
                <Icon className="h-5 w-5 text-term-muted group-hover:text-term-green transition-colors shrink-0" />
                <span className="w-20 text-sm text-term-blue shrink-0">{label}</span>
                <span className="text-base md:text-2xl font-bold text-term-text group-hover:text-term-green transition-colors break-all">
                  {value}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
