import { timelineData } from "@/data/portfolio";

export default function Timeline() {
  return (
    <section id="timeline" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b-2 border-brand-dark pb-4 reveal">
        <div>
          <span className="font-mono text-xs font-bold text-neutral-500 uppercase">
            CAREER ROADMAP
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl">
            Perjalanan &amp; Progress Per Tahun
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {timelineData.map((item) => (
          <div
            key={item.year}
            className="line-card flat-card p-6 bg-white hover:bg-neutral-50 transition-all reveal group interactive"
          >
            <div className="card-spotlight" />
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark">
                    {item.year}
                  </span>
                  <span
                    className={`${
                      item.highlight ? "bg-brand-lime shadow-lime-glow" : "bg-white"
                    } border border-brand-dark rounded-full px-3 py-1 font-mono text-xs font-bold`}
                  >
                    {item.role}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 w-48">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`segmented-bar-item ${i < item.level ? "active" : ""}`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-sm text-neutral-700 font-medium leading-relaxed mb-3">
                {item.desc}
              </p>

              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-neutral-100 border border-neutral-300 rounded-lg px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
