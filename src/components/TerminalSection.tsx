"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

const CMD = "node app.js";

export default function TerminalSection() {
  const [cmdText, setCmdText] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const busyRef = useRef(false);

  function runTerminalCode() {
    if (busyRef.current) return;
    busyRef.current = true;
    setShowOutput(false);
    setCmdText("");
    setCursorVisible(true);

    let i = 0;
    const typeStep = () => {
      if (i < CMD.length) {
        i += 1;
        setCmdText(CMD.substring(0, i));
        setTimeout(typeStep, 35);
      } else {
        setTimeout(() => {
          setShowOutput(true);
          setCursorVisible(false);
          busyRef.current = false;
        }, 300);
      }
    };
    setTimeout(typeStep, 35);
  }

  return (
    <section id="code-snippet" className="grid grid-cols-1 lg:grid-cols-12 gap-6 reveal">
      <div className="lg:col-span-12 line-card flat-card p-6 sm:p-8 bg-white flex flex-col justify-between group relative overflow-hidden interactive">
        <div className="card-spotlight" />
        <div className="relative z-10 space-y-4">
          {/* Terminal header bar */}
          <div className="flex flex-wrap items-center justify-between pb-3 border-b-2 border-brand-dark gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-red-400 border border-brand-dark" />
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 border border-brand-dark" />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 border border-brand-dark" />
              <span className="font-mono text-xs font-bold text-neutral-500 ml-2">
                umar-dev-manifesto ~ zsh
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="bg-brand-dark text-white px-3.5 py-1.5 rounded-lg border-2 border-brand-dark font-bold">
                app.js
              </span>
              <button
                onClick={runTerminalCode}
                className="bg-brand-lime text-brand-dark border-2 border-brand-dark font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-line hover:shadow-line-hover hover:-translate-y-0.5 transition-all interactive"
              >
                <Play className="w-3.5 h-3.5" />
                Run
              </button>
            </div>
          </div>

          {/* Code output box */}
          <div className="bg-neutral-900 border-2 border-brand-dark rounded-xl p-5 font-mono text-xs sm:text-sm text-neutral-200 overflow-x-auto min-h-[180px] flex flex-col shadow-inner">
            <div className="text-neutral-500 mb-2">
              {"// umar.app — data loaded from db.sql"}
            </div>
            <pre className="font-mono leading-relaxed">
              <span className="text-purple-400">const</span> codes = [72, 73,
              82, 69, 32, 77, 69, 32, 78, 79, 87];{"\n\n"}
              <span className="text-purple-400">const</span> word = codes
              {"\n"}
              {"  "}.
              <span className="text-blue-400">map</span>((n) =&gt;{" "}
              <span className="text-blue-400">String.fromCharCode</span>(n))
              {"\n"}
              {"  "}.
              <span className="text-blue-400">join</span>(
              <span className="text-emerald-300">&quot;&quot;</span>);{"\n\n"}
              <span className="text-purple-400">console</span>.
              <span className="text-blue-400">log</span>(word);{" "}
              <span className="text-neutral-500">{"// what does it say?"}</span>
            </pre>

            {/* Terminal interaction */}
            <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center gap-2 font-mono text-sm">
              <span className="text-brand-lime font-bold select-none">$</span>
              <span className="text-neutral-100">{cmdText}</span>
              {cursorVisible && <span className="typing-cursor" />}
            </div>
            <div aria-live="polite">
              {showOutput && (
                <div className="mt-1.5 font-mono text-sm sm:text-base text-brand-lime font-bold tracking-wider">
                  HIRE ME NOW
                </div>
              )}
            </div>

            {/* Terminal footer info */}
            <div className="flex flex-wrap items-center justify-between pt-3 text-xs border-t border-neutral-800 text-neutral-400 mt-4 gap-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Short, Clear &amp; Executable Philosophy
              </span>
              <span className="text-brand-lime font-bold">
                JavaScript • Node.js
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
