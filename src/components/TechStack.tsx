import { Cpu } from "lucide-react";

const STACK = [
  "JavaScript",
  "HTML",
  "CSS",
  "Next.js",
  "Laravel",
  "PHP",
  "Git",
  "Postman",
  "Node.js",
  "React",
  "MySQL",
  "Python",
  "Go",
  "Astro",
  "TypeScript",
  "Prisma",
  "Tailwind CSS",
  "OpenAI Codex",
  "Gemini",
  "Claude",
];

// Variasi tampilan biar kotak tidak berbaris rapi kiri-ke-kanan,
// melainkan seperti "sticker wall" yang playful dan menarik.
const VARIANTS = [
  "bg-white text-brand-dark rotate-[-2deg]",
  "bg-brand-lime text-brand-dark rotate-[2deg]",
  "bg-brand-dark text-white rotate-[-1deg]",
  "bg-white text-brand-dark rotate-[1.5deg]",
  "bg-brand-lime text-brand-dark rotate-[-1.5deg]",
  "bg-brand-dark text-white rotate-[1deg]",
];

const STAGGERS = [
  "translate-y-0",
  "translate-y-[5px]",
  "translate-y-[-4px]",
  "translate-y-[2px]",
  "translate-y-[-2px]",
  "translate-y-[4px]",
];

export default function TechStack() {
  return (
    <section
      id="stack"
      className="line-card flat-card p-6 sm:p-8 bg-white space-y-6 reveal interactive"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl border-2 border-brand-dark bg-brand-lime flex items-center justify-center shadow-lime-glow">
          <Cpu className="w-5 h-5" />
        </div>
        <div>
          <span className="font-mono text-xs font-bold text-neutral-500 uppercase">
            CAPABILITIES
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-4 pt-2">
        {STACK.map((name, i) => (
          <span
            key={name}
            className={`rounded-xl border-2 border-brand-dark px-4 py-2.5 font-mono text-sm font-bold shadow-line transition-all duration-200 hover:rotate-0 hover:-translate-y-1 hover:shadow-lime-glow interactive ${
              VARIANTS[i % VARIANTS.length]
            } ${STAGGERS[i % STAGGERS.length]}`}
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
