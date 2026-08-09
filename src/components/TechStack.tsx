import { Cpu } from "lucide-react";

const STACK = [
  {
    title: "Backend & API",
    items: [
      { name: "Node.js / Express", level: "ADVANCED", color: "text-emerald-600" },
      { name: "TypeScript", level: "ADVANCED", color: "text-emerald-600" },
      { name: "REST & GraphQL", level: "ADVANCED", color: "text-emerald-600" },
    ],
  },
  {
    title: "Database & Cache",
    items: [
      { name: "PostgreSQL / MySQL", level: "ADVANCED", color: "text-emerald-600" },
      { name: "Redis Caching", level: "INTERMEDIATE", color: "text-blue-600" },
      { name: "Prisma / TypeORM", level: "ADVANCED", color: "text-emerald-600" },
    ],
  },
  {
    title: "Frontend & DevOps",
    items: [
      { name: "React / Next.js", level: "INTERMEDIATE", color: "text-blue-600" },
      { name: "Tailwind CSS", level: "ADVANCED", color: "text-emerald-600" },
      { name: "Docker & Git CI/CD", level: "INTERMEDIATE", color: "text-blue-600" },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="line-card p-6 sm:p-8 bg-white space-y-6 reveal interactive">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl border-2 border-brand-dark bg-brand-lime flex items-center justify-center shadow-lime-glow">
          <Cpu className="w-5 h-5" />
        </div>
        <div>
          <span className="font-mono text-xs font-bold text-neutral-500 uppercase">
            CAPABILITIES
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl">
            Tech Stack &amp; Infrastructure
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {STACK.map((box) => (
          <div
            key={box.title}
            className="border-2 border-brand-dark rounded-2xl p-5 bg-neutral-50 hover:bg-white transition-all group interactive"
          >
            <h3 className="font-heading font-bold text-lg mb-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-brand-lime border border-brand-dark group-hover:shadow-lime-glow transition-all" />
              {box.title}
            </h3>
            <ul className="space-y-2 font-mono text-xs text-neutral-700">
              {box.items.map((item) => (
                <li
                  key={item.name}
                  className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-brand-dark hover:shadow-line transition-all"
                >
                  <span>{item.name}</span>
                  <span className={`font-bold ${item.color}`}>{item.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
