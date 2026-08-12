export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-500 border-t-2 border-neutral-200 pt-6">
      <div>© 2026 Umar Al Idrus. All rights reserved.</div>
      <div className="flex items-center gap-5 font-bold text-brand-dark">
        <a
          href="https://github.com/umaru-jpg"
          className="hover:underline hover:text-brand-lime transition-colors interactive"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/umar-al-idrus-815430426/"
          className="hover:underline hover:text-brand-lime transition-colors interactive"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
