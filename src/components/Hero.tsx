"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, Terminal } from "lucide-react";

const TYPING_TEXT = "Full-Stack Software Developer";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      i += 1;
      setTyped(TYPING_TEXT.substring(0, i));
      if (i < TYPING_TEXT.length) {
        timer = setTimeout(tick, 70);
      } else {
        setDone(true);
      }
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4"
    >
      {/* Left text */}
      <div className="lg:col-span-7 space-y-6 reveal">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-brand-dark bg-white text-xs font-mono font-bold shadow-line interactive">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-lime border border-brand-dark animate-pulse" />
          <span>
            {typed}
            {!done && <span className="typing-cursor" />}
          </span>
        </div>

        <h1 className="font-heading font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight">
          Hallo, saya <span className="highlight-mark">Umar</span>.
        </h1>

        <p className="text-neutral-700 font-medium text-base sm:text-lg leading-relaxed max-w-xl">
          Saya membangun{" "}
          <strong className="text-brand-dark">
            aplikasi web &amp; mobile yang rapi, cepat, dan terstruktur
          </strong>
          . Berfokus pada arsitektur API terpisah, manajemen database presisi,
          serta antarmuka yang efisien.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="bg-brand-dark text-white border-2 border-brand-dark font-heading font-bold px-7 py-3.5 rounded-2xl hover:bg-neutral-800 transition-all flex items-center gap-2 shadow-line hover:shadow-line-hover hover:-translate-y-1 interactive"
          >
            <span>Lihat Portfolio</span>
            <ArrowDownRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="bg-white text-brand-dark border-2 border-brand-dark font-heading font-bold px-7 py-3.5 rounded-2xl hover:bg-brand-lime-light transition-all flex items-center gap-2 hover:shadow-line hover:-translate-y-1 interactive"
          >
            <Terminal className="w-4 h-4" />
            <span>Diskusi Proyek</span>
          </a>
        </div>
      </div>

      {/* Right avatar card */}
      <div
        className="lg:col-span-5 flex justify-center reveal"
        style={{ transitionDelay: "200ms" }}
      >
        <div className="line-card p-8 bg-white relative w-full max-w-md text-center overflow-hidden animate-float interactive group">
          <div className="card-spotlight" />

          {/* Background decorator circles */}
          <div className="w-36 h-36 bg-brand-lime rounded-full absolute -top-10 -right-10 border-2 border-brand-dark -z-0 animate-float-delayed" />
          <div className="w-24 h-24 bg-brand-lime rounded-full absolute -bottom-6 -left-6 border-2 border-brand-dark -z-0 opacity-50" />

          <div className="relative z-10 space-y-4">
            {/* Wiggle avatar */}
            <div
              className="w-40 h-40 mx-auto relative avatar-wiggle-box cursor-pointer"
              title="Hover me!"
            >
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full text-brand-dark drop-shadow-md"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="130" cy="70" r="30" fill="#D8F231" stroke="none" />
                <path
                  d="M70 90 C70 50, 130 50, 130 90 C130 120, 100 130, 85 130 C75 130, 70 110, 70 90 Z"
                  fill="#FFF"
                />
                <circle cx="85" cy="85" r="12" fill="#FFF" />
                <circle cx="115" cy="85" r="12" fill="#FFF" />
                <line x1="97" y1="85" x2="103" y2="85" />
                <circle cx="85" cy="85" r="2.5" fill="#121212" />
                <circle cx="115" cy="85" r="2.5" fill="#121212" />
                <path d="M92 105 Q100 112 108 105" />
                <path
                  d="M70 75 Q85 55 120 60 Q130 50 110 40 Q80 40 70 75 Z"
                  fill="#121212"
                />
                <path
                  d="M50 170 Q50 140 85 135 L115 135 Q150 140 150 170"
                  fill="#FFF"
                />
                <path d="M145 130 C160 110 165 90 155 85 C145 80 140 100 135 115" />
                <path d="M152 87 Q158 80 162 88" />
                <path d="M156 83 Q163 78 166 85" />
                <circle
                  cx="160"
                  cy="45"
                  r="16"
                  fill="#FFF"
                  stroke="#121212"
                  strokeWidth="2"
                />
                <text
                  x="160"
                  y="49"
                  fontFamily="monospace"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  fill="#121212"
                >
                  &lt;/&gt;
                </text>
                <circle
                  cx="40"
                  cy="70"
                  r="14"
                  fill="#FFF"
                  stroke="#121212"
                  strokeWidth="2"
                />
                <text
                  x="40"
                  y="74"
                  fontFamily="monospace"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                  fill="#121212"
                >
                  JS
                </text>
              </svg>
            </div>

            <div>
              <div className="font-heading font-bold text-xl">
                Umar Al Idrus
              </div>
              <p className="text-xs font-mono text-neutral-500 mt-0.5">
                Software Developer @ Indonesia
              </p>
            </div>

            <div className="pt-3 border-t-2 border-neutral-100 flex items-center justify-between font-mono text-xs">
              <span className="text-neutral-500">System Status:</span>
              <span className="bg-brand-lime px-2.5 py-0.5 rounded-full border border-brand-dark font-bold text-black shadow-lime-glow flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-black animate-ping" />
                Available for Projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
