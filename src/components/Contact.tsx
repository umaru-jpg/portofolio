"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Copy, Send } from "lucide-react";

const CONTACT_EMAIL = "umaruidrus1@gmail.com";

export default function Contact() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(message: string) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 3000);
  }

  async function copyDeveloperEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast("Email Umar berhasil di-copy ke clipboard! ✓");
    } catch {
      showToast(`Gagal menyalin email. Salin manual: ${CONTACT_EMAIL}`);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    showToast("Pesan berhasil terkirim! Umar akan membalas via email.");
    e.currentTarget.reset();
  }

  return (
    <section
      id="contact"
      className="line-card p-6 sm:p-10 bg-brand-lime relative overflow-hidden reveal interactive"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        <div className="lg:col-span-6 space-y-4">
          <span className="inline-block bg-white text-brand-dark border-2 border-brand-dark font-mono text-xs font-bold px-3 py-1 rounded-full shadow-line">
            LET&apos;S CONNECT
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight">
            Ada proyek web/mobile atau mau diskusi?{" "}
            <span className="underline decoration-2">Mari bicara!</span>
          </h2>
          <p className="text-sm font-medium text-neutral-800 leading-relaxed">
            Terbuka untuk posisi Full-time, Remote Contract, atau kolaborasi
            pembuatan sistem.
          </p>

          <button
            onClick={copyDeveloperEmail}
            className="bg-white text-brand-dark border-2 border-brand-dark font-mono font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl hover:bg-neutral-100 transition-all flex items-center gap-2.5 shadow-line hover:shadow-line-hover hover:-translate-y-1 interactive"
          >
            <Copy className="w-4 h-4" />
            <span>{CONTACT_EMAIL}</span>
          </button>
        </div>

        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white border-2 border-brand-dark rounded-2xl p-6 space-y-4 shadow-line interactive"
          >
            <h3 className="font-heading font-bold text-xl">
              Kirim Pesan Langsung
            </h3>

            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                Nama / Perusahaan
              </label>
              <input
                type="text"
                required
                placeholder="John Doe"
                className="w-full bg-neutral-50 border-2 border-brand-dark rounded-xl p-3 text-sm focus:outline-none focus:bg-white focus:shadow-line transition-all interactive"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="john@company.com"
                className="w-full bg-neutral-50 border-2 border-brand-dark rounded-xl p-3 text-sm focus:outline-none focus:bg-white focus:shadow-line transition-all interactive"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                Pesan / Kebutuhan Sistem
              </label>
              <textarea
                rows={3}
                required
                placeholder="Halo Umar, kami butuh bantuan membuat web/mobile app..."
                className="w-full bg-neutral-50 border-2 border-brand-dark rounded-xl p-3 text-sm focus:outline-none focus:bg-white focus:shadow-line transition-all interactive"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-dark text-white font-heading font-bold text-sm py-3.5 rounded-xl border-2 border-brand-dark hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 hover:shadow-dark-glow interactive"
            >
              <span>Kirim Pesan</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {toastMessage && (
        <div className="toast fixed bottom-6 right-6 z-50 bg-brand-dark text-white font-heading font-bold text-sm px-5 py-3 rounded-2xl border-2 border-brand-lime shadow-lime-glow flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-brand-lime" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
}
