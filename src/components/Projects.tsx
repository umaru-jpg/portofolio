"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Code,
  Database,
  Globe,
  Layout,
  Server,
  Smartphone,
  X,
} from "lucide-react";
import { projectData, type Project } from "@/data/portfolio";

const FILTERS = [
  { key: "all", label: "All (.03)" },
  { key: "backend", label: "Backend / API" },
  { key: "fullstack", label: "Full-Stack" },
  { key: "mobile", label: "Mobile" },
] as const;

const CARD_ICONS: Record<string, ReactNode> = {
  server: <Server className="w-5 h-5 text-brand-dark" />,
  layout: <Layout className="w-5 h-5 text-brand-dark" />,
  database: <Database className="w-5 h-5 text-brand-dark" />,
  mobile: <Smartphone className="w-5 h-5 text-brand-dark" />,
};

/** Satu screenshot: tampilkan foto asli, atau placeholder kalau gagal dimuat. */
function ProjectShot({
  src,
  alt,
  mobile,
}: {
  src: string;
  alt: string;
  mobile?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-neutral-100 flex flex-col items-center justify-center gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-dashed border-neutral-400 flex items-center justify-center text-neutral-400">
          {mobile ? <Smartphone className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
        </div>
        <span className="font-mono text-[10px] font-bold text-neutral-400">
          Screenshot gagal dimuat
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-top"
      onError={() => setFailed(true)}
    />
  );
}

/** Galeri screenshot proyek (carousel): bingkai HP untuk mobile, layar lebar untuk web. */
function ProjectGallery({ p }: { p: Project }) {
  const mobile = p.type.includes("MOBILE");
  const images = p.images;
  const count = images.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [p.id]);

  if (!count) {
    return (
      <div className={mobile ? "w-48 sm:w-56 aspect-[9/16]" : "h-56"}>
        <div className="w-full h-full bg-neutral-100 flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-2xl border-2 border-dashed border-neutral-400 flex items-center justify-center text-neutral-400">
            {mobile ? <Smartphone className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
          </div>
          <span className="font-mono text-[11px] font-bold text-neutral-400">
            Screenshot segera
          </span>
        </div>
      </div>
    );
  }

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <div
      className={`flex flex-col items-center gap-3 ${
        mobile ? "shrink-0" : "w-full"
      }`}
    >
      <div className={`flex items-center gap-3 w-full ${mobile ? "justify-center" : ""}`}>
        <button
          onClick={prev}
          aria-label="Screenshot sebelumnya"
          className="shrink-0 w-9 h-9 rounded-full bg-neutral-100 border-2 border-brand-dark flex items-center justify-center text-brand-dark hover:bg-brand-lime transition-colors interactive"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          className={`relative overflow-hidden rounded-xl border-2 border-brand-dark bg-neutral-100 ${
            mobile ? "w-44 sm:w-56 aspect-[9/16]" : "flex-1 aspect-video"
          }`}
        >
          <ProjectShot
            key={images[index]}
            src={images[index]}
            alt={`Screenshot ${p.title}`}
            mobile={mobile}
          />
        </div>

        <button
          onClick={next}
          aria-label="Screenshot berikutnya"
          className="shrink-0 w-9 h-9 rounded-full bg-neutral-100 border-2 border-brand-dark flex items-center justify-center text-brand-dark hover:bg-brand-lime transition-colors interactive"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <span className="font-mono text-xs font-bold text-neutral-500">
        {String(index + 1).padStart(2, "0")} / {count}
      </span>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [activeId, setActiveId] = useState<number | null>(null);
  const activeProject = activeId ? projectData[activeId] : null;
  const isMobileProject = activeProject?.type.includes("MOBILE") ?? false;
  const highlights = activeProject ? (
    <div className="border-2 border-brand-dark rounded-xl p-4 bg-neutral-900 text-neutral-100 font-mono text-xs overflow-x-auto">
      <div className="text-neutral-400 mb-2">
        {"// Key Architecture & Technical Highlights"}
      </div>
      <ul className="space-y-1 list-disc list-inside text-brand-lime-light">
        {activeProject.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </div>
  ) : null;

  useEffect(() => {
    if (!activeId) {
      document.body.style.overflow = "auto";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeId]);

  const visible = Object.values(projectData).filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-brand-dark pb-4 reveal">
        <div>
          <span className="font-mono text-xs font-bold text-neutral-500 uppercase">
            PORTFOLIO REPOSITORY
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl">Proyek</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`font-mono text-xs px-4 py-2 rounded-xl border-2 border-brand-dark transition-all interactive ${
                filter === f.key
                  ? "bg-brand-dark text-white"
                  : "bg-white text-brand-dark hover:bg-brand-lime"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((p) => (
          <div
            key={p.id}
            className="line-card p-6 bg-white flex flex-col justify-between group reveal interactive"
          >
            <div className="card-spotlight" />
            <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl border-2 border-brand-dark flex items-center justify-center transition-all group-hover:scale-110 ${
                      p.icon === "layout" ? "bg-brand-lime-light" : "bg-brand-lime"
                    }`}
                  >
                    {CARD_ICONS[p.icon]}
                  </div>
                  <div className="flex items-center gap-2">
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Kunjungi website"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-brand-lime border border-brand-dark rounded-lg px-2 py-1 font-mono text-xs font-bold flex items-center gap-1 hover:bg-brand-lime-light transition-colors"
                      >
                        <Globe className="w-3 h-3" />
                        Live
                      </a>
                    )}
                    <span className="font-mono text-xs font-bold bg-neutral-100 px-2.5 py-1 rounded-lg border border-neutral-300">
                      .{p.number} / {p.category.toUpperCase()}
                    </span>
                  </div>
                </div>

                <h3
                  className="font-heading font-bold text-xl mb-2 hover:underline cursor-pointer"
                  onClick={() => setActiveId(p.id)}
                >
                  {p.title}
                </h3>

                <p className="text-xs text-neutral-600 font-medium leading-relaxed mb-4">
                  {p.short}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-[11px]">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-neutral-100 border border-brand-dark rounded-md px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveId(p.id)}
                  className="w-full bg-brand-dark text-white font-heading font-bold text-xs py-3 rounded-xl border-2 border-brand-dark hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 hover:shadow-dark-glow interactive"
                >
                  <span>Buka Arsitektur Kode</span>
                  <Code className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Code architecture modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setActiveId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className={`bg-white border-2 border-brand-dark rounded-2xl w-full ${
              isMobileProject ? "max-w-2xl" : "max-w-xl"
            } p-6 sm:p-8 relative shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveId(null)}
              aria-label="Tutup modal"
              className="absolute top-4 right-4 bg-neutral-100 border-2 border-brand-dark rounded-full p-1.5 hover:bg-brand-lime transition-colors interactive"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block bg-brand-lime border border-brand-dark rounded-full px-3 py-0.5 font-mono text-xs font-bold shadow-lime-glow">
              {activeProject.type}
            </span>

            {isMobileProject ? (
              /* Aplikasi mobile: placeholder HP besar di kanan, teks di kiri */
              <div className="flex gap-6 items-start">
                <div className="flex-1 min-w-0 space-y-4">
                  <h3 className="text-2xl font-heading font-bold">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-neutral-700 leading-relaxed font-medium">
                    {activeProject.desc}
                  </p>
                  {highlights}
                </div>
                <ProjectGallery p={activeProject} />
              </div>
            ) : (
              /* Website: galeri screenshot di atas, teks di bawahnya */
              <>
                <ProjectGallery p={activeProject} />
                <h3 className="text-2xl font-heading font-bold">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed font-medium">
                  {activeProject.desc}
                </p>
                {highlights}
              </>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {activeProject.link && (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-lime text-brand-dark font-heading font-bold text-xs px-5 py-2.5 rounded-xl border-2 border-brand-dark hover:bg-brand-lime-light transition-all flex items-center gap-2 hover:shadow-lime-glow interactive"
                >
                  <Globe className="w-4 h-4" />
                  <span>Kunjungi Website</span>
                </a>
              )}
              <button
                onClick={() => setActiveId(null)}
                className="bg-neutral-100 text-brand-dark font-heading font-bold text-xs px-5 py-2.5 rounded-xl border-2 border-brand-dark hover:bg-white transition-all interactive"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
